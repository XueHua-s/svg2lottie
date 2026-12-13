import init, { compileWithDiagnostics, type Compilation } from 'svg2lottie';
import { hasGeometry, type Composition } from '../../shared/geometry';

type Omissions = Pick<Compilation, 'warnings' | 'omittedWarnings'>;
export type Result = { error: string; omissions?: Omissions } | (Compilation & { frames: number; size: number });
type Input = { svg: string; fps: number };

async function convert({ svg, fps }: Input): Promise<Result> {
  try {
    await init();
    const report = compileWithDiagnostics(svg, fps);
    const { json } = report;
    const size = new TextEncoder().encode(json).length;
    if (size > 8 * 1024 * 1024) return { error: 'large' };
    const data: Composition & { op: number; ip: number } = JSON.parse(json);
    if (!hasGeometry(data)) {
      const { warnings, omittedWarnings } = report;
      return { error: 'empty', omissions: { warnings, omittedWarnings } };
    }
    return { ...report, frames: Math.max(1, Math.ceil(data.op - data.ip)), size };
  } catch (error) {
    return { error: error instanceof Error ? error.message.slice(0, 360) : 'failed' };
  }
}

// A separate worker lets the editor cancel old compiles, including a stuck WASM call.
self.onmessage = async ({ data }: MessageEvent<Input>) => {
  self.postMessage(await convert(data));
};
