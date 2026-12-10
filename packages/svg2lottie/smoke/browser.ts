import init, { compile } from '@xuehua-s/svg2lottie';

export async function convert(svg: string): Promise<string> {
  await init();
  return compile(svg, 60);
}

// Type-check only; browsers must not execute these invalid calls.
if (false) {
  // @ts-expect-error a numeric frame rate is required
  compile('<svg/>');
  // @ts-expect-error a string is not a frame rate
  compile('<svg/>', '60');
}
