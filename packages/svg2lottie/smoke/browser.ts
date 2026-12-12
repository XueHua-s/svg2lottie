import init, { compile } from '@xuehua-s/svg2lottie';
import { probe } from './probe.js';

export async function convert(svg: string): Promise<string> {
  await init();
  return compile(svg, 60);
}

// Check the public signature in both module resolution modes without running invalid calls.
type Exact<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;
type Assert<T extends true> = T;
export type CompileContract = Assert<Exact<typeof compile, (svg: string, fps: number) => string>>;
export type InitContract = Assert<Exact<typeof init, () => Promise<void>>>;

Object.assign(window, { svg2lottieSmoke: { probe, convert } });
