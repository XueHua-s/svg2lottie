/** Load the packaged WebAssembly before calling compile. */
export default function init(): Promise<void>;

/** Compile SVG and embedded CSS animations to Lottie JSON. Throws on conversion failure. */
export function compile(svg: string, fps: number): string;
