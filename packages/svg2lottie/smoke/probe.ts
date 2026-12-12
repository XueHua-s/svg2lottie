import init, { compile } from '@xuehua-s/svg2lottie';

export async function probe(fixtures: Record<string, string>) {
  function errorFor(svg: string, fps: number) {
    try {
      compile(svg, fps);
    } catch (error) {
      if (error instanceof Error) return error.message;
      throw error;
    }
    throw new Error('Expected compile to throw');
  }

  const beforeInit = errorFor('<svg/>', 60);
  await Promise.all([init(), init(), init()]);
  const animations = Object.fromEntries(Object.entries(fixtures).map(([name, svg]) => [
    name, compile(svg, 60),
  ]));
  return { beforeInit, animations, invalidSvg: errorFor('<svg>', 60), invalidFps: errorFor('<svg/>', 0) };
}
