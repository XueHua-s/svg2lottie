import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import type { Browser, Page } from 'playwright-core';
import { verifyExampleTable } from './example-table.ts';
import { compareFrames } from './verify-render.ts';

const expected = {
  equalizer: { loop: true, frames: 72, samples: [0, 11, 33, 50, 71] },
  payment: { loop: false, frames: 49, samples: [0, 12, 25, 39, 48] },
  like: { loop: false, frames: 43, samples: [0, 16, 23, 33, 42] },
  typing: { loop: true, frames: 72, samples: [0, 8, 22, 42, 71] },
  rocket: { loop: true, frames: 144, samples: [0, 18, 72, 143] },
  bell: { loop: false, frames: 61, samples: [0, 10, 22, 35, 60] },
  reconnect: { loop: false, frames: 61, samples: [0, 12, 30, 48, 60] },
  // The playground already compares these three SVGs against the local compiler.
  spinner: { loop: true, frames: 84, samples: [14, 64] },
  checkmark: { loop: false, frames: 40, samples: [12, 39] },
  pulse: { loop: true, frames: 78, samples: [0, 39] },
};

interface Item {
  id: keyof typeof expected;
  name: { en: string; zh: string };
  prompt: { en: string; zh: string };
  edit: string;
  svg: string;
  json: string;
  width: number;
  height: number;
  fps: number;
  frames: number;
  loop: boolean;
}
type Layer = { ks: Record<string, { a: number; k: { s: number[] }[] }> };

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
  }
}

async function checkFiles(page: Page, browser: Browser, url: string, item: Item) {
  const { id, width, height, frames, fps, loop } = item;
  const base = 'https://svg2lottie.pages.dev';
  const sample = expected[id];
  assert.equal(item.edit, base + '/#' + id);
  assert.equal(item.svg, base + '/examples/' + id + '.svg');
  assert.equal(item.json, base + '/examples/' + id + '.json');
  assert.deepEqual([fps, frames, loop], [60, sample.frames, sample.loop], id);
  const [svgFile, jsonFile] = await Promise.all([item.svg, item.json].map(file =>
    page.request.get(url + new URL(file).pathname)));
  assert.equal(svgFile!.status(), 200);
  assert.equal(jsonFile!.status(), 200);
  assert.match(svgFile!.headers()['content-type'] ?? '', /image\/svg\+xml/);
  assert.match(jsonFile!.headers()['content-type'] ?? '', /application\/json/);
  // Never execute SVG from a remote response in the frame comparison document.
  const svg = await readFile('fixtures/' + id + '.svg', 'utf8');
  assert.equal(await svgFile!.text(), svg);
  const json = await jsonFile!.text();
  assert.equal(json, await readFile('app/dist/examples/' + id + '.json', 'utf8'), id);
  const animation = JSON.parse(json);
  assert.deepEqual([animation.w, animation.h, animation.fr, animation.ip, animation.op], [width, height, fps, 0, frames]);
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
  await compareFrames(browser, id, svg, json, sample.samples);
}

async function interact(page: Page, url: string, zh: boolean, items: Item[]) {
  const home = zh ? '/zh/' : '/';
  await page.goto(url + home + 'examples/');
  await page.waitForFunction(total => document.querySelectorAll('.motion svg').length === total, items.length);
  for (const item of items) {
    const card = page.locator('#' + item.id);
    const lang = zh ? 'zh' : 'en';
    assert.equal(await card.locator('h2').innerText(), item.name[lang]);
    assert.equal(await card.locator('details p').textContent(), item.prompt[lang]);
    assert.equal(await card.locator('.tile-title a').getAttribute('href'), home + '#' + item.id);
    assert.deepEqual(await card.locator('a[download]').evaluateAll(links => links.map(a => a.getAttribute('href'))),
      [new URL(item.svg).pathname, new URL(item.json).pathname]);
  }
  const state = (name: string, action: string) =>
    page.locator('#' + name + ' .motion-control[data-state="' + action + '"]');
  if (zh) await state('equalizer', 'play').click();
  await state('equalizer', 'pause').click();
  await state('equalizer', 'play').waitFor();
  await page.locator('[data-filter=once]').click();
  assert.equal(await page.locator('.tile:visible').count(), items.filter(i => !i.loop).length);
  await state('payment', 'replay').click();
  await state('payment', 'pause').waitFor();
  await state('payment', 'replay').waitFor();
  await page.locator('#payment summary').click();
  await page.locator('#payment .copy-prompt').click();
  await page.getByText(zh ? '已复制' : 'Copied', { exact: true }).waitFor();
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), await page.locator('#payment details p').innerText());
  await page.locator('[data-filter=loop]').click();
  assert.equal(await page.locator('.tile:visible').count(), items.filter(i => i.loop).length);
  await page.locator('[data-filter=all]').click();
  await page.locator('#payment .tile-title a').click();
  await page.locator('.good').waitFor();
  assert.equal(await page.locator('textarea').inputValue(), await readFile('fixtures/payment.svg', 'utf8'));
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('.primary').click()]);
  assert.equal(download.suggestedFilename(), 'payment.json');
  assert.equal(await readFile(await download.path(), 'utf8'), await readFile('app/dist/examples/payment.json', 'utf8'));
}

export async function testGallery(browser: Browser, url: string) {
  await verifyExampleTable();
  for (const zh of [false, true]) {
    const page = await browser.newPage({
      viewport: { width: zh ? 375 : 1366, height: 830 }, reducedMotion: zh ? 'reduce' : 'no-preference',
      permissions: ['clipboard-write', 'clipboard-read'],
    });
    try {
      const errors: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      const res = await page.request.get(url + '/examples/catalog.json');
      assert.equal(res.status(), 200);
      const { examples }: { examples: Item[] } = await res.json();
      assert.deepEqual(examples.map(item => item.id).sort(), Object.keys(expected).sort());
      if (!zh) for (const item of examples) await checkFiles(page, browser, url, item);
      await interact(page, url, zh, examples);
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  }
  const frames = Object.values(expected).reduce((n, item) => n + item.samples.length, 0);
  console.log(Object.keys(expected).length, 'paired animations,', frames, 'gallery frames, controls and exports verified');
}
