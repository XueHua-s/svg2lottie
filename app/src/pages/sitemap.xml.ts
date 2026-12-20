import type { APIContext } from 'astro';
import { execFileSync } from 'node:child_process';
import { pages, type PageKind } from '../site';

const routeSources: Record<PageKind, string[]> = {
  converter: [
    ':(top)app/src/ConverterPage.astro',
    ':(top)app/src/Converter.tsx',
    ':(top)app/src/LandingSeo.astro',
    ':(top)app/src/landing-content.ts',
    ':(top)app/src/Layout.astro',
    ':(top)app/src/schema.ts',
    ':(top)app/src/site.ts',
  ],
  guide: [
    ':(top)app/src/ReactNative.astro',
    ':(top)app/src/Layout.astro',
    ':(top)app/src/schema.ts',
    ':(top)app/src/site.ts',
    ':(top)examples/react-native',
    ':(top)fixtures/pulse.svg',
  ],
  gallery: [
    ':(top)app/src/gallery',
    ':(top)app/src/Layout.astro',
    ':(top)app/src/schema.ts',
    ':(top)app/src/site.ts',
    ':(top)fixtures',
  ],
};

function gitLastmod(paths: string[]): string | null {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...paths], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}T/.test(out)) return out;
    const head = execFileSync('git', ['log', '-1', '--format=%cI'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}T/.test(head) ? head : null;
  } catch {
    return null;
  }
}

export function GET({ site }: APIContext) {
  const locations = pages.flatMap(({ kind, en, zh }) => {
    const enUrl = new URL(en.path, site).href;
    const zhUrl = new URL(zh.path, site).href;
    const lastmod = gitLastmod(routeSources[kind]);
    const alternates = [
      `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>`,
      `    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhUrl}"/>`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>`,
    ];
    return [enUrl, zhUrl].map(loc => [
      '  <url>',
      `    <loc>${loc}</loc>`,
      ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
      ...alternates,
      '  </url>',
    ].join('\n'));
  });
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...locations,
    '</urlset>\n',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
