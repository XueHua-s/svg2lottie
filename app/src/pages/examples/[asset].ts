import type { APIContext } from 'astro';
import { gallery } from '../../gallery/build';

export async function getStaticPaths() {
  const files = (await gallery).flatMap(({ info, source, json }) => [
    { params: { asset: info.id + '.svg' }, props: { body: source, mime: 'image/svg+xml; charset=utf-8' } },
    { params: { asset: info.id + '.json' }, props: { body: json, mime: 'application/json; charset=utf-8' } },
  ]);
  return files;
}

export function GET({ props }: APIContext) {
  return new Response(props.body, { headers: { 'Content-Type': props.mime } });
}
