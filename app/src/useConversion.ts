import { useEffect, useState } from 'react';
import type { Result } from './convert.worker';

export const maxBytes = 1024 * 1024;

export function useConversion(svg: string, fps: number, retry: number) {
  const [state, setState] = useState<{ svg: string; fps: number; retry: number; result: Result }>();
  useEffect(() => {
    if (!svg.trim()) return;
    let worker: Worker | undefined;
    let expired = false;
    let deadline: number;
    function finish(result: Result) {
      if (expired) return;
      expired = true;
      clearTimeout(deadline);
      worker?.terminate();
      setState({ svg, fps, retry, result });
    }
    const start = setTimeout(() => {
      if (new TextEncoder().encode(svg).length > maxBytes) return finish({ error: 'size' });
      try {
        worker = new Worker(new URL('./convert.worker.ts', import.meta.url), { type: 'module' });
        worker.onmessage = ({ data }: MessageEvent<Result>) => finish(data);
        worker.onerror = () => finish({ error: 'failed' });
        deadline = window.setTimeout(() => finish({ error: 'timeout' }), 15000);
        worker.postMessage({ svg, fps });
      } catch {
        finish({ error: 'failed' });
      }
    }, 180);
    return () => {
      expired = true;
      clearTimeout(start);
      clearTimeout(deadline);
      worker?.terminate();
    };
  }, [svg, fps, retry]);
  if (state?.svg === svg && state.fps === fps && state.retry === retry) return state.result;
}
