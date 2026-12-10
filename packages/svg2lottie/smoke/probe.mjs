import init, { compile } from '@xuehua-s/svg2lottie';

export async function probe(fixtures) {
  await init();
  const animations = Object.fromEntries(Object.entries(fixtures).map(([name, svg]) => [
    name, JSON.parse(compile(svg, 60)),
  ]));
  function errorFor(svg, fps) {
    try {
      compile(svg, fps);
    } catch (error) {
      if (error instanceof Error) return error.message;
      throw error;
    }
    throw new Error('Expected compile to throw');
  }
  return { animations, invalidSvg: errorFor('<svg>', 60), invalidFps: errorFor('<svg/>', 0) };
}
