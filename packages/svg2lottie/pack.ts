import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { chmod, copyFile, mkdir, mkdtemp, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { thirdPartyNotices } from './notices.ts';
import { smoke } from './smoke/check.ts';
import { workspaceVersion } from './version.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const repo = fileURLToPath(new URL('../../', import.meta.url));
const output = join(here, 'dist');
const template: { name: string; bin?: unknown; publishConfig: unknown; scripts?: unknown } = JSON.parse(
  await readFile(join(here, 'package.template.json'), 'utf8'),
);
const version = workspaceVersion();
const manifest = { ...template, version };
assert.equal(manifest.name, 'svg2lottie');
assert.deepEqual(manifest.bin, { svg2lottie: 'cli.js' });
assert.deepEqual(manifest.publishConfig, {
  registry: 'https://registry.npmjs.org/', access: 'public',
});
assert.equal(manifest.scripts, undefined, 'distributable package must not have lifecycle hooks');

const digest = (algorithm: string, bytes: Buffer, encoding: "base64" | "hex") => createHash(algorithm).update(bytes).digest(encoding);
await rm(output, { recursive: true, force: true });
const work = await mkdtemp(join(await realpath(tmpdir()), 'svg2lottie-pack-'));
try {
  const staging = join(work, 'staging');
  const generated = join(here, 'pkg');
  await mkdir(staging);
  assert.equal(execFileSync('wasm-pack', ['--version'], { encoding: 'utf8' }).trim(), 'wasm-pack 0.13.1');
  const nodeTypes = await readFile(join(generated, 'node.d.ts'));
  assert.deepEqual(nodeTypes, await readFile(join(generated, 'browser.d.ts')), 'entry point type mismatch');
  await writeFile(join(staging, 'index.d.ts'), nodeTypes);
  await copyFile(join(here, 'README.md'), join(staging, 'README.md'));
  for (const path of [
    'browser.js', 'node.js', 'cli.js', 'cli-core.js', 'compiler.js',
    'report.d.ts', 'svg2lottie_wasm.js', 'svg2lottie_wasm_bg.wasm',
  ]) {
    await copyFile(join(generated, path), join(staging, path));
  }
  await chmod(join(staging, 'cli.js'), 0o755);
  await writeFile(join(staging, 'THIRD_PARTY_NOTICES.txt'), thirdPartyNotices());
  await copyFile(join(repo, 'LICENSE'), join(staging, 'LICENSE'));
  await writeFile(join(staging, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);

  const packed: Array<{
    name: string; version: string; filename: string; integrity: string; files: {path: string}[];
  }> = JSON.parse(execFileSync('npm', [
    'pack', '--json', '--ignore-scripts', '--pack-destination', work,
  ], { cwd: staging, encoding: 'utf8' }));
  assert.equal(packed.length, 1);
  const [record] = packed;
  assert.ok(record);
  assert.equal(record.name, manifest.name);
  assert.equal(record.version, manifest.version);
  assert.equal(record.filename, `${manifest.name}-${manifest.version}.tgz`);
  const expected = [
    'LICENSE', 'THIRD_PARTY_NOTICES.txt', 'README.md', 'package.json', 'browser.js', 'node.js', 'cli.js', 'cli-core.js',
    'compiler.js', 'index.d.ts', 'report.d.ts', 'svg2lottie_wasm.js', 'svg2lottie_wasm_bg.wasm',
  ].sort();
  assert.deepEqual(record.files.map(({ path }) => path).sort(), expected);
  const tarball = join(work, record.filename);
  const bytes = await readFile(tarball);
  assert.equal(record.integrity, `sha512-${digest('sha512', bytes, 'base64')}`);
  await smoke({ work, tarball, manifest, expected, repo });
  const verified = await readFile(tarball);
  assert.deepEqual(verified, bytes, 'package changed during smoke testing');

  await mkdir(output);
  await writeFile(join(output, record.filename), verified, { flag: 'wx' });
  console.log(`Verified package: ${join(output, record.filename)}`);
  console.log(`SHA-256: ${digest('sha256', verified, 'hex')}`);
} finally {
  await rm(work, { recursive: true, force: true });
}
