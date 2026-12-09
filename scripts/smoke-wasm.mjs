import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';

const packageDir = resolve(process.argv[2] ?? 'playground/src/pkg');
const fixtureDir = resolve(process.argv[3] ?? 'fixtures');
const { default: init, compile } = await import(
  pathToFileURL(resolve(packageDir, 'svg2lottie_wasm.js')).href
);
const wasm = await readFile(resolve(packageDir, 'svg2lottie_wasm_bg.wasm'));
await init({ module_or_path: wasm });

const fps = 60;
const samples = 500;
const warmups = 50;
const fixtureFrames = new Map([
  ['spinner', 84],
  ['checkmark', 39],
  ['pulse', 78],
]);

function visit(value, check) {
  check(value);
  if (value !== null && typeof value === 'object') {
    for (const child of Object.values(value)) visit(child, check);
  }
}

function fixtureProperties(animation) {
  const trims = [];
  visit(animation.layers, (value) => {
    if (value?.ty === 'tm') trims.push(value);
  });
  return trims;
}

for (const [name, frames] of fixtureFrames) {
  const svg = await readFile(resolve(fixtureDir, `${name}.svg`), 'utf8');
  const json = compile(svg, fps);
  assert.doesNotMatch(json, /\b(?:NaN|Infinity)\b/, name);
  const animation = JSON.parse(json);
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
    assert.ok(trims.every((trim) => trim.e.a === 1 && trim.e.k.at(-1).s[0] >= 100));
  } else {
    assert.equal(animation.op, frames);
    const dot = animation.layers.find((layer) => layer.ty === 4);
    assert.deepEqual(dot.ks.a.k.slice(0, 2), [32, 32]);
    for (const track of [dot.ks.s, dot.ks.o]) {
      assert.equal(track.a, 1);
      assert.deepEqual(track.k[0].s, track.k.at(-1).s);
    }
  }

  for (let i = 0; i < warmups; i += 1) compile(svg, fps);
  const elapsed = [];
  for (let i = 0; i < samples; i += 1) {
    const start = performance.now();
    compile(svg, fps);
    elapsed.push(performance.now() - start);
  }
  const mean = elapsed.reduce((total, duration) => total + duration, 0) / samples;
  elapsed.sort((left, right) => left - right);
  const p95 = elapsed[Math.ceil(samples * 0.95) - 1];
  console.log(`${name}: ${mean.toFixed(3)} ms mean, ${p95.toFixed(3)} ms p95 (${samples} calls)`);
}

assert.throws(() => compile('<svg>', fps), /invalid SVG/);
assert.throws(() => compile('<svg/>', 0), /frame rate must be finite and positive/);
console.log(`WASM smoke passed (${wasm.byteLength} raw bytes, ${gzipSync(wasm).byteLength} gzip bytes)`);
