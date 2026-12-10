import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { build, preview } from 'vite';

const here = fileURLToPath(new URL('.', import.meta.url));

function verify({ animations, invalidSvg, invalidFps }) {
  for (const [name, animation] of Object.entries(animations)) {
    assert.match(animation.v, /^5\./, name);
    assert.equal(animation.fr, 60, name);
    assert.equal(animation.w, 64, name);
    assert.equal(animation.h, 64, name);
    assert.ok(animation.layers.some(({ ty }) => ty === 4), name);
  }
  assert.equal(animations.spinner.op, 84);
  assert.ok(animations.checkmark.op > 39);
  assert.equal(animations.pulse.op, 78);
  assert.match(invalidSvg, /invalid SVG/);
  assert.match(invalidFps, /frame rate must be finite and positive/);
}

export async function smoke({ work, tarball, manifest, expected, repo }) {
  const consumer = join(work, 'consumer');
  await mkdir(consumer);
  await writeFile(join(consumer, 'package.json'), JSON.stringify({ private: true, type: 'module' }));
  execFileSync('npm', [
    'install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--engine-strict', tarball,
  ], { cwd: consumer, stdio: 'inherit' });
  const installed = join(consumer, 'node_modules', manifest.name);
  assert.deepEqual((await readdir(installed)).sort(), expected);
  assert.deepEqual(JSON.parse(await readFile(join(installed, 'package.json'), 'utf8')), manifest);
  const fixtures = Object.fromEntries(await Promise.all(['spinner', 'checkmark', 'pulse'].map(async (name) => [
    name, await readFile(join(repo, 'fixtures', `${name}.svg`), 'utf8'),
  ])));
  for (const name of ['index.html', 'browser.ts', 'probe.mjs']) {
    await copyFile(join(here, name), join(consumer, name));
  }

  const { probe } = await import(pathToFileURL(join(consumer, 'probe.mjs')).href);
  const nodeResult = await probe(fixtures);
  verify(nodeResult);
  const tsc = join(here, 'node_modules/typescript/bin/tsc');
  for (const resolution of ['NodeNext', 'Bundler']) {
    execFileSync(process.execPath, [tsc, '--noEmit', '--strict', '--target', 'ES2022',
      '--module', resolution === 'NodeNext' ? 'NodeNext' : 'ESNext',
      '--moduleResolution', resolution, 'browser.ts',
    ], { cwd: consumer, stdio: 'inherit' });
  }

  // Use a non-root URL so the browser smoke checks packaged WASM asset resolution.
  const options = { root: consumer, configFile: false, base: '/smoke/' };
  await build(options);
  const assets = join(consumer, 'dist/assets');
  const wasm = (await readdir(assets)).filter((file) => file.endsWith('.wasm'));
  assert.equal(wasm.length, 1);
  assert.deepEqual(await readFile(join(assets, wasm[0])), await readFile(join(installed, 'svg2lottie_wasm_bg.wasm')));
  const server = await preview({ ...options, preview: { host: '127.0.0.1', port: 0 } });
  const browser = await chromium.launch().catch(async (error) => {
    await server.close();
    throw error;
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const address = server.httpServer.address();
    const base = `http://127.0.0.1:${address.port}/smoke/`;
    assert.equal((await page.goto(base)).status(), 200);
    const wasmResponse = page.waitForResponse(`${base}assets/${wasm[0]}`);
    const [response, browserResult] = await Promise.all([
      wasmResponse, page.evaluate((input) => window.svg2lottieSmoke.probe(input), fixtures),
    ]);
    assert.equal(response.status(), 200);
    assert.match(response.headers()['content-type'], /^application\/wasm\b/);
    assert.deepEqual(browserResult, nodeResult);
    const converted = await page.evaluate((svg) => window.svg2lottieSmoke.convert(svg), fixtures.pulse);
    assert.deepEqual(JSON.parse(converted), nodeResult.animations.pulse);
    assert.deepEqual(errors, []);
  } finally {
    try { await browser.close(); } finally { await server.close(); }
  }
  console.log('Installed tarball passed Node ESM, TypeScript and Vite/Chromium smoke tests');
}
