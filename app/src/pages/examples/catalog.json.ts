import type { APIContext } from 'astro';
import appPkgRaw from '../../../package.json?raw';
import { gallery } from '../../gallery/build';
import { repo } from '../../site';

const version: string = (JSON.parse(appPkgRaw) as { dependencies: { svg2lottie: string } }).dependencies.svg2lottie;

export async function GET({ site }: APIContext) {
  const items = (await gallery).map(({ info }) => ({
    ...info,
    svg: new URL(info.svg, site).href,
    json: new URL(info.json, site).href,
    edit: new URL('/#' + info.id, site).href,
    editZh: new URL(info.editZh, site).href,
    galleryUrl: new URL(info.galleryUrl, site).href,
  }));
  return Response.json(
    {
      name: 'svg2lottie',
      version,
      license: 'MIT',
      homepage: new URL('/', site).href,
      repository: repo,
      llmsTxt: new URL('/llms.txt', site).href,
      count: items.length,
      examples: items,
    },
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
}
