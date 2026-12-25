export const LANGS = ['en', 'zh', 'ja', 'ko', 'es', 'fr', 'de', 'pt'] as const;
export const NON_EN_LANGS = ['zh', 'ja', 'ko', 'es', 'fr', 'de', 'pt'] as const;

export type Lang = (typeof LANGS)[number];
export type NonEnLang = (typeof NON_EN_LANGS)[number];
export type Localized<T = string> = Record<Lang, T>;
export type PageKind = 'converter' | 'guide' | 'gallery';
export type ExampleCategory = 'loaders' | 'icons' | 'interactions' | 'status';

export const EXAMPLE_CATEGORIES = ['all', 'loaders', 'icons', 'interactions', 'status'] as const;
export type GalleryCategoryFilter = (typeof EXAMPLE_CATEGORIES)[number];

export interface LocaleMeta {
  code: Lang;
  label: string;
  htmlLang: string;
  hreflangs: readonly string[];
  ogLocale: string;
  prefix: string;
  ogImageSuffix: string;
}

/** Single source of truth for locale routes, HTML/OG attributes and hreflang alternates. */
export const LOCALE_META: Record<Lang, LocaleMeta> = {
  en: { code: 'en', label: 'English', htmlLang: 'en', hreflangs: ['en'], ogLocale: 'en_US', prefix: '/', ogImageSuffix: '' },
  zh: { code: 'zh', label: '简体中文', htmlLang: 'zh-CN', hreflangs: ['zh-CN', 'zh-Hans'], ogLocale: 'zh_CN', prefix: '/zh/', ogImageSuffix: '-zh' },
  ja: { code: 'ja', label: '日本語', htmlLang: 'ja', hreflangs: ['ja'], ogLocale: 'ja_JP', prefix: '/ja/', ogImageSuffix: '' },
  ko: { code: 'ko', label: '한국어', htmlLang: 'ko', hreflangs: ['ko'], ogLocale: 'ko_KR', prefix: '/ko/', ogImageSuffix: '' },
  es: { code: 'es', label: 'Español', htmlLang: 'es', hreflangs: ['es'], ogLocale: 'es_ES', prefix: '/es/', ogImageSuffix: '' },
  fr: { code: 'fr', label: 'Français', htmlLang: 'fr', hreflangs: ['fr'], ogLocale: 'fr_FR', prefix: '/fr/', ogImageSuffix: '' },
  de: { code: 'de', label: 'Deutsch', htmlLang: 'de', hreflangs: ['de'], ogLocale: 'de_DE', prefix: '/de/', ogImageSuffix: '' },
  pt: { code: 'pt', label: 'Português', htmlLang: 'pt', hreflangs: ['pt'], ogLocale: 'pt_BR', prefix: '/pt/', ogImageSuffix: '' },
};

const PAGE_SUFFIX: Record<PageKind, string> = {
  converter: '',
  guide: 'react-native/',
  gallery: 'examples/',
};

const PAGE_IMAGE_BASE: Record<PageKind, string> = {
  converter: 'converter',
  guide: 'react-native',
  gallery: 'examples',
};

function localePath(lang: Lang, suffix = ''): string {
  return LOCALE_META[lang].prefix + suffix;
}

export function pagePath(kind: PageKind, lang: Lang): string {
  return localePath(lang, PAGE_SUFFIX[kind]);
}

export function pageImage(kind: PageKind, lang: Lang): string {
  return PAGE_IMAGE_BASE[kind] + LOCALE_META[lang].ogImageSuffix + '.png';
}

export function hreflangLinks(kind: PageKind, site: URL | string): Array<{ hreflang: string; href: string }> {
  const links: Array<{ hreflang: string; href: string }> = [];
  for (const lang of LANGS) {
    const href = new URL(pagePath(kind, lang), site).href;
    for (const hreflang of LOCALE_META[lang].hreflangs) {
      links.push({ hreflang, href });
    }
  }
  links.push({ hreflang: 'x-default', href: new URL(pagePath(kind, 'en'), site).href });
  return links;
}

export interface PageMeta {
  title: string;
  description: string;
  ogImageAlt: string;
}

export interface ChromeCopy {
  navLabel: string;
  converter: string;
  gallery: string;
  supportedSvg: string;
  languageLabel: string;
  fullDocsTitle: string;
  reportIssue: string;
  licenses: string;
  articleTags: readonly string[];
}

export interface ConverterPageCopy {
  toWord: string;
  introLead: string;
  noscript: string;
  whatConvertsTitle: string;
  whatConvertsBody: string;
  whatConvertsLink: string;
  useInProjectTitle: string;
  useInProjectBody: string;
  useInProjectLink: string;
  authorTitle: string;
  authorBody: string;
  authorLink: string;
}

export interface ConverterCopy {
  regionLabel: string;
  examplesLabel: string;
  quickNames: { rocket: string; spinner: string; checkmark: string; pulse: string };
  galleryLink: string;
  previewHeading: string;
  fpsLabel: string;
  retry: string;
  statusEmpty: string;
  statusError: string;
  statusReady: string;
  statusWorking: string;
  framesUnit: string;
  copyJson: string;
  copied: string;
  downloadJson: string;
  clipboardError: string;
  privacy: string;
  viewSkipped: string;
  locationFormat: string;
  moreOmitted: string;
  errors: {
    empty: string;
    failed: string;
    size: string;
    large: string;
    timeout: string;
    preview: string;
  };
  editor: {
    heading: string;
    importSvg: string;
    ariaLabel: string;
    placeholder: string;
    dropOverlay: string;
    dropHint: string;
    clear: string;
    invalidFile: string;
    readError: string;
  };
  player: {
    artLabel: string;
    toggleBg: string;
    pause: string;
    play: string;
    firstFrame: string;
    frameSlider: string;
  };
}

export interface GalleryCopy {
  breadcrumbLabel: string;
  backConverter: string;
  heading: string;
  lead: string;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  playbackLabel: string;
  filters: { all: string; loop: string; once: string };
  categoryLabel: string;
  categories: Record<GalleryCategoryFilter, string>;
  backdropDark: string;
  backdropLight: string;
  showingCount: string;
  emptyTitle: string;
  emptyReset: string;
  edit: string;
  editAria: string;
  framesUnit: string;
  downloadSvgAria: string;
  downloadJsonAria: string;
  promptSummary: string;
  copyPrompt: string;
  copied: string;
  copyError: string;
  previewFailure: string;
  play: string;
  pause: string;
  replay: string;
  note: string;
  catalogLink: string;
}

export interface GuideCopy {
  breadcrumbLabel: string;
  backLink: string;
  headingLines: readonly string[];
  lead: string;
  swatchAlt: string;
  specimenTitle: string;
  framesLabel: string;
  editExample: string;
  step1Title: string;
  step1Body: string;
  promptQuote: string;
  saveBefore: string;
  saveAfter: string;
  sourceSummary: string;
  step2Title: string;
  step2Body: string;
  noExpoBefore: string;
  noExpoLink: string;
  noExpoAfter: string;
  runScriptBody: string;
  compileNote: string;
  diagBefore: string;
  diagAfter: string;
  step3Title: string;
  step3Body: string;
  upgradeBody: string;
  nativeResultsLink: string;
  step4Title: string;
  step4Body: string;
  subsetNote: string;
  moreExamples: string;
  exampleFiles: string;
  supportMatrix: string;
  agentSkill: string;
}

export interface SchemaCopy {
  siteDescription: string;
  converterBreadcrumb: string;
  guideBreadcrumb: string;
  galleryBreadcrumb: string;
  rnExampleName: string;
  catalogName: string;
  catalogDescription: string;
  alternateName: string;
  subCategory: string;
  keywords: string;
  featureList: readonly string[];
  supportMatrix: string;
  howToSteps: readonly (readonly [string, string, string])[];
}

export interface SiteCopy {
  pages: Record<PageKind, PageMeta>;
  chrome: ChromeCopy;
  converterPage: ConverterPageCopy;
  converter: ConverterCopy;
  gallery: GalleryCopy;
  guide: GuideCopy;
  schema: SchemaCopy;
}

export interface ComparisonRow {
  topic: string;
  svg2lottie: string;
  rawJson: string;
  afterEffects: string;
}

export interface WorkflowStep {
  title: string;
  body: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface LandingCopy {
  comparisonHeading: string;
  comparisonLead: string;
  columns: readonly [string, string, string, string];
  rows: readonly ComparisonRow[];
  workflowHeading: string;
  workflowLead: string;
  steps: readonly WorkflowStep[];
  skillLabel: string;
  readSkill: string;
  supportMatrix: string;
  faqHeading: string;
  faq: readonly FaqItem[];
}
