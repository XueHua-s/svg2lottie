import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

interface Workspace {
  workspace_members: string[];
  packages: { id: string; name: string; version: string }[];
}

/** Cargo owns both the Rust version and the corresponding npm release tag. */
export function workspaceVersion(): string {
  const metadata: Workspace = JSON.parse(execFileSync('cargo', [
    'metadata', '--format-version', '1', '--no-deps', '--locked',
  ], { cwd: new URL('../../', import.meta.url), encoding: 'utf8' }));
  const members = metadata.packages.filter(({ id }) => metadata.workspace_members.includes(id));
  const core = members.find(({ name }) => name === 'svg2lottie-core');
  const wasm = members.find(({ name }) => name === 'svg2lottie-wasm');
  assert.ok(core && wasm && core.version === wasm.version, 'Expected matching Cargo workspace versions');
  assert.match(core.version, /^\d+\.\d+\.\d+(?:-[0-9a-zA-Z.-]+)?$/);
  return core.version;
}

if (fileURLToPath(import.meta.url) === process.argv[1]) console.log(workspaceVersion());
