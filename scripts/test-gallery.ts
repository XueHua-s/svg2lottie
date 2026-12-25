import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import type { Browser, Page } from 'playwright-core';
import { verifyExampleTable } from './example-table.ts';
import { compareFrames } from './verify-render.ts';

const LANGS = ['en', 'zh', 'ja', 'ko', 'es', 'fr', 'de', 'pt'] as const;
const CATEGORIES = ['loaders', 'icons', 'interactions', 'status'] as const;
type Lang = (typeof LANGS)[number];
type Category = (typeof CATEGORIES)[number];

const flagship: Record<string, { loop: boolean; frames: number; samples?: number[] }> = {
  equalizer: { loop: true, frames: 72, samples: [0, 11, 33, 50, 71] },
  payment: { loop: false, frames: 49, samples: [0, 12, 25, 39, 48] },
  like: { loop: false, frames: 43, samples: [0, 16, 23, 33, 42] },
  typing: { loop: true, frames: 72, samples: [0, 8, 22, 42, 71] },
  rocket: { loop: true, frames: 144, samples: [0, 18, 72, 143] },
  bell: { loop: false, frames: 61, samples: [0, 10, 22, 35, 60] },
  reconnect: { loop: false, frames: 61, samples: [0, 12, 30, 48, 60] },
  spinner: { loop: true, frames: 84, samples: [14, 64] },
  checkmark: { loop: false, frames: 40, samples: [12, 39] },
  pulse: { loop: true, frames: 78, samples: [0, 39] },
  orbit: { loop: true, frames: 144 },
  hourglass: { loop: true, frames: 144 },
  sync: { loop: true, frames: 96 },
  upload: { loop: true, frames: 90 },
  sparkles: { loop: true, frames: 108 },
  radar: { loop: true, frames: 120 },
  charging: { loop: true, frames: 96 },
  download: { loop: false, frames: 55 },
  lock: { loop: false, frames: 55 },
  send: { loop: false, frames: 55 },
  bookmark: { loop: false, frames: 49 },
  toggle: { loop: false, frames: 43 },
  trophy: { loop: false, frames: 55 },
  alert: { loop: false, frames: 55 },
};

interface Item {
  id: string;
  category: Category;
  name: Record<Lang, string>;
  summary: Record<Lang, string>;
  prompt: Record<Lang, string>;
  features: string[];
  edit: string;
  editZh: string;
  edits: Record<Lang, string>;
  galleryUrl: string;
  svg: string;
  json: string;
  width: number;
  height: number;
  fps: number;
  frames: number;
  loop: boolean;
}
type Layer = { ks: Record<string, { a: number; k: { s: number[] }[] }> };

function hasAnimatedTrack(node: unknown): boolean {
  if (!node || typeof node !== 'object') return false;
  if (Array.isArray(node)) return node.some(hasAnimatedTrack);
  const record = node as Record<string, unknown>;
  if (record.a === 1 && Array.isArray(record.k) && record.k.length > 0) return true;
  return Object.values(record).some(hasAnimatedTrack);
}

function checkTracks(id: string, layers: Layer[]) {
  const tracks = (prop: string, axis = 0) => layers.flatMap(layer => {
    const track = layer.ks[prop];
    return track?.a === 1 ? [track.k.map(key => Math.round(key.s[axis]!))] : [];
  });
  if (id === 'equalizer') {
    const bars = tracks('s', 1);
    assert.equal(bars.length, 11);
    assert.ok(bars.every(keys => keys.includes(100) && keys[0] === keys.at(-1)));
    assert.ok(new Set(bars.map(keys => keys[0])).size >= 3);
  } else if (id === 'typing') {
    const dots = tracks('o');
    assert.equal(dots.length, 3);
    assert.ok(dots.every(keys => keys.includes(60) && keys.includes(100)));
    assert.equal(tracks('p', 1).length, 3);
  } else if (id === 'like') {
    assert.ok(tracks('s').some(keys => keys.includes(114) && keys.at(-1) === 100));
    assert.deepEqual(tracks('o'), [[0, 0, 100, 0]]);
  } else if (id === 'bell') {
    assert.deepEqual(tracks('r'), [[0, 15, -13, 9, -6, 3, 0]]);
    assert.equal(tracks('o')[0]?.at(-1), 100);
  } else if (id === 'reconnect') {
    const opacity = tracks('o');
    assert.equal(opacity.filter(keys => keys[0] === 18 && keys.at(-1) === 100).length, 3);
    assert.ok(opacity.some(keys => keys.join() === '0,0,100,100'));
  } else if (id === 'payment') {
    assert.deepEqual(tracks('p', 1), [[8, 0]]);
    assert.equal(tracks('o')[0]?.at(-1), 100);
  } else if (id === 'orbit') {
    assert.ok(tracks('r').length >= 2);
  } else if (id === 'sparkles') {
    assert.equal(tracks('s').length, 3);
    assert.equal(tracks('o').length, 3);
  } else if (id === 'charging') {
    assert.ok(tracks('o').length >= 4);
  } else if (id === 'alert') {
    assert.ok(tracks('r').some(keys => keys[0] === 0 && keys.at(-1) === 0 && keys.some(v => v !== 0)));
  }
}

async function runPool<T>(items: readonly T[], concurrency: number, worker: (item: T) => Promise<void>) {
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (cursor < items.length) {
      const next = items[cursor++];
      if (next !== undefined) await worker(next);
    }
  }));
}

async function checkFiles(page: Page, browser: Browser, url: string, item: Item): Promise<number> {
  const { id, width, height, frames, fps, loop } = item;
  const base = 'https://svg2lottie.pages.dev';
  const spec = flagship[id];
  assert.equal(item.edit, base + '/#' + id);
  assert.equal(item.editZh, base + '/zh/#' + id);
  assert.equal(item.galleryUrl, base + '/examples/#' + id);
  assert.equal(item.svg, base + '/examples/' + id + '.svg');
  assert.equal(item.json, base + '/examples/' + id + '.json');
  for (const lang of LANGS) assert.ok(item.name[lang] && item.summary[lang] && item.prompt[lang] && item.edits[lang], id + ' ' + lang);
  assert.equal(fps, 60, id);
  assert.ok(frames > 0, id);
  if (spec) assert.deepEqual([frames, loop], [spec.frames, spec.loop], id);
  const [svgFile, jsonFile] = await Promise.all([item.svg, item.json].map(file =>
    page.request.get(url + new URL(file).pathname)));
  assert.equal(svgFile!.status(), 200, id);
  assert.equal(jsonFile!.status(), 200, id);
  assert.match(svgFile!.headers()['content-type'] ?? '', /image\/svg\+xml/);
  assert.match(jsonFile!.headers()['content-type'] ?? '', /application\/json/);
  // Never execute SVG from a remote response in the frame comparison document.
  const svg = await readFile('fixtures/' + id + '.svg', 'utf8');
  assert.equal(await svgFile!.text(), svg, id);
  const json = await jsonFile!.text();
  assert.equal(json, await readFile('app/dist/examples/' + id + '.json', 'utf8'), id);
  const animation = JSON.parse(json);
  assert.deepEqual([animation.w, animation.h, animation.fr, animation.ip, animation.op], [width, height, fps, 0, frames], id);
  assert.ok(hasAnimatedTrack(animation), id + ' missing animated track');
  checkTracks(id, animation.layers);
  if (id === 'reconnect') {
    const edited = svg.replace('700ms', '900ms');
    assert.notEqual(edited, svg);
    const { default: init, compile } = await import('svg2lottie');
    await init();
    const changed = JSON.parse(compile(edited, fps));
    assert.equal(changed.op, 73);
    assert.equal(changed.layers[0].ks.o.k[1].t, 54);
    assert.deepEqual(changed.layers.slice(1), animation.layers.slice(1).map((layer: object) => ({ ...layer, op: 73 })));
  }
  const samples = spec?.samples ?? [...new Set([0, Math.floor(frames / 2), frames - 1])];
  await compareFrames(browser, id, svg, json, samples);
  return samples.length;
}

const INTERACT_LOCALES = [
  { lang: 'en' as Lang, home: '/', width: 1366, reduced: false, copied: 'Copied' },
  { lang: 'zh' as Lang, home: '/zh/', width: 375, reduced: true, copied: '已复制' },
  { lang: 'ja' as Lang, home: '/ja/', width: 1366, reduced: false, copied: 'コピーしました' },
] as const;

async function interact(page: Page, url: string, cfg: (typeof INTERACT_LOCALES)[number], items: Item[]) {
  const { lang, home, reduced, copied } = cfg;
  await page.goto(url + home + 'examples/');
  await page.waitForFunction(
    total => document.querySelectorAll('.motion svg').length === total,
    items.length, { timeout: 30000 },
  );
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), home + 'examples/');
  const domCards = await page.locator('.tile').evaluateAll(nodes => nodes.map(card => ({
    id: card.id,
    mode: card.getAttribute('data-mode'),
    category: card.getAttribute('data-category'),
    title: card.querySelector('h2')?.textContent?.trim(),
    prompt: card.querySelector('details p')?.textContent,
    editHref: card.querySelector('.tile-title a')?.getAttribute('href'),
    downloads: Array.from(card.querySelectorAll('a[download]'), link => link.getAttribute('href')),
  })));
  assert.equal(domCards.length, items.length);
  for (const [index, item] of items.entries()) {
    const card = domCards[index]!;
    assert.deepEqual(card, {
      id: item.id,
      mode: item.loop ? 'loop' : 'once',
      category: item.category,
      title: item.name[lang],
      prompt: item.prompt[lang],
      editHref: home + '#' + item.id,
      downloads: [new URL(item.svg).pathname, new URL(item.json).pathname],
    });
  }
  const state = (name: string, action: string) =>
    page.locator('#' + name + ' .motion-control[data-state="' + action + '"]');
  if (reduced) await state('equalizer', 'play').click();
  await state('equalizer', 'pause').click();
  await state('equalizer', 'play').waitFor();
  await page.locator('[data-filter=once]').click();
  assert.equal(await page.locator('.tile:visible').count(), items.filter(i => !i.loop).length);
  await state('payment', 'replay').click();
  await state('payment', 'pause').waitFor();
  await state('payment', 'replay').waitFor();
  await page.locator('#payment summary').click();
  await page.locator('#payment .copy-prompt').click();
  await page.getByText(copied, { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await page.locator('#payment details p').innerText());
  await page.locator('[data-filter=loop]').click();
  assert.equal(await page.locator('.tile:visible').count(), items.filter(i => i.loop).length);
  await page.locator('[data-filter=all]').click();

  // Category filter pills + composable playback filter.
  await page.locator('.category-bar button[data-category=loaders]').click();
  assert.equal(await page.locator('.category-bar button[data-category=loaders]').getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('.tile:visible').count(), 25);
  await page.locator('.category-bar button[data-category=icons]').click();
  await page.locator('[data-filter=loop]').click();
  assert.equal(await page.locator('.tile:visible').count(), items.filter(i => i.category === 'icons' && i.loop).length);
  await page.locator('[data-filter=all]').click();
  await page.locator('.category-bar button[data-category=all]').click();
  assert.equal(await page.locator('.tile:visible').count(), items.length);

  // Instant search, empty state, and reset.
  const search = page.locator('input.gallery-search');
  await search.fill('orbit');
  assert.ok(await page.locator('#orbit').isVisible());
  assert.ok(await page.locator('#payment').isHidden());
  assert.ok(await page.locator('.search-clear').isVisible());
  await search.fill('zz-no-such-animation-999');
  assert.equal(await page.locator('.tile:visible').count(), 0);
  assert.ok(await page.locator('.gallery-empty').isVisible());
  await page.locator('.gallery-reset').click();
  assert.equal(await search.inputValue(), '');
  assert.ok(await page.locator('.gallery-empty').isHidden());
  assert.equal(await page.locator('.tile:visible').count(), items.length);

  // Dark / light canvas contrast toggle.
  const collection = page.locator('.collection');
  const backdrop = page.locator('[data-backdrop-toggle]');
  assert.equal(await collection.getAttribute('data-backdrop'), 'light');
  assert.equal(await backdrop.getAttribute('aria-pressed'), 'false');
  await backdrop.click();
  assert.equal(await collection.getAttribute('data-backdrop'), 'dark');
  assert.equal(await backdrop.getAttribute('aria-pressed'), 'true');
  await backdrop.click();
  assert.equal(await collection.getAttribute('data-backdrop'), 'light');

  // Edit-in-converter roundtrip.
  await page.locator('#payment .tile-title a').click();
  await page.locator('.good').waitFor();
  assert.equal(await page.locator('textarea').inputValue(), await readFile('fixtures/payment.svg', 'utf8'));
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('.primary').click()]);
  assert.equal(download.suggestedFilename(), 'payment.json');
  assert.equal(await readFile(await download.path(), 'utf8'), await readFile('app/dist/examples/payment.json', 'utf8'));
}

export async function testGallery(browser: Browser, url: string) {
  await verifyExampleTable();
  let totalFrames = 0;
  let totalItems = 0;
  for (const cfg of INTERACT_LOCALES) {
    const page = await browser.newPage({
      viewport: { width: cfg.width, height: 830 },
      reducedMotion: cfg.reduced ? 'reduce' : 'no-preference',
      permissions: ['clipboard-write', 'clipboard-read'],
    });
    try {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      const res = await page.request.get(url + '/examples/catalog.json');
      assert.equal(res.status(), 200);
      const { examples }: { examples: Item[] } = await res.json();
      assert.equal(examples.length, 100);
      totalItems = examples.length;
      for (const cat of CATEGORIES) assert.equal(examples.filter(item => item.category === cat).length, 25, cat);
      for (const id of Object.keys(flagship)) assert.ok(examples.some(item => item.id === id), 'missing flagship ' + id);
      if (cfg.lang === 'en') {
        await runPool(examples, 6, async item => {
          const count = await checkFiles(page, browser, url, item);
          totalFrames += count;
        });
      }
      await interact(page, url, cfg, examples);
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  }
  console.log(totalItems, 'paired animations,', totalFrames, 'gallery frames, controls and exports verified');
}
