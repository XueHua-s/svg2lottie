import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import init, { compile } from 'svg2lottie';
import { ids, samples } from './frames.ts';

// Test the proposed core before publishing. Once pinned, require parity with npm.
const checkout: Record<string, string> = JSON.parse(execFileSync('cargo', [
  'run', '--locked', '--quiet', '-p', 'svg2lottie-core', '--example', 'mobile_assets',
], { encoding: 'utf8' }));
const manifest = await readFile('../../Cargo.toml', 'utf8');
const version = manifest.match(/^version = "([^"]+)"$/m)?.[1];
assert.ok(version);
const pinned = JSON.parse(await readFile('../../app/package.json', 'utf8')).dependencies.svg2lottie;
const published = process.argv.includes('--published');
console.log('Core', version, 'npm pin', pinned, 'rendering', published ? 'npm' : 'checkout');
if (published) {
  assert.equal(pinned, version);
  await init();
}
await mkdir('assets', { recursive: true });
const browser = await chromium.launch();
try {
  for (const id of ids) {
    const svg = await readFile('../../fixtures/' + id + '.svg', 'utf8');
    const json = checkout[id];
    assert.ok(json);
    const asset: string = published ? compile(svg, 60) : json;
    if (published) assert.deepEqual(JSON.parse(asset), JSON.parse(json));
    const { w, h, op, fr } = JSON.parse(asset);
    assert.equal(fr, 60);
    assert.equal(op, samples[id][2] + 1, id);
    await writeFile('assets/' + id + '.json', asset);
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
