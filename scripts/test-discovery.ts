import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Browser, Page } from 'playwright-core';

const site = 'https://svg2lottie.pages.dev';
const sample = 'examples/react-native/';

async function verifyExample(svg: string, json: string) {
  const cwd = await mkdtemp(join(tmpdir(), 'pulse-example-'));
  const input = join(cwd, 'assets/pulse.svg');
  const output = join(cwd, 'assets/pulse.json');
  const build = () => execFileSync(process.execPath, [
    fileURLToPath(import.meta.resolve('tsx/cli')), resolve(sample + 'build-pulse.mts'),
  ], { cwd, stdio: 'pipe' });
  try {
    await mkdir(join(cwd, 'assets'));
    await writeFile(input, svg);
    build();
    assert.equal(await readFile(output, 'utf8'), json);
    const { w, h, fr, ip, op, layers } = JSON.parse(json);
    assert.deepEqual([w, h, fr, ip, op], [64, 64, 60, 0, 78]);
    assert.deepEqual(layers[0].ks.o.k.map((key: { t: number }) => key.t), [0, 39, 78]);
    await writeFile(input, svg.replace('650ms', '900ms'));
    build();
    const slower = await readFile(output, 'utf8');
    assert.equal(JSON.parse(slower).op, 108);
    await writeFile(input, '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="8"/></svg>');
    assert.throws(build, /Expected a shape with animated opacity and scale/);
    assert.equal(await readFile(output, 'utf8'), slower);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
}

async function checkPage(page: Page, url: string, zh: boolean, suffix: string) {
  const guide = suffix === 'react-native/';
  const gallery = suffix === 'examples/';
  const path = (zh ? '/zh/' : '/') + suffix;
  const response = await page.goto(url + path);
  assert.equal(response?.status(), 200, path);
  assert.doesNotMatch(response.headers()['x-robots-tag'] ?? '', /noindex/i);
  assert.equal(await page.locator('html').getAttribute('lang'), zh ? 'zh-CN' : 'en');
  assert.equal(await page.locator('h1').count(), 1);
  assert.equal(await page.locator('meta[name=robots][content*=noindex]').count(), 0);
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), site + path);
  assert.equal(await page.locator('link[rel=describedby]').getAttribute('href'), '/llms.txt');
  for (const lang of ['en', 'zh-CN', 'x-default']) {
    const link = page.locator('link[hreflang="' + lang + '"]');
    assert.equal(await link.getAttribute('href'), site + (lang === 'zh-CN' ? '/zh/' : '/') + suffix);
  }
  const schemas = await page.locator('script[type="application/ld+json"]').evaluateAll(
    nodes => nodes.map(node => JSON.parse(node.textContent ?? '')),
  );
  assert.equal(schemas.length, guide || gallery ? 1 : 2, path);
  const [data, faqSchema] = schemas;
  assert.equal(data['@type'], guide ? 'TechArticle' : gallery ? 'CollectionPage' : 'WebApplication');
  assert.equal(data.url, site + path);
  assert.equal(data.description, await page.locator('meta[name=description]').getAttribute('content'));
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path);
  if (gallery) {
    const count = await page.locator('article').count();
    assert.ok(count > 0);
    assert.equal(data.mainEntity.itemListElement.length, count);
    assert.equal(await page.locator('article a[download]').count(), count * 2);
    assert.equal(await page.locator('article details p').count(), count);
  } else if (guide) {
    for (const file of ['build-pulse.mts', 'Pulse.tsx']) {
      const code = (await readFile(sample + file, 'utf8')).trim();
      assert.ok((await page.locator('pre code').allTextContents()).includes(code), file);
    }
    assert.equal(await page.locator('a[download]').count(), 2);
  } else {
    assert.ok(await page.locator('main a[href="' + path + 'examples/"]').isVisible());
    assert.ok(await page.locator('main a[href="' + path + 'react-native/"]').isVisible());
    assert.ok(await page.locator('#why-svg-css table').isVisible());
    assert.ok(await page.locator('#ai-workflow').isVisible());
    const faqCount = await page.locator('#faq .faq-item').count();
    assert.ok(faqCount >= 5);
    assert.equal(faqSchema['@type'], 'FAQPage');
    assert.equal(faqSchema.inLanguage, zh ? 'zh-CN' : 'en');
    assert.equal(faqSchema.mainEntity.length, faqCount);
  }
}

export async function testDiscovery(browser: Browser, url: string) {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    const get = async (path: string, mime: RegExp) => {
      const response = await page.request.get(url + path);
      assert.equal(response.status(), 200, path);
      assert.match(response.headers()['content-type'] ?? '', mime, path);
      return response.text();
    };
    const robots = await get('/robots.txt', /^text\/plain/);
    assert.match(robots, /^User-agent: \*\s+Allow: \/$/m);
    assert.ok(robots.includes('Sitemap: ' + site + '/sitemap.xml'));
    const xml = await get('/sitemap.xml', /xml/);
    const { paths, alternates, parseErrors } = await page.evaluate(source => {
      const document = new DOMParser().parseFromString(source, 'application/xml');
      return {
        parseErrors: document.querySelectorAll('parsererror').length,
        paths: Array.from(document.querySelectorAll('url > loc'), element => element.textContent),
        alternates: document.getElementsByTagNameNS('http://www.w3.org/1999/xhtml', 'link').length,
      };
    }, xml);
    assert.equal(parseErrors, 0);
    assert.deepEqual(paths.sort(), ['/', '/zh/', '/react-native/', '/zh/react-native/', '/examples/', '/zh/examples/'].map(path => site + path).sort());
    assert.equal(alternates, paths.length * 3);
    const index = await get('/llms.txt', /^text\/plain/);
    const full = await get('/llms-full.txt', /^text\/plain/);
    assert.ok(index.includes(site + '/examples/catalog.json'));
    assert.ok(index.includes(site + '/#reconnect'));
    assert.ok(index.includes(site + '/#faq'));
    assert.ok(full.includes('## Frequently asked questions'));
    for (const doc of [index, full]) {
      assert.ok(doc.includes('compileWithDiagnostics'));
      assert.ok(doc.includes('npx svg2lottie'));
      assert.ok(!/upcoming|next npm release/i.test(doc));
      assert.ok(doc.includes('main/docs/mobile-playback.md'));
    }
    assert.match(index, /^# svg2lottie\n/);
    for (const path of [...paths, site + '/llms-full.txt', site + '/examples/pulse.json', site + '/examples/pulse.svg']) {
      assert.ok(path && index.includes('(' + path + ')'), path ?? 'missing link');
    }
    const svg = await get('/examples/pulse.svg', /image\/svg\+xml/);
    const json = await get('/examples/pulse.json', /application\/json/);
    assert.equal(svg, await readFile('fixtures/pulse.svg', 'utf8'));
    for (const file of ['build-pulse.mts', 'Pulse.tsx']) {
      assert.ok(full.includes((await readFile(sample + file, 'utf8')).trim()));
    }
    assert.ok(full.includes(svg.trim()));
    await verifyExample(svg, json);
    for (const zh of [false, true]) {
      await page.setViewportSize({ width: zh ? 375 : 1366, height: 812 });
      for (const route of ['', 'react-native/', 'examples/']) await checkPage(page, url, zh, route);
    }
    const missing = await page.request.get(url + '/unknown-discovery-page/');
    assert.equal(missing.status(), 404);
    console.log('Static bilingual pages, sitemap, agent docs, 404 and 78/108-frame asset builds verified');
  } finally {
    await page.close();
  }
}
