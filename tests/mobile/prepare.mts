import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import init, { compile } from 'svg2lottie';
import { ids, samples } from './frames.ts';

// Keep the build step in Node. Metro sees only the static JSON files.
await init();
await mkdir('assets', { recursive: true });
const browser = await chromium.launch();
try {
  for (const id of ids) {
    const svg = await readFile('../../fixtures/' + id + '.svg', 'utf8');
    const json = compile(svg, 60);
    const { w, h, op, fr } = JSON.parse(json);
    assert.equal(fr, 60);
    assert.equal(op, samples[id][2] + 1, id);
    await writeFile('assets/' + id + '.json', json);
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
    await page.setContent('<style>body{margin:0}svg{display:block}</style>' + svg);
    for (const frame of samples[id]) {
      await page.evaluate(time => {
        for (const anim of document.getAnimations()) {
          anim.pause();
          anim.currentTime = time;
        }
      }, frame * 1000 / fr);
      await page.screenshot({ path: 'assets/' + id + '-' + frame + '.png' });
    }
    await page.close();
    console.log(id, samples[id], 'reference frames ready');
  }
} finally {
  await browser.close();
}
