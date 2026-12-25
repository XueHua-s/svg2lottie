import type { Lang } from '../i18n';
import type { ExampleId } from './sources';
import { icons_de } from './catalog/locales/de/icons';
import { interactions_de } from './catalog/locales/de/interactions';
import { loaders_de } from './catalog/locales/de/loaders';
import { status_de } from './catalog/locales/de/status';
import { icons_en } from './catalog/locales/en/icons';
import { interactions_en } from './catalog/locales/en/interactions';
import { loaders_en } from './catalog/locales/en/loaders';
import { status_en } from './catalog/locales/en/status';
import { icons_es } from './catalog/locales/es/icons';
import { interactions_es } from './catalog/locales/es/interactions';
import { loaders_es } from './catalog/locales/es/loaders';
import { status_es } from './catalog/locales/es/status';
import { icons_fr } from './catalog/locales/fr/icons';
import { interactions_fr } from './catalog/locales/fr/interactions';
import { loaders_fr } from './catalog/locales/fr/loaders';
import { status_fr } from './catalog/locales/fr/status';
import { icons_ja } from './catalog/locales/ja/icons';
import { interactions_ja } from './catalog/locales/ja/interactions';
import { loaders_ja } from './catalog/locales/ja/loaders';
import { status_ja } from './catalog/locales/ja/status';
import { icons_ko } from './catalog/locales/ko/icons';
import { interactions_ko } from './catalog/locales/ko/interactions';
import { loaders_ko } from './catalog/locales/ko/loaders';
import { status_ko } from './catalog/locales/ko/status';
import { icons_pt } from './catalog/locales/pt/icons';
import { interactions_pt } from './catalog/locales/pt/interactions';
import { loaders_pt } from './catalog/locales/pt/loaders';
import { status_pt } from './catalog/locales/pt/status';
import { icons_zh } from './catalog/locales/zh/icons';
import { interactions_zh } from './catalog/locales/zh/interactions';
import { loaders_zh } from './catalog/locales/zh/loaders';
import { status_zh } from './catalog/locales/zh/status';
import {
  CATEGORIES,
  SPEC_BY_CATEGORY,
  type EntryCopy,
  type ExampleCategory,
  type SpecExampleId,
} from './catalog/specs';

export type { ExampleCategory };

export interface Example {
  id: ExampleId;
  loop: boolean;
  category: ExampleCategory;
  name: Record<Lang, string>;
  summary: Record<Lang, string>;
  features: readonly string[];
  prompt: Record<Lang, string>;
}

interface RawEntry {
  id: SpecExampleId;
  loop: boolean;
  category: ExampleCategory;
  features: readonly string[];
}

const FLAGSHIP_ORDER: readonly SpecExampleId[] = [
  'equalizer', 'payment', 'like', 'typing', 'rocket',
  'bell', 'reconnect', 'spinner', 'checkmark', 'pulse',
];

const copyByLocale: Record<Lang, Record<ExampleId, EntryCopy>> = {
  en: { ...loaders_en, ...icons_en, ...interactions_en, ...status_en },
  zh: { ...loaders_zh, ...icons_zh, ...interactions_zh, ...status_zh },
  ja: { ...loaders_ja, ...icons_ja, ...interactions_ja, ...status_ja },
  ko: { ...loaders_ko, ...icons_ko, ...interactions_ko, ...status_ko },
  es: { ...loaders_es, ...icons_es, ...interactions_es, ...status_es },
  fr: { ...loaders_fr, ...icons_fr, ...interactions_fr, ...status_fr },
  de: { ...loaders_de, ...icons_de, ...interactions_de, ...status_de },
  pt: { ...loaders_pt, ...icons_pt, ...interactions_pt, ...status_pt },
};

function pick(id: ExampleId, field: keyof EntryCopy): Record<Lang, string> {
  return {
    en: copyByLocale.en[id][field],
    zh: copyByLocale.zh[id][field],
    ja: copyByLocale.ja[id][field],
    ko: copyByLocale.ko[id][field],
    es: copyByLocale.es[id][field],
    fr: copyByLocale.fr[id][field],
    de: copyByLocale.de[id][field],
    pt: copyByLocale.pt[id][field],
  };
}

const byId = new Map<SpecExampleId, RawEntry>();
const remaining: Record<ExampleCategory, RawEntry[]> = {
  loaders: [], icons: [], interactions: [], status: [],
};
const flagshipSet = new Set<SpecExampleId>(FLAGSHIP_ORDER);

for (const category of CATEGORIES) {
  for (const spec of SPEC_BY_CATEGORY[category]) {
    const entry: RawEntry = { ...spec, category };
    byId.set(entry.id, entry);
    if (!flagshipSet.has(entry.id)) remaining[category].push(entry);
  }
}

const ordered: RawEntry[] = [];
for (const id of FLAGSHIP_ORDER) {
  const entry = byId.get(id);
  if (entry) ordered.push(entry);
}
const maxRemaining = Math.max(...CATEGORIES.map(c => remaining[c].length));
for (let i = 0; i < maxRemaining; i += 1) {
  for (const category of CATEGORIES) {
    const entry = remaining[category][i];
    if (entry) ordered.push(entry);
  }
}

export const examples: readonly Example[] = ordered.map(({ id, loop, category, features }) => ({
  id,
  loop,
  category,
  features,
  name: pick(id, 'name'),
  summary: pick(id, 'summary'),
  prompt: pick(id, 'prompt'),
}));
