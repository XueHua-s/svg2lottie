import type { APIContext } from 'astro';
import { pages } from '../site';

export function GET({ site }: APIContext) {
  const locations = pages.flatMap(({ en, zh }) => {
    const enUrl = new URL(en.path, site).href;
    const zhUrl = new URL(zh.path, site).href;
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>`,
      `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhUrl}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>`,
    ];
    return [enUrl, zhUrl].map(loc => [
      '  <url>',
      `    <loc>${loc}</loc>`,
      ...alternates,
      '  </url>',
    ].join('\n'));
  });
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...locations,
    '</urlset>\n',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml' } });
}
