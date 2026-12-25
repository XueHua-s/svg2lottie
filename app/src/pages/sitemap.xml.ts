import type { APIContext } from 'astro';
import { execFileSync } from 'node:child_process';
import { hreflangLinks, LANGS, type PageKind } from '../i18n';
import { pages } from '../site';

const routeSources: Record<PageKind, string[]> = {
  converter: [
    ':(top)app/src/ConverterPage.astro',
    ':(top)app/src/Converter.tsx',
    ':(top)app/src/LandingSeo.astro',
    ':(top)app/src/landing-content.ts',
    ':(top)app/src/i18n',
    ':(top)app/src/Layout.astro',
    ':(top)app/src/schema.ts',
    ':(top)app/src/site.ts',
  ],
  guide: [
    ':(top)app/src/ReactNative.astro',
    ':(top)app/src/i18n',
    ':(top)app/src/Layout.astro',
    ':(top)app/src/schema.ts',
    ':(top)app/src/site.ts',
    ':(top)examples/react-native',
    ':(top)fixtures/pulse.svg',
  ],
  gallery: [
    ':(top)app/src/gallery',
    ':(top)app/src/i18n',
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
  const locations = pages.flatMap(entry => {
    const lastmod = gitLastmod(routeSources[entry.kind]);
    const alternates = hreflangLinks(entry.kind, site!).map(
      ({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`,
    );
    return LANGS.map(lang => {
      const loc = new URL(entry[lang].path, site).href;
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        ...alternates,
        '  </url>',
      ].join('\n');
    });
  });
  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...locations,
    '</urlset>\n',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
