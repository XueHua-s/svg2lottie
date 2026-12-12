type Compile = (svg: string, fps: number) => string;

/** One loading attempt per module. A rejected attempt must never poison later calls. */
export function createCompiler(load: () => Promise<unknown>, convert: Compile) {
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

  function compile(svg: string, fps: number): string {
    if (!ready) throw new Error('Call and await init() before compile()');
    return convert(svg, fps);
  }

  return { init, compile };
}
