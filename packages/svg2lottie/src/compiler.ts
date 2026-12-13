import type { Compilation } from './report.js';

type Compile = (svg: string, fps: number) => string;

/** One loading attempt per module. A rejected attempt must never poison later calls. */
export function createCompiler(load: () => Promise<unknown>, convert: Compile, report: Compile) {
  let pending: Promise<void> | undefined;
  let ready = false;

  function init(): Promise<void> {
    pending ??= Promise.resolve().then(load).then(
      () => { ready = true; },
      (reason: unknown) => {
        pending = undefined;
        throw reason;
      },
    );
    return pending;
  }

  function requireReady() {
    if (!ready) throw new Error('Call and await init() before compile()');
  }

  function compile(svg: string, fps: number): string {
    requireReady();
    return convert(svg, fps);
  }

  function compileWithDiagnostics(svg: string, fps: number): Compilation {
    requireReady();
    return JSON.parse(report(svg, fps));
  }

  return { init, compile, compileWithDiagnostics };
}
