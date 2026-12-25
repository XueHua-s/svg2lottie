import { deLanding } from './landing/de';
import { enLanding } from './landing/en';
import { esLanding } from './landing/es';
import { frLanding } from './landing/fr';
import { jaLanding } from './landing/ja';
import { koLanding } from './landing/ko';
import { ptLanding } from './landing/pt';
import { zhLanding } from './landing/zh';
import { de } from './ui/de';
import { en } from './ui/en';
import { es } from './ui/es';
import { fr } from './ui/fr';
import { ja } from './ui/ja';
import { ko } from './ui/ko';
import { pt } from './ui/pt';
import { zh } from './ui/zh';
import type { Lang, LandingCopy, SiteCopy } from './types';

export {
  EXAMPLE_CATEGORIES,
  hreflangLinks,
  LANGS,
  LOCALE_META,
  NON_EN_LANGS,
  pageImage,
  pagePath,
} from './types';

export type {
  ChromeCopy,
  ComparisonRow,
  ConverterCopy,
  ConverterPageCopy,
  ExampleCategory,
  FaqItem,
  GalleryCategoryFilter,
  GalleryCopy,
  GuideCopy,
  Lang,
  LandingCopy,
  LocaleMeta,
  Localized,
  NonEnLang,
  PageKind,
  PageMeta,
  SchemaCopy,
  SiteCopy,
  WorkflowStep,
} from './types';

const siteCopy: Record<Lang, SiteCopy> = { en, zh, ja, ko, es, fr, de, pt };
const landingCopy: Record<Lang, LandingCopy> = {
  en: enLanding,
  zh: zhLanding,
  ja: jaLanding,
  ko: koLanding,
  es: esLanding,
  fr: frLanding,
  de: deLanding,
  pt: ptLanding,
};

export function getCopy(lang: Lang): SiteCopy {
  return siteCopy[lang];
}

export function getLandingCopy(lang: Lang): LandingCopy {
  return landingCopy[lang];
}
