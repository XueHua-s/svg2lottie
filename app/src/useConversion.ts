import { useEffect, useRef, useState } from 'react';
import { hasGeometry, type Composition } from '../../shared/geometry';
import type { Result } from './convert.worker';
import { sources, type ExampleId } from './gallery/sources';

export const maxBytes = 1024 * 1024;

let warmWorker: Worker | null = null;
let workerBusy = false;

function resetWorker() {
  warmWorker?.terminate();
  warmWorker = null;
  workerBusy = false;
}

function acquireWorker(): Worker {
  if (workerBusy) resetWorker();
  if (!warmWorker) {
    warmWorker = new Worker(new URL('./convert.worker.ts', import.meta.url), { type: 'module' });
  }
  workerBusy = true;
  return warmWorker;
}

function prebuiltId(svg: string, fps: number): ExampleId | undefined {
  if (fps !== 60) return undefined;
  return (Object.entries(sources) as [ExampleId, string][]).find(([, source]) => source === svg)?.[0];
}

async function fetchPrebuilt(id: ExampleId, signal: AbortSignal): Promise<Result | null> {
  const response = await fetch('/examples/' + id + '.json', { signal });
  if (!response.ok) return null;
  const json = await response.text();
  const size = new TextEncoder().encode(json).length;
  if (size > 8 * 1024 * 1024) return { error: 'large' };
  const data: Composition & { op: number; ip: number } = JSON.parse(json);
  if (!hasGeometry(data)) return null;
  return {
    json,
    warnings: [],
    omittedWarnings: 0,
    frames: Math.max(1, Math.ceil(data.op - data.ip)),
    size,
  };
}

export function useConversion(svg: string, fps: number, retry: number) {
  const [state, setState] = useState<{ svg: string; fps: number; retry: number; result: Result }>();
  const initial = useRef(true);

  useEffect(() => {
    if (!svg.trim()) return;
    let worker: Worker | null = null;
    let expired = false;
    let deadline: number | undefined;
    const controller = new AbortController();
    const prebuilt = prebuiltId(svg, fps);
    const delay = initial.current || prebuilt ? 0 : 180;

    function finish(result: Result, dropWorker = false) {
      if (expired) return;
      expired = true;
      window.clearTimeout(deadline);
      if (worker) {
        worker.onmessage = null;
        worker.onerror = null;
      }
      if (dropWorker) resetWorker();
      else if (worker && worker === warmWorker) workerBusy = false;
      worker = null;
      setState({ svg, fps, retry, result });
    }

    function runWorker() {
      if (expired) return;
      if (new TextEncoder().encode(svg).length > maxBytes) return finish({ error: 'size' });
      try {
        worker = acquireWorker();
        worker.onmessage = ({ data }: MessageEvent<Result>) => finish(data);
        worker.onerror = () => finish({ error: 'failed' }, true);
        deadline = window.setTimeout(() => finish({ error: 'timeout' }, true), 15000);
        worker.postMessage({ svg, fps });
      } catch {
        finish({ error: 'failed' }, true);
      }
    }

    const start = window.setTimeout(() => {
      initial.current = false;
      if (!prebuilt) return runWorker();
      void fetchPrebuilt(prebuilt, controller.signal)
        .then(result => (result ? finish(result) : runWorker()))
        .catch(() => {
          if (!expired) runWorker();
        });
    }, delay);

    return () => {
      expired = true;
      controller.abort();
      window.clearTimeout(start);
      window.clearTimeout(deadline);
      if (worker) {
        worker.onmessage = null;
        worker.onerror = null;
        // Abort any in-flight compile immediately so stale WASM work cannot leak or block.
        resetWorker();
      }
    };
  }, [svg, fps, retry]);

  if (state?.svg === svg && state.fps === fps && state.retry === retry) return state.result;
}
