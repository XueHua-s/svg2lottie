import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { build, preview } from 'vite';
import { smokeCli } from './cli.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const require = createRequire(import.meta.url);
const tsc = join(dirname(require.resolve('typescript/package.json')), 'bin/tsc');
type Fixtures = Record<'spinner' | 'checkmark' | 'pulse', string>;
interface Results {
  animations: Fixtures;
  invalidSvg: string;
  invalidFps: string;
  beforeInit: string;
  report: { warnings: unknown[]; omittedWarnings: number; json: string };
}
interface Probe {
  probe(input: Fixtures): Promise<Results>;
  convert(svg: string): Promise<string>;
}
declare global {
  interface Window { svg2lottieSmoke: Probe }
}

function verify({ animations, invalidSvg, invalidFps, beforeInit, report }: Results) {
  assert.deepEqual(report.warnings, [{ code: 'skipped-element', element: 'text', line: 2, column: 3 }]);
  assert.equal(report.omittedWarnings, 0);
  assert.ok(JSON.parse(report.json).layers.some((layer: { ty: number }) => layer.ty === 4));
  assert.match(beforeInit, /await init/);
  for (const [name, json] of Object.entries(animations)) {
    const animation: {
      v: string; fr: number; w: number; h: number; op: number; layers: {ty: number}[];
    } = JSON.parse(json);
    assert.match(animation.v, /^5\./, name);
    assert.equal(animation.fr, 60, name);
    assert.equal(animation.w, 64, name);
    assert.equal(animation.h, 64, name);
    assert.ok(animation.layers.some(({ ty }) => ty === 4), name);
    assert.equal(animation.op, name === 'spinner' ? 84 : name === 'pulse' ? 78 : 40, name);
  }
  assert.match(invalidSvg, /invalid SVG/);
  assert.match(invalidFps, /frame rate must be finite and positive/);
}

/** Type-check against the installed tarball, never against a workspace alias. */
function buildProbe(consumer: string) {
  for (const resolution of ['NodeNext', 'Bundler']) {
    const node = resolution === 'NodeNext';
    execFileSync(process.execPath, [tsc, '--strict', '--noUncheckedIndexedAccess', '--target', 'ES2022',
      '--module', node ? 'NodeNext' : 'ESNext', '--moduleResolution', resolution,
      '--resolveJsonModule', ...(node ? ['--outDir', 'out'] : ['--noEmit']), 'browser.ts', 'node.ts', 'probe.ts', 'consumer.mts',
    ], { cwd: consumer, stdio: 'inherit' });
  }
}

export async function smoke({ work, tarball, manifest, expected, repo }: {
  work: string; tarball: string; manifest: {name: string; version: string}; expected: string[]; repo: string;
}) {
  const consumer = join(work, 'consumer');
  await mkdir(consumer);
  await writeFile(join(consumer, 'package.json'), JSON.stringify({ private: true, type: 'module' }));
  execFileSync('npm', [
    'install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--engine-strict', tarball,
  ], { cwd: consumer, stdio: 'inherit' });
  const installed = join(consumer, 'node_modules', manifest.name);
  assert.deepEqual((await readdir(installed)).sort(), expected);
  assert.deepEqual(JSON.parse(await readFile(join(installed, 'package.json'), 'utf8')), manifest);
  const fixture = (name: string) => readFile(join(repo, 'fixtures', name + '.svg'), 'utf8');
  const fixtures = { spinner: await fixture('spinner'), pulse: await fixture('pulse'), checkmark: await fixture('checkmark') };
  await writeFile(join(consumer, 'fixtures.json'), JSON.stringify(fixtures));
  for (const name of ['index.html', 'browser.ts', 'node.ts', 'probe.ts', 'consumer.mts']) {
    await copyFile(join(here, name), join(consumer, name));
  }
  buildProbe(consumer);
  // Exercise the installed ESM entry without inheriting the workspace's TS loader.
  const nodeResult: Results = JSON.parse(execFileSync(process.execPath, ['out/node.js'], {
    cwd: consumer, encoding: 'utf8',
  }));
  verify(nodeResult);
  await smokeCli({
    consumer,
    fixtures,
    expectedAnimations: nodeResult.animations,
    version: manifest.version,
  });

  // A non-root URL tests packaged WASM asset resolution, including the file bytes.
  const options = { root: consumer, configFile: false as const, base: '/smoke/' };
  await build(options);
  const assets = join(consumer, 'dist/assets');
  const wasm = (await readdir(assets)).filter((file) => file.endsWith('.wasm'));
  assert.equal(wasm.length, 1);
  const [file] = wasm;
  assert.ok(file);
  assert.deepEqual(await readFile(join(assets, file)), await readFile(join(installed, 'svg2lottie_wasm_bg.wasm')));
  const server = await preview({ ...options, preview: { host: '127.0.0.1', port: 0 } });
  const browser = await chromium.launch().catch(async (error) => {
    await server.close();
    throw error;
  });
  try {
    const page = await browser.newPage();
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const address = server.httpServer.address();
    assert.ok(address && typeof address !== 'string');
    const base = 'http://127.0.0.1:' + address.port + '/smoke/';
    let loads = 0;
    page.on('request', request => { if (request.url().endsWith('.wasm')) loads++; });
    assert.equal((await page.goto(base))?.status(), 200);
    const wasmUrl = base + 'assets/' + file;
    await page.route(wasmUrl, route => route.fulfill({ status: 503 }), { times: 1 });
    const failures = await page.evaluate(async svg => {
      const { convert } = window.svg2lottieSmoke;
      const attempts = await Promise.allSettled([convert(svg), convert(svg)]);
      return attempts.map(result => result.status);
    }, fixtures.pulse);
    assert.deepEqual(failures, ['rejected', 'rejected']);
    assert.equal(loads, 1, 'concurrent calls must share a failed load');
    const [response, browserResult] = await Promise.all([
      page.waitForResponse(wasmUrl),
      page.evaluate((input) => window.svg2lottieSmoke.probe(input), fixtures),
    ]);
    assert.equal(response.status(), 200);
    assert.match(response.headers()['content-type'] ?? '', /^application\/wasm\b/);
    assert.deepEqual(browserResult, nodeResult);
    const converted = await page.evaluate((svg) => window.svg2lottieSmoke.convert(svg), fixtures.pulse);
    assert.equal(converted, nodeResult.animations.pulse);
    assert.equal(loads, 2, 'concurrent retries and subsequent calls must share one more load');
    assert.deepEqual(errors, []);
  } finally {
    try { await browser.close(); } finally { await server.close(); }
  }
  console.log('Installed tarball passed Node ESM, CLI, TypeScript and Vite/Chromium smoke tests');
}
