import type { APIContext } from 'astro';
import { pages } from '../site';

export function GET({ site }: APIContext) {
  const locations = pages.flatMap(({ en, zh }) => [en, zh])
    .map(({ path }) => '  <url><loc>' + new URL(path, site).href + '</loc></url>');
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...locations,
    '</urlset>',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml' } });
}
