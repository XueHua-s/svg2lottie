import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { resolve } from 'node:path';

// Release stripping leaves source locations in Rust panic messages. Use stable
// prefixes for the checkout and toolchain, even if a directory contains spaces.
const home = homedir();
const paths = new Map([
  [home, '/__home'],
  [resolve(process.env.CARGO_HOME ?? resolve(home, '.cargo')), '/__cargo'],
  [resolve(process.env.RUSTUP_HOME ?? resolve(home, '.rustup')), '/__rustup'],
  [process.cwd(), '/__src'],
]);
const inherited = process.env.CARGO_ENCODED_RUSTFLAGS?.split('\x1f') ??
  (process.env.RUSTFLAGS ?? process.env.CARGO_TARGET_WASM32_UNKNOWN_UNKNOWN_RUSTFLAGS ?? '').split(/\s+/);
const flags = [...inherited.filter(Boolean), ...Array.from(paths, ([path, prefix]) =>
  '--remap-path-prefix=' + path + '=' + prefix)];

execFileSync('wasm-pack', [
  'build', 'crates/wasm', '--target', 'web', '--release',
  '--out-dir', '../../packages/svg2lottie/pkg', '--', '--locked',
], {
  stdio: 'inherit',
  env: { ...process.env, CARGO_ENCODED_RUSTFLAGS: flags.join('\x1f') },
});

const wasm = await readFile('packages/svg2lottie/pkg/svg2lottie_wasm_bg.wasm');
for (const path of paths.keys()) {
  assert.ok(!wasm.includes(path + '/'), 'WASM still contains a local absolute path');
}
