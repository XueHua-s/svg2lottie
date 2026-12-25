import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Browser, Page } from 'playwright-core';

const site = 'https://svg2lottie.pages.dev';
const sample = 'examples/react-native/';
const CATEGORIES = ['loaders', 'icons', 'interactions', 'status'] as const;
const LOCALES = [
  { code: 'en', prefix: '/', htmlLang: 'en', ogLocale: 'en_US', imgSuffix: '' },
  { code: 'zh', prefix: '/zh/', htmlLang: 'zh-CN', ogLocale: 'zh_CN', imgSuffix: '-zh' },
  { code: 'ja', prefix: '/ja/', htmlLang: 'ja', ogLocale: 'ja_JP', imgSuffix: '' },
  { code: 'ko', prefix: '/ko/', htmlLang: 'ko', ogLocale: 'ko_KR', imgSuffix: '' },
  { code: 'es', prefix: '/es/', htmlLang: 'es', ogLocale: 'es_ES', imgSuffix: '' },
  { code: 'fr', prefix: '/fr/', htmlLang: 'fr', ogLocale: 'fr_FR', imgSuffix: '' },
  { code: 'de', prefix: '/de/', htmlLang: 'de', ogLocale: 'de_DE', imgSuffix: '' },
  { code: 'pt', prefix: '/pt/', htmlLang: 'pt', ogLocale: 'pt_BR', imgSuffix: '' },
] as const;
type Locale = (typeof LOCALES)[number];
const HREFLANGS: readonly (readonly [string, string])[] = [
  ['en', '/'], ['zh-CN', '/zh/'], ['zh-Hans', '/zh/'], ['ja', '/ja/'], ['ko', '/ko/'],
  ['es', '/es/'], ['fr', '/fr/'], ['de', '/de/'], ['pt', '/pt/'], ['x-default', '/'],
];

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

function headingCountOutsideFences(markdown: string) {
  let inFence = false;
  let count = 0;
  for (const line of markdown.split('\n')) {
    if (/^```/.test(line)) { inFence = !inFence; continue; }
    if (!inFence && /^# /.test(line)) count++;
  }
  return count;
}

function headerBlock(headers: string, route: string) {
  const match = headers.split(/\n{2,}/).find(block => block.split('\n')[0]?.trim() === route);
  assert.ok(match, 'missing _headers block for ' + route);
  return match;
}

async function checkRepoDiscoveryConfig() {
  const headers = await readFile('app/public/_headers', 'utf8');
  assert.match(headerBlock(headers, '/*'), /Strict-Transport-Security:/);
  for (const route of ['/llms.txt', '/llms-full.txt']) {
    const block = headerBlock(headers, route);
    assert.match(block, /Content-Type:\s*text\/plain;\s*charset=utf-8/);
    assert.match(block, /Access-Control-Allow-Origin:\s*\*/);
  }
  for (const route of ['/notices.txt', '/404.html', '/examples/*.json']) {
    assert.match(headerBlock(headers, route), /X-Robots-Tag:\s*noindex/);
  }
  for (const image of ['/converter.png', '/converter-zh.png', '/examples.png', '/examples-zh.png', '/react-native.png', '/react-native-zh.png']) {
    assert.match(headerBlock(headers, image), /Cache-Control:\s*public,\s*max-age=/);
  }
  const playground = await readFile('playground/index.html', 'utf8');
  assert.match(playground, /<meta\s+name="robots"\s+content="noindex,\s*nofollow"\s*\/?>/i);
}

async function checkPage(page: Page, url: string, locale: Locale, suffix: string, converterTitle: string) {
  const guide = suffix === 'react-native/';
  const gallery = suffix === 'examples/';
  const path = locale.prefix + suffix;
  const response = await page.goto(url + path);
  assert.equal(response?.status(), 200, path);
  assert.doesNotMatch(response.headers()['x-robots-tag'] ?? '', /noindex/i);
  assert.equal(await page.locator('html').getAttribute('lang'), locale.htmlLang, path);
  assert.equal(await page.locator('h1').count(), 1, path);
  assert.equal(await page.locator('meta[name=robots][content*=noindex]').count(), 0, path);
  assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), site + path, path);
  assert.equal(await page.locator('link[rel=describedby]').getAttribute('href'), '/llms.txt', path);
  assert.equal(await page.locator('link[rel=alternate][type="text/plain"][href="/llms-full.txt"]').count(), 1, path);
  const icons = await page.locator('link[rel=icon]').evaluateAll(nodes => nodes.map(node => node.getAttribute('href') ?? ''));
  assert.ok(icons.length > 0 && icons.every(href => href.startsWith('/') && !href.startsWith('data:')), path);
  assert.equal(await page.locator('meta[property="og:locale"]').getAttribute('content'), locale.ogLocale, path);
  const altOg = await page.locator('meta[property="og:locale:alternate"]').evaluateAll(
    nodes => nodes.map(node => node.getAttribute('content') ?? '').sort(),
  );
  assert.deepEqual(altOg, LOCALES.filter(item => item.code !== locale.code).map(item => item.ogLocale).sort(), path);
  assert.equal(await page.locator('meta[property="og:image:width"]').getAttribute('content'), '1200');
  assert.equal(await page.locator('meta[property="og:image:height"]').getAttribute('content'), '630');
  assert.equal(await page.locator('meta[property="og:image:type"]').getAttribute('content'), 'image/png');
  const expectedImage = site + '/' + (guide ? 'react-native' : gallery ? 'examples' : 'converter') + locale.imgSuffix + '.png';
  assert.equal(await page.locator('meta[property="og:image"]').getAttribute('content'), expectedImage, path);
  assert.equal(await page.locator('meta[name="twitter:image"]').getAttribute('content'), expectedImage, path);
  const ogAlt = await page.locator('meta[property="og:image:alt"]').getAttribute('content');
  const twAlt = await page.locator('meta[name="twitter:image:alt"]').getAttribute('content');
  assert.ok(ogAlt && ogAlt === twAlt, path);
  if (guide || gallery) assert.notEqual(ogAlt, converterTitle, path);
  for (const [hreflang, prefix] of HREFLANGS) {
    assert.equal(await page.locator(`link[hreflang="${hreflang}"]`).getAttribute('href'), site + prefix + suffix, path);
  }
  assert.equal(await page.locator('.lang-menu .lang-list a').count(), LOCALES.length, path);
  assert.equal(await page.locator('.lang-menu .lang-list a[aria-current="true"]').getAttribute('href'), path, path);
  const schemas = await page.locator('script[type="application/ld+json"]').evaluateAll(
    nodes => nodes.map(node => JSON.parse(node.textContent ?? '')),
  );
  assert.equal(schemas.length, guide || gallery ? 1 : 2, path);
  const [data, faqSchema] = schemas;
  assert.equal(data['@type'], guide ? 'TechArticle' : gallery ? 'CollectionPage' : 'WebApplication');
  assert.match(String(data['@id'] ?? ''), /^https:\/\//);
  assert.equal(data.isPartOf?.['@type'], 'WebSite');
  assert.equal(data.isPartOf?.inLanguage, locale.htmlLang, path);
  assert.match(String(data.publisher?.logo?.url ?? ''), /^https:\/\//);
  assert.deepEqual(data.image, { '@type': 'ImageObject', url: expectedImage, width: 1200, height: 630, caption: ogAlt });
  assert.equal(data.url, site + path);
  assert.equal(data.description, await page.locator('meta[name=description]').getAttribute('content'));
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), path);
  if (gallery) {
    const count = await page.locator('article').count();
    assert.equal(count, 100, path);
    assert.equal(data.mainEntity.numberOfItems, count);
    assert.equal(data.mainEntity.itemListElement.length, count);
    assert.equal(data.hasPart?.distribution?.['@type'], 'DataDownload');
    assert.equal(data.hasPart?.distribution?.contentUrl, site + '/examples/catalog.json');
    assert.equal(await page.locator('article a[download]').count(), count * 2);
    assert.equal(await page.locator('article details p').count(), count);
  } else if (guide) {
    for (const file of ['build-pulse.mts', 'Pulse.tsx']) {
      const code = (await readFile(sample + file, 'utf8')).trim();
      assert.ok((await page.locator('pre code').allTextContents()).includes(code), file);
    }
    const parts = Array.isArray(data.hasPart) ? data.hasPart : [data.hasPart];
    const howTo = parts.find((part: { '@type'?: string }) => part?.['@type'] === 'HowTo');
    assert.ok(howTo && Array.isArray(howTo.step) && howTo.step.length >= 4, path);
    if (locale.code !== 'en') {
      const aboutNames = (data.about ?? []).map((item: { name?: string }) => item?.name);
      assert.ok(!aboutNames.includes('SVG animation'), locale.code + ' TechArticle about should be localized');
    }
    assert.equal(await page.locator('a[download]').count(), 2);
  } else {
    assert.match(String(data.softwareVersion ?? ''), /^\d+\.\d+\.\d+/);
    assert.match(String(data.logo ?? ''), /^https:\/\//);
    assert.deepEqual(data.screenshot, { '@type': 'ImageObject', url: expectedImage, width: 1200, height: 630, caption: ogAlt });
    if (locale.code === 'zh') {
      assert.match(String(data.keywords ?? ''), /SVG 转 Lottie/);
      assert.ok(Array.isArray(data.featureList) && data.featureList.every((item: string) => /[\u4e00-\u9fff]/.test(item)));
    }
    assert.ok(await page.locator('main a[href="' + path + 'examples/"]').isVisible());
    assert.ok(await page.locator('main a[href="' + path + 'react-native/"]').isVisible());
    assert.ok(await page.locator('#why-svg-css table').isVisible());
    assert.ok(await page.locator('#ai-workflow').isVisible());
    const faqCount = await page.locator('#faq .faq-item').count();
    assert.ok(faqCount >= 5);
    assert.equal(faqSchema['@type'], 'FAQPage');
    assert.equal(faqSchema.inLanguage, locale.htmlLang);
    assert.equal(faqSchema.mainEntity.length, faqCount);
  }
  return await page.title();
}

export async function testDiscovery(browser: Browser, url: string) {
  await checkRepoDiscoveryConfig();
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
    for (const bot of ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot']) {
      assert.ok(robots.includes('User-agent: ' + bot), 'missing crawler stanza for ' + bot);
    }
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
    const expectedPaths = LOCALES.flatMap(({ prefix }) => ['', 'react-native/', 'examples/'].map(route => site + prefix + route));
    assert.equal(paths.length, 24);
    assert.deepEqual(paths.sort(), expectedPaths.sort());
    assert.equal(alternates, paths.length * HREFLANGS.length);
    for (const asset of [
      ['/favicon.svg', /image\/svg\+xml/], ['/favicon.ico', /icon|octet-stream/],
      ['/apple-touch-icon.png', /image\/png/], ['/icon-192.png', /image\/png/],
      ['/icon-512.png', /image\/png/], ['/site.webmanifest', /manifest\+json|json/],
      ['/converter.png', /image\/png/], ['/converter-zh.png', /image\/png/],
      ['/examples.png', /image\/png/], ['/examples-zh.png', /image\/png/],
      ['/react-native.png', /image\/png/], ['/react-native-zh.png', /image\/png/],
    ] as const) {
      await get(asset[0], asset[1]);
    }
    const catalog = JSON.parse(await get('/examples/catalog.json', /application\/json/));
    for (const key of ['name', 'version', 'license', 'homepage', 'repository', 'llmsTxt']) {
      assert.ok(catalog[key], 'catalog.json missing ' + key);
    }
    assert.deepEqual(catalog.languages, LOCALES.map(item => item.code));
    assert.equal(catalog.count, 100);
    assert.ok(Array.isArray(catalog.examples) && catalog.examples.length === 100);
    const categoryCounts = new Map<string, number>();
    for (const item of catalog.examples) {
      categoryCounts.set(item.category, (categoryCounts.get(item.category) ?? 0) + 1);
      for (const locale of LOCALES) {
        assert.ok(item.name?.[locale.code], `${item.id} missing name.${locale.code}`);
        assert.ok(item.summary?.[locale.code], `${item.id} missing summary.${locale.code}`);
        assert.ok(item.prompt?.[locale.code], `${item.id} missing prompt.${locale.code}`);
        assert.equal(item.edits?.[locale.code], site + locale.prefix + '#' + item.id, `${item.id} edits.${locale.code}`);
      }
      assert.ok(Array.isArray(item.features) && item.features.length > 0, item.id + ' missing features');
      assert.equal(item.editZh, site + '/zh/#' + item.id, item.id + ' editZh');
      assert.equal(item.galleryUrl, site + '/examples/#' + item.id, item.id + ' galleryUrl');
    }
    for (const category of CATEGORIES) assert.equal(categoryCounts.get(category), 25, 'category ' + category);
    const index = await get('/llms.txt', /^text\/plain/);
    const full = await get('/llms-full.txt', /^text\/plain/);
    assert.equal(headingCountOutsideFences(full), 1, 'llms-full.txt should have a single H1');
    for (const term of [site + '/examples/catalog.json', site + '/#reconnect', site + '/#faq', '100']) {
      assert.ok(index.includes(term), 'llms.txt missing ' + term);
    }
    for (const term of ['## Frequently asked questions', '## 中文概览', '## Multilingual website editions', '120,000', '1 MiB', 'CompileWarning', 'compile_svg_with_diagnostics']) {
      assert.ok(full.includes(term), 'llms-full.txt missing ' + term);
    }
    for (const doc of [index, full]) {
      assert.ok(doc.includes('compileWithDiagnostics') && doc.includes('npx svg2lottie') && doc.includes('main/docs/mobile-playback.md'));
      assert.ok(!/upcoming|next npm release/i.test(doc));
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
    for (const [indexPos, locale] of LOCALES.entries()) {
      await page.setViewportSize({ width: indexPos % 2 === 1 ? 375 : 1366, height: 812 });
      const converterTitle = await checkPage(page, url, locale, '', '');
      for (const route of ['react-native/', 'examples/']) await checkPage(page, url, locale, route, converterTitle);
    }
    assert.equal((await page.request.get(url + '/unknown-discovery-page/')).status(), 404);
    console.log('Static 8-language pages (24 routes), sitemap, 100-item catalog, agent docs, 404 and pulse asset verified');
  } finally {
    await page.close();
  }
}
