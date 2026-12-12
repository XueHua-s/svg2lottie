import type { APIContext } from 'astro';
import init, { compile } from 'svg2lottie';
import pulse from '../../../../fixtures/pulse.svg?raw';

export function getStaticPaths() {
  return ['pulse.svg', 'pulse.json'].map(asset => ({ params: { asset } }));
}

export async function GET({ params }: APIContext) {
  if (params.asset === 'pulse.svg') {
    return new Response(pulse, { headers: { 'Content-Type': 'image/svg+xml' } });
  }
  await init();
  return new Response(compile(pulse, 60), { headers: { 'Content-Type': 'application/json' } });
}
