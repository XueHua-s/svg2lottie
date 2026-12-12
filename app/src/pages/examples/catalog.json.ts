import type { APIContext } from 'astro';
import { gallery } from '../../gallery/build';

export async function GET({ site }: APIContext) {
  const items = (await gallery).map(({ info }) => ({
    ...info, svg: new URL(info.svg, site), json: new URL(info.json, site),
    edit: new URL('/#' + info.id, site),
  }));
  return Response.json({ examples: items });
}
