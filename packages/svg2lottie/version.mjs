import { execFileSync } from 'node:child_process';

const metadata = JSON.parse(execFileSync('cargo', [
  'metadata', '--format-version', '1', '--no-deps', '--locked',
], { cwd: new URL('../../', import.meta.url), encoding: 'utf8' }));
const members = metadata.packages.filter(({ id }) => metadata.workspace_members.includes(id));
const core = members.find(({ name }) => name === 'svg2lottie-core');
const wasm = members.find(({ name }) => name === 'svg2lottie-wasm');
if (!wasm || !core || core.version !== wasm.version) {
  throw new Error('Expected matching versions for the core and WASM workspace crates');
}
console.log(wasm.version);
