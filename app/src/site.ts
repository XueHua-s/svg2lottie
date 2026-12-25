import {
  getCopy,
  LANGS,
  pageImage,
  pagePath,
  type Lang,
  type PageKind,
  type PageMeta,
} from './i18n';

export const SITE = 'https://svg2lottie.pages.dev';
export const REPO = 'https://github.com/XueHua-s/svg2lottie';
export const NPM = 'https://www.npmjs.com/package/svg2lottie';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const repo = REPO;
export const features = REPO + '/blob/main/docs/supported-matrix.md';
export const npm = NPM;
export const skill = REPO + '/blob/main/skills/svg-to-lottie/SKILL.md';

export interface LocalizedPage extends PageMeta {
  path: string;
  image: string;
}

export type PageEntry = { kind: PageKind } & Record<Lang, LocalizedPage>;

function buildPageEntry(kind: PageKind): PageEntry {
  const entry = { kind } as PageEntry;
  for (const lang of LANGS) {
    entry[lang] = {
      path: pagePath(kind, lang),
      image: pageImage(kind, lang),
      ...getCopy(lang).pages[kind],
    };
  }
  return entry;
}

// One set of localized URLs for static paths, alternates and the sitemap.
export const pages: readonly PageEntry[] = [
  buildPageEntry('converter'),
  buildPageEntry('guide'),
  buildPageEntry('gallery'),
];

export function getPage(kind: PageKind): PageEntry {
  const entry = pages.find(page => page.kind === kind);
  if (!entry) throw new Error('Unknown page kind: ' + kind);
  return entry;
}
