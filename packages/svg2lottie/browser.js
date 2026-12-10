import initWasm from './svg2lottie_wasm.js';

export { compile } from './svg2lottie_wasm.js';

export default async function init() {
  await initWasm();
}
