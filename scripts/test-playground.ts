import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium, type Browser, type Page } from 'playwright-core';
import { preview } from 'vite';
import { compareFrames } from './verify-render.ts';

async function exported(page: Page) {
  const [file] = await Promise.all([page.waitForEvent('download'), page.click('#download')]);
  assert.equal(file.suggestedFilename(), 'animation.json');
  return readFile(await file.path(), 'utf8');
}

async function testEditor(page: Page, browser: Browser) {
  const source = page.locator('#source');
  const status = (text: string) => page.waitForFunction(
    expected => document.getElementById('status')?.textContent === expected, text,
  );
  const disabled = async () => {
    assert.ok(await page.locator('#download').isDisabled());
    assert.ok(await page.locator('#copy').isDisabled());
    assert.equal(await page.locator('#lottie-preview svg').count(), 0);
  };
  const box = (content: string) => '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">' + content + '</svg>';
  const circle = '<circle cx="32" cy="32" r="16" fill="red"/>';
  await source.fill('');
  await status('Waiting for SVG');
  await disabled();
  // A single radius propagates to the other axis before clamping. These
  // examples deliberately omit viewBox to exercise the intrinsic viewport.
  for (const [axis, attributes] of Object.entries({
    rx: 'width="10" height="50" rx="20"',
    ry: 'width="50" height="10" ry="20"',
  })) {
    const svg = box('<rect ' + attributes + ' fill="#6542eb"/>');
    await source.fill(svg);
    await status('Ready');
    await compareFrames(browser, axis, svg, await exported(page), [0]);
  }
  const cutout = box(
    '<path fill="#1f6f54" fill-rule="evenodd" d="M8 8 H56 V56 H8 Z M20 20 H44 V44 H20 Z"/>',
  );
  await source.fill(cutout);
  await status('Ready');
  await compareFrames(browser, 'evenodd', cutout, await exported(page), [0]);
  for (const input of [
    box('<text x="2" y="36">Hi</text>'),
    box('<defs><circle id="a" r="4"/></defs><use href="#a"/>'),
    box('<g><text>Title</text></g>'),
  ]) {
    await source.fill(input);
    await status('No supported shapes');
    assert.match(await page.innerText('#error'), /paths/);
    await disabled();
  }
  await source.fill('<svg>');
  await status('Compilation failed');
  assert.match(await page.innerText('#error'), /invalid SVG/);
  await disabled();
  const title = '🟣';
  await source.fill(box('<title>' + title + '</title><g opacity=".5">' + circle + '<text>Title</text></g>'));
  await status('Ready');
  assert.match(await page.innerText('#warning'), /Skipped 1 element.*<text>.*Convert text to paths/);
  const previewDocument = await page.getAttribute('#svg-preview', 'srcdoc');
  assert.ok(previewDocument?.includes(encodeURIComponent(title)), 'preview must preserve Unicode pairs');
  assert.ok(await page.locator('#lottie-preview path').count() > 0, 'precomposition has geometry');
  await page.fill('#fps', '0');
  await status('Compilation failed');
  await disabled();
  assert.ok(await page.locator('#warning').isHidden());
  await page.fill('#fps', '29.97');
  await status('Ready');
  assert.ok(await page.locator('#error').isHidden());
  const json = await exported(page);
  assert.equal(JSON.parse(json).fr, 29.97);
  await page.click('#copy');
  await status('JSON copied');
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), json);
  const previous = await page.locator('#svg-preview').elementHandle();
  await page.click('#replay');
  assert.ok(await previous.evaluate(frame => !frame.isConnected));
  assert.equal(await exported(page), json);
}

const server = await preview({ root: 'playground', preview: { host: '127.0.0.1', port: 0 } });
try {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ permissions: ['clipboard-read', 'clipboard-write'] });
    page.setDefaultTimeout(8_000);
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    const address = server.httpServer.address();
    assert.ok(address && typeof address !== 'string');
    const response = await page.goto('http://127.0.0.1:' + address.port);
    assert.equal(response?.status(), 200);
    for (const [name, frames] of Object.entries({
      spinner: [0, 21, 42, 63], checkmark: [12, 30, 39], pulse: [0, 19.5, 39, 58.5], icon: [0, 21, 45.6, 56],
    })) {
      await page.click('[data-template="' + name + '"]');
      await page.waitForFunction(() => document.getElementById('status')?.textContent === 'Ready');
      const svg = await readFile(name === 'icon' ? 'docs/assets/icon.svg' : 'fixtures/' + name + '.svg', 'utf8');
      assert.equal(await page.inputValue('#source'), svg);
      assert.ok(await page.locator('#lottie-preview path').count() > 0, name);
      await compareFrames(browser, name, svg, await exported(page), frames);
    }
    await testEditor(page, browser);
    assert.deepEqual(errors, []);
    console.log('Playground controls, export and rendering passed on Chromium', browser.version());
  } finally {
    await browser.close();
  }
} finally {
  await server.close();
}
