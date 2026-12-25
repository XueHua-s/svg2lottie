import type { APIContext } from 'astro';
import appPkgRaw from '../../../package.json?raw';
import { gallery } from '../../gallery/build';
import { LANGS, type Lang } from '../../i18n';
import { repo } from '../../site';

const version: string = (JSON.parse(appPkgRaw) as { dependencies: { svg2lottie: string } }).dependencies.svg2lottie;

export async function GET({ site }: APIContext) {
  const items = (await gallery).map(({ info }) => {
    const edits = Object.fromEntries(
      LANGS.map(lang => [lang, new URL(info.edits[lang], site).href]),
    ) as Record<Lang, string>;
    return {
      ...info,
      svg: new URL(info.svg, site).href,
      json: new URL(info.json, site).href,
      edit: edits.en,
      editZh: edits.zh,
      edits,
      galleryUrl: new URL(info.galleryUrl, site).href,
    };
  });
  return Response.json(
    {
      name: 'svg2lottie',
      version,
      license: 'MIT',
      homepage: new URL('/', site).href,
      repository: repo,
      llmsTxt: new URL('/llms.txt', site).href,
      languages: LANGS,
      count: items.length,
      examples: items,
    },
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
}
