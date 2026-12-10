import { readFile } from 'node:fs/promises';
import initWasm from './svg2lottie_wasm.js';

export { compile } from './svg2lottie_wasm.js';

export default async function init() {
  const bytes = await readFile(new URL('./svg2lottie_wasm_bg.wasm', import.meta.url));
  await initWasm({ module_or_path: bytes });
}
