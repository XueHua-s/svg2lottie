import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

interface CliSmokeInput {
  consumer: string;
  fixtures: Record<'spinner' | 'checkmark' | 'pulse', string>;
  expectedAnimations: Record<'spinner' | 'checkmark' | 'pulse', string>;
  version: string;
}

/** Exercise the installed npm bin entry end-to-end against real WASM and fixtures. */
export async function smokeCli({ consumer, fixtures, expectedAnimations, version }: CliSmokeInput) {
  const bin = join(consumer, 'node_modules/.bin/svg2lottie');
  const run = (args: string[], input?: string) => spawnSync(bin, args, {
    cwd: consumer,
    encoding: 'utf8',
    ...(input !== undefined ? { input } : {}),
  });

  const help = run(['--help']);
  assert.equal(help.status, 0, help.stderr);
  assert.match(help.stdout, /Usage: svg2lottie <input\.svg\|->/);
  assert.equal(help.stderr, '');

  const ver = run(['--version']);
  assert.equal(ver.status, 0, ver.stderr);
  assert.equal(ver.stdout, `svg2lottie ${version}\n`);
  assert.equal(ver.stderr, '');

  const pulsePath = join(consumer, 'pulse.svg');
  const outPath = join(consumer, 'pulse.json');
  await writeFile(pulsePath, fixtures.pulse, 'utf8');

  const toStdout = run([pulsePath]);
  assert.equal(toStdout.status, 0, toStdout.stderr);
  assert.equal(toStdout.stderr, '');
  assert.equal(toStdout.stdout, expectedAnimations.pulse);

  const toFile = run([pulsePath, '-o', outPath]);
  assert.equal(toFile.status, 0, toFile.stderr);
  assert.equal(toFile.stdout, '');
  assert.equal(toFile.stderr, '');
  assert.equal(await readFile(outPath, 'utf8'), expectedAnimations.pulse);

  const fromStdin = run(['-', '--fps', '30'], fixtures.spinner);
  assert.equal(fromStdin.status, 0, fromStdin.stderr);
  assert.equal(fromStdin.stderr, '');
  const spinner30: { v: string; fr: number; op: number; layers: { ty: number }[] } = JSON.parse(fromStdin.stdout);
  assert.match(spinner30.v, /^5\./);
  assert.equal(spinner30.fr, 30);
  assert.equal(spinner30.op, 42);
  assert.ok(spinner30.layers.some(({ ty }) => ty === 4));

  const mixed = '<svg viewBox="0 0 10 10">\n  <text>Pay</text><circle r="3"/></svg>';
  const diag = run(['-', '--diagnostics'], mixed);
  assert.equal(diag.status, 0, diag.stderr);
  assert.match(diag.stderr, /warning\[skipped-element\]: <text> at line 2, column 3/);
  const parsedMixed: { layers: { ty: number }[] } = JSON.parse(diag.stdout);
  assert.ok(parsedMixed.layers.some(({ ty }) => ty === 4));

  const strictOut = join(consumer, 'strict-blocked.json');
  const strictFail = run(['-', '-o', strictOut, '--strict'], mixed);
  assert.equal(strictFail.status, 1);
  assert.equal(strictFail.stdout, '');
  assert.match(strictFail.stderr, /warning\[skipped-element\]: <text> at line 2, column 3/);
  assert.match(strictFail.stderr, /--strict/);
  assert.equal(existsSync(strictOut), false);

  const strictPass = run([pulsePath, '--strict']);
  assert.equal(strictPass.status, 0, strictPass.stderr);
  assert.equal(strictPass.stderr, '');
  assert.equal(strictPass.stdout, expectedAnimations.pulse);

  const invalidOut = join(consumer, 'invalid-blocked.json');
  const invalidSvg = run(['-', '-o', invalidOut], '<svg>');
  assert.equal(invalidSvg.status, 1);
  assert.equal(invalidSvg.stdout, '');
  assert.match(invalidSvg.stderr, /invalid SVG/);
  assert.equal(existsSync(invalidOut), false);

  const badFps = run([pulsePath, '--fps', '0']);
  assert.equal(badFps.status, 2);
  assert.equal(badFps.stdout, '');
  assert.match(badFps.stderr, /--fps must be a finite positive number/);

  const missingArgs = run([]);
  assert.equal(missingArgs.status, 2);
  assert.equal(missingArgs.stdout, '');
  assert.match(missingArgs.stderr, /Missing input file/);
}
