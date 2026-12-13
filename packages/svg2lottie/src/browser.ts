import { createCompiler } from './compiler.js';
import initWasm, { compile as convert, compileWithDiagnostics as report } from './svg2lottie_wasm.js';

const compiler = createCompiler(() => initWasm(), convert, report);

/** Await before compiling. Concurrent calls share a load and a failed load can be retried. */
export default compiler.init;
/** Convert an SVG at a positive frame rate to Lottie JSON. Throws on failure. */
export const compile = compiler.compile;
/** Return JSON and source locations of skipped scene elements. Throws on failure. */
export const compileWithDiagnostics = compiler.compileWithDiagnostics;
export type { Compilation, CompileWarning } from './report.js';
