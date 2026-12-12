import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFile, mkdtemp, readFile, realpath, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { workspaceVersion } from '../packages/svg2lottie/version.ts';

// Cargo verifies a build, but only running tests outside the checkout catches
// include_str! and runtime fixture paths which accidentally reach the workspace.
const work = await mkdtemp(join(await realpath(tmpdir()), 'svg2lottie-crate-'));
const name = 'svg2lottie-core';
const archive = name + '-' + workspaceVersion();
const target = resolve(process.env.CARGO_TARGET_DIR ?? 'target');
try {
  execFileSync('cargo', [
    'package', '--locked', '--allow-dirty', '--target-dir', target, '-p', name,
  ], { stdio: 'inherit' });
  const file = join(target, 'package', archive + '.crate');
  const entries = execFileSync('tar', ['-tzf', file], { encoding: 'utf8' }).trim().split('\n');
  assert.ok(entries.every(path => path.startsWith(archive + '/') && !path.split('/').includes('..')));
  execFileSync('tar', ['-xzf', file, '-C', work]);
  assert.deepEqual(await readFile(join(work, archive, 'LICENSE')), await readFile('LICENSE'));
  // Keep rustup on the workspace toolchain without modifying the extracted crate.
  await copyFile('rust-toolchain.toml', join(work, 'rust-toolchain.toml'));
  // A shared target can reuse tests with a previous extraction's manifest
  // path and embedded fixtures. Build this archive in its own empty target.
  execFileSync('cargo', ['test', '--locked', '--offline', '--target-dir', join(work, 'target')], {
    cwd: join(work, archive), stdio: 'inherit',
  });
} finally {
  await rm(work, { force: true, recursive: true });
}
