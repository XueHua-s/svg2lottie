import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';

const packageDir = resolve(process.argv[2] ?? 'packages/svg2lottie/pkg');
const fixtureDir = resolve(process.argv[3] ?? 'fixtures');
const { default: init, compile, compileWithDiagnostics }: typeof import("../packages/svg2lottie/pkg/svg2lottie_wasm.js") = await import(
  pathToFileURL(resolve(packageDir, 'svg2lottie_wasm.js')).href
);
const wasm = await readFile(resolve(packageDir, 'svg2lottie_wasm_bg.wasm'));
await init({ module_or_path: wasm });

const mixed = '<svg viewBox="0 0 16 16">\n  <use/><path d="M0 0H4V4Z"/></svg>';
assert.deepEqual(JSON.parse(compileWithDiagnostics(mixed, 60)), {
  json: compile(mixed, 60),
  warnings: [{ code: 'skipped-element', element: 'use', line: 2, column: 3 }],
  omittedWarnings: 0,
});
assert.throws(() => compileWithDiagnostics('<svg>', 60), /invalid SVG/);

const fps = 60;
const samples = 500;
const warmups = 50;
const fixtureFrames = new Map([
  ['spinner', 84],
  ['checkmark', 39],
  ['pulse', 78],
]);

interface Track {
  a: number;
  k: { s: number[] }[];
}
interface Layer {
  ty: number;
  ks: { r?: Track; a: { k: number[] }; s: Track; o: Track };
}
interface Animation {
  layers: Layer[];
  v: string;
  fr: number;
  ip: number;
  op: number;
  w: number;
  h: number;
}

function visit(value: unknown, check: (value: unknown) => void) {
  check(value);
  if (value !== null && typeof value === 'object') {
    for (const child of Object.values(value)) visit(child, check);
  }
}

function fixtureProperties(animation: Animation) {
  const trims: { e: Track; o: Track }[] = [];
  visit(animation.layers, (value) => {
    if (value && typeof value === 'object' && 'ty' in value && value.ty === 'tm') {
      assert.ok('e' in value && 'o' in value);
      trims.push({ e: value.e as Track, o: value.o as Track });
    }
  });
  return trims;
}

for (const [name, frames] of fixtureFrames) {
  const svg = await readFile(resolve(fixtureDir, `${name}.svg`), 'utf8');
  const json = compile(svg, fps);
  assert.doesNotMatch(json, /\b(?:NaN|Infinity)\b/, name);
  const animation: Animation = JSON.parse(json);
  visit(animation, (value) => {
    assert.notEqual(value, null, `${name} contains a null value`);
    if (typeof value === 'number') assert.ok(Number.isFinite(value), name);
  });
  assert.match(animation.v, /^5\./, name);
  assert.equal(animation.fr, fps, name);
  assert.equal(animation.ip, 0, name);
  assert.equal(animation.w, 64, name);
  assert.equal(animation.h, 64, name);
  assert.ok(animation.layers.some((layer) => layer.ty === 4), name);
  const trims = fixtureProperties(animation);
  if (name === 'spinner') {
    assert.equal(animation.op, frames);
    assert.ok(animation.layers.some((layer) => layer.ks?.r?.a === 1 && layer.ks.r.k.length >= 2));
    assert.ok(trims.some((trim) => trim.o.a === 1 && trim.o.k.length >= 2));
  } else if (name === 'checkmark') {
    assert.ok(animation.op > frames, 'checkmark should retain its fully visible frame');
    assert.equal(trims.length, 2);
    assert.ok(trims.every((trim) => trim.e.a === 1 && (trim.e.k.at(-1)?.s[0] ?? 0) >= 100));
  } else {
    assert.equal(animation.op, frames);
    const dot = animation.layers.find((layer) => layer.ty === 4);
    assert.ok(dot);
    assert.deepEqual(dot.ks.a.k.slice(0, 2), [32, 32]);
    for (const track of [dot.ks.s, dot.ks.o]) {
      assert.equal(track.a, 1);
      assert.deepEqual(track.k[0]?.s, track.k.at(-1)?.s);
    }
  }

  for (let i = 0; i < warmups; i += 1) compile(svg, fps);
  const elapsed: number[] = [];
  for (let i = 0; i < samples; i += 1) {
    const start = performance.now();
    compile(svg, fps);
    elapsed.push(performance.now() - start);
  }
  const mean = elapsed.reduce((total, duration) => total + duration, 0) / samples;
  elapsed.sort((left, right) => left - right);
  const p95 = elapsed[Math.ceil(samples * 0.95) - 1];
  assert.ok(p95 !== undefined);
  console.log(`${name}: ${mean.toFixed(3)} ms mean, ${p95.toFixed(3)} ms p95 (${samples} calls)`);
}

assert.throws(() => compile('<svg>', fps), /invalid SVG/);
assert.throws(() => compile('<svg/>', 0), /frame rate must be finite and positive/);
assert.throws(() => compile('<svg width="32" height="32"><rect width="5" height="5" transform="scale(1e308)"/></svg>', fps), /invalid SVG/);
const deep = '<svg viewBox="0 0 8 8">' + '<g>'.repeat(500) + '<circle r="1"/>' + '</g>'.repeat(500) + '</svg>';
assert.throws(() => compile(deep, fps), /deeply nested SVG/);
const icon = await readFile(new URL('../docs/assets/icon.svg', import.meta.url), 'utf8');
const logo: Animation = JSON.parse(compile(icon, fps));
assert.equal(logo.w, 128);
assert.equal(logo.h, 128);
assert.ok(fixtureProperties(logo).some(trim => trim.e.a === 1));
assert.ok(logo.layers.some(layer => layer.ks.s.a === 1));

const cli = resolve(packageDir, 'cli.js');
const cliStdin = spawnSync(process.execPath, [cli, '-', '--diagnostics'], { input: mixed, encoding: 'utf8' });
assert.equal(cliStdin.status, 0, cliStdin.stderr);
assert.equal(cliStdin.stdout, compile(mixed, 60));
assert.match(cliStdin.stderr, /warning\[skipped-element\]: <use> at line 2, column 3/);
const cliStrict = spawnSync(process.execPath, [cli, '-', '--strict'], { input: mixed, encoding: 'utf8' });
assert.equal(cliStrict.status, 1);
assert.equal(cliStrict.stdout, '');
assert.match(cliStrict.stderr, /--strict/);

console.log(`WASM smoke passed (${wasm.byteLength} raw bytes, ${gzipSync(wasm).byteLength} gzip bytes)`);
