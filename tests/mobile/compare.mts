import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { PNG } from 'pngjs';
import { ids, samples } from './frames.ts';

export const shots = [
  ...ids.flatMap(id => samples[id].map(frame => id + '-' + frame)),
  'reduced-a', 'reduced-b', 'visit-1', 'visit-2',
  ...Array.from({ length: 4 }, (_, i) => 'resume-' + i),
];

// Compare in logical coordinates across different native device pixel densities.
// Ink-normalization catches a disappearing shape even on a mostly white canvas.
export function errorRatio(reference: Buffer, actual: Buffer) {
  const a = PNG.sync.read(reference);
  const b = PNG.sync.read(actual);
  assert.ok(Math.abs(a.width / a.height - b.width / b.height) < 0.01);
  let ink = 0;
  let delta = 0;
  for (let y = 0; y < a.height; y++) {
    const row = Math.floor((y + 0.5) * b.height / a.height) * b.width;
    for (let x = 0; x < a.width; x++) {
      const i = (y * a.width + x) * 4;
      const j = (row + Math.floor((x + 0.5) * b.width / a.width)) * 4;
      for (let c = 0; c < 3; c++) {
        const expected = 255 - a.data[i + c]!;
        const observed = (255 - b.data[j + c]!) * b.data[j + 3]! / 255;
        delta += Math.abs(expected - observed);
        ink += expected;
      }
    }
  }
  assert.ok(ink > 0, 'Empty reference');
  return delta / ink;
}

// iOS view-shot embeds a Display P3 profile. pngjs exposes raw RGB values
// without applying that profile. ColorSync converts a copy for comparison
// against Chromium's sRGB reference. Leave original evidence untouched.
function readCaptures() {
  let dir = 'evidence/';
  if (process.platform === 'darwin') {
    dir = 'evidence/srgb/';
    mkdirSync(dir, { recursive: true });
    execFileSync('sips', ['--matchTo', '/System/Library/ColorSync/Profiles/sRGB Profile.icc',
      ...shots.map(name => 'evidence/' + name + '.png'), '--out', dir]);
  }
  return (id: string) => readFileSync(dir + id + '.png');
}

export function compare() {
  const capture = readCaptures();
  const baseline = (id: string) => readFileSync('assets/' + id + '.png');
  const differences = new Map<string, number>();
  for (const name of shots) {
    if (name.startsWith('resume-')) continue;
    const frame = /^(visit|reduced)-/.test(name) ? 'payment-48' : name;
    const delta = errorRatio(baseline(frame), capture(name));
    differences.set(name, delta);
    console.log(name, 'relative error', delta.toFixed(4));
  }
  const still = errorRatio(capture('reduced-a'), capture('reduced-b'));
  const resumed = [1, 2, 3].map(i => errorRatio(capture('resume-0'), capture('resume-' + i)));
  console.log('reduced motion delta', still, 'resume deltas', resumed);
  assert.ok(still < 0.005, 'Reduced-motion output moved');
  assert.ok(Math.max(...resumed) > 0.1, 'Pulse failed to resume');
  for (const [name, error] of differences) assert.ok(error < 0.08, name + ' differs from source');
  for (const id of ids) {
    const [start, peak] = samples[id];
    const motion = errorRatio(capture(id + '-' + start), capture(id + '-' + peak));
    assert.ok(motion > 0.01, 'No visible motion in ' + id);
  }
}
