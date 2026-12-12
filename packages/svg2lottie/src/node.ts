import { readFile } from 'node:fs/promises';
import { createCompiler } from './compiler.js';
import initWasm, { compile as convert } from './svg2lottie_wasm.js';

const compiler = createCompiler(async () => {
  const bytes = await readFile(new URL('./svg2lottie_wasm_bg.wasm', import.meta.url));
  await initWasm({ module_or_path: bytes });
}, convert);

/** Await before compiling. Concurrent calls share a load and a failed load can be retried. */
export default compiler.init;
/** Convert an SVG at a positive frame rate to Lottie JSON. Throws on failure. */
export const compile = compiler.compile;
