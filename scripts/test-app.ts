import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium, type Page } from 'playwright-core';
import { optimize } from 'svgo';
import { preview } from 'vite';
import { testGallery } from './test-gallery.ts';
import { testDiscovery } from './test-discovery.ts';

async function download(page: Page, filename: string) {
  const [file] = await Promise.all([page.waitForEvent('download'), page.locator('.primary').click()]);
  assert.equal(file.suggestedFilename(), filename);
  return readFile(await file.path(), 'utf8');
}

async function testConverter(page: Page) {
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const source = page.locator('textarea');
  const ready = () => page.locator('.good').waitFor();
  await ready();
  assert.ok(await page.locator('.art svg path').count() > 0);
  await button('Pause').click();
  await button('Go to first frame').click();
  await page.locator('input[type=range]').fill('35');
  assert.equal(await page.locator('input[type=range]').inputValue(), '35');
  await button('Play').click();
  await button('Toggle background').click();
  assert.ok(await page.locator('.stage.dark').isVisible());
  const initial = JSON.parse(await download(page, 'rocket.json'));
  assert.deepEqual([initial.w, initial.h, initial.fr, initial.op], [280, 240, 60, 144]);

  await button('Spinner').click();
  await page.locator('select').selectOption('30');
  await ready();
  const json = await download(page, 'spinner.json');
  assert.deepEqual([JSON.parse(json).fr, JSON.parse(json).op], [30, 42]);
  await button('Copy JSON').click();
  await button('Copied').waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), json);

  for (const svg of ['<svg>', '<svg viewBox="0 0 10 10"><text>Test</text></svg>', '<svg viewBox="0 0 10 10"><use href="#x"/></svg>']) {
    await source.fill(svg);
    assert.ok(await page.locator('.primary').isDisabled());
    await page.waitForSelector('[role=alert]');
    assert.match(await page.getByRole('alert').innerText(), svg === '<svg>' ? /invalid SVG/ : /No paths/);
    const warnings = page.locator('.omissions');
    if (svg === '<svg>') assert.equal(await warnings.count(), 0);
    else {
      assert.match(await warnings.innerText(), svg.includes('<text>')
        ? /line 1, column 26 .*<text>.*Convert text to paths/
        : /line 1, column 26 .*<use>.*Expand the reference/);
    }
    assert.equal(await page.locator('.art svg').count(), 0);
    assert.ok(await button('Copy JSON').isDisabled());
  }
  await button('Clear').click();
  assert.equal(await source.inputValue(), '');
  // Exercise an optimized file, as commonly exported by design tools.
  const optimized = optimize(await readFile('fixtures/pulse.svg', 'utf8')).data;
  await page.locator('input[type=file]').setInputFiles({
    name: 'circle.svg', mimeType: 'image/svg+xml', buffer: Buffer.from(optimized),
  });
  await ready();
  assert.equal(await source.inputValue(), optimized);
  assert.equal(JSON.parse(await download(page, 'circle.json')).w, 64);
  await page.locator('input[type=file]').setInputFiles({
    name: 'oversize.svg', mimeType: 'image/svg+xml', buffer: Buffer.alloc(1024 * 1024 + 1),
  });
  await page.getByRole('alert').filter({ hasText: '1 MiB' }).waitFor();
  const transfer = await page.evaluateHandle(() => {
    const files = new DataTransfer();
    files.items.add(new File(['<svg viewBox="0 0 17 23"><circle r="4"/></svg>'], 'dropped.svg'));
    return files;
  });
  await page.locator('.editor').dispatchEvent('drop', { dataTransfer: transfer });
  await ready();
  assert.equal(JSON.parse(await download(page, 'dropped.json')).h, 23);
  await source.fill('<svg viewBox="0 0 20 40"><script>document.title="unsafe"</script><rect width="10" height="20"/></svg>');
  await ready();
  assert.match(await page.title(), /SVG to Lottie/);
  await button('Pulse').click();
  await button('Checkmark').click();
  await ready();
  // Finite 650 ms animation at 30 fps needs one frame for the terminal state.
  assert.equal(JSON.parse(await download(page, 'checkmark.json')).op, Math.ceil(0.65 * 30) + 1);
}

async function testLanguageSwitcher(page: Page, hops: readonly (readonly [string, string])[], getWasm: () => number) {
  for (const [href, htmlLang] of hops) {
    const menu = page.locator('details.lang-menu');
    await menu.locator('summary').click();
    assert.ok(await menu.evaluate(node => (node as HTMLDetailsElement).open));
    assert.equal(await menu.locator('.lang-list a').count(), 8);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'menu open ' + href);
    const wasmBefore = getWasm();
    await Promise.all([page.waitForURL(u => u.pathname === href), menu.locator(`.lang-list a[href="${href}"]`).click()]);
    assert.equal(await page.locator('html').getAttribute('lang'), htmlLang);
    await page.locator('.good').waitFor();
    assert.equal(getWasm(), wasmBefore, 'cold load on ' + href + ' should not fetch WASM');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), href);
    assert.equal(await page.locator('.lang-menu .lang-list a[aria-current="true"]').getAttribute('href'), href);
  }
}

const policy = (await readFile('app/dist/_headers', 'utf8')).match(/Content-Security-Policy: (.+)/)?.[1];
assert.ok(policy);
const origin = process.env.CONVERTER_ORIGIN;
if (origin) assert.equal(origin, 'https://svg2lottie.pages.dev');
const server = origin ? null : await preview({
  root: 'app', appType: 'mpa', configFile: false, preview: { host: '127.0.0.1', port: 0, headers: { 'Content-Security-Policy': policy } },
});
try {
  const address = server?.httpServer.address();
  const url = origin ?? (address && typeof address !== 'string' && 'http://127.0.0.1:' + address.port);
  assert.ok(url);
  const browser = await chromium.launch();
  try {
    await testDiscovery(browser, url);
    await testGallery(browser, url);
    for (const zh of [false, true]) {
      const page = await browser.newPage({
        viewport: zh ? { width: 375, height: 812 } : { width: 1366, height: 768 },
        reducedMotion: zh ? 'reduce' : 'no-preference', permissions: ['clipboard-read', 'clipboard-write'],
      });
      const problems: string[] = [];
      let wasmRequests = 0;
      page.setDefaultTimeout(origin ? 30000 : 12000);
      page.on('pageerror', error => problems.push(error.message));
      page.on('console', line => { if (line.type() === 'error') problems.push(line.text().slice(0, 300)); });
      page.on('request', req => {
        if (req.url().endsWith('.wasm')) wasmRequests++;
        if (req.method() !== 'GET' || !req.url().startsWith(url + '/')) problems.push(req.url().slice(0, 100));
      });
      const response = await page.goto(url + (zh ? '/zh/' : '/'));
      assert.equal(response?.status(), 200);
      assert.match(response.headers()['content-security-policy'] ?? '', /object-src 'none'/);
      await page.locator('.good').waitFor();
      assert.equal(wasmRequests, 0, 'cold load should use precompiled example JSON without fetching WASM');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (zh) {
        assert.equal(await page.locator('html').getAttribute('lang'), 'zh-CN');
        await page.getByRole('button', { name: '播放' }).click();
        assert.equal(JSON.parse(await download(page, 'rocket.json')).fr, 60);
      } else await testConverter(page);
      const input = page.locator('textarea');
      const mixed = '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="4"/>\n  <text>Amount</text>';
      await input.fill(mixed + '<use/>'.repeat(34) + '</svg>');
      const omitted = page.locator('.omissions');
      await omitted.locator('summary').click();
      assert.match(await omitted.innerText(), zh ? /已跳过 35 个.*第 2 行第 3 列.*<text>/ : /Skipped 35.*line 2, column 3.*<text>/);
      assert.match(await omitted.innerText(), zh ? /另有 3 处/ : /3 more not listed/);
      assert.equal(await omitted.locator('li').count(), 32);
      const exported = JSON.parse(await download(page, 'animation.json'));
      assert.ok(!('warnings' in exported));
      assert.equal(exported.layers.length, 1);
      await input.fill('<svg viewBox="0 0 20 20"><circle r="2"/></svg>');
      await page.locator('.good').waitFor();
      assert.equal(await omitted.count(), 0);
      assert.ok(wasmRequests > 0, 'custom SVG edits or non-60fps compiles should load WASM');
      await page.locator('main a[href$="react-native/"]').click();
      await page.locator('article a[href$="#pulse"]').click();
      await page.locator('.good').waitFor();
      assert.equal(await page.locator('textarea').inputValue(), await readFile('fixtures/pulse.svg', 'utf8'));
      assert.equal(JSON.parse(await download(page, 'pulse.json')).op, 78);
      await testLanguageSwitcher(
        page,
        zh ? [['/de/', 'de'], ['/ko/', 'ko'], ['/pt/', 'pt']] : [['/ja/', 'ja'], ['/es/', 'es'], ['/fr/', 'fr']],
        () => wasmRequests,
      );
      if (!zh) {
        await page.goto(url + '/ja/');
        await page.locator('.good').waitFor();
        await page.locator('textarea').fill('<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="4"/><text>A</text></svg>');
        assert.match(await page.locator('.omissions').innerText(), /1 個の要素をスキップ.*1 行 57 列.*<text>/);
      }
      assert.deepEqual(problems, []);
      await page.close();
    }
    console.log('Astro static site, 8-language switcher, desktop and mobile conversion verified', url, browser.version());
  } finally {
    await browser.close();
  }
} finally {
  await server?.close();
}
