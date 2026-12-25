import appPkgRaw from '../package.json?raw';
import { examples } from './gallery/catalog';
import {
  getCopy,
  LOCALE_META,
  pagePath,
  type Lang,
  type Localized,
  type PageKind,
} from './i18n';
import { buildFaqEntities } from './landing-content';
import { features, npm, repo } from './site';

export interface SchemaInput {
  kind: PageKind;
  lang: Lang;
  url: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt?: string;
  galleryItems?: ReadonlyArray<{
    id: string;
    name: Localized;
    summary: Localized;
    frames: number;
    fps: number;
    width: number;
    height: number;
    loop: boolean;
  }>;
}

const ORIGIN = 'https://svg2lottie.pages.dev';
const WEBSITE_ID = ORIGIN + '/#website';
const APP_ID = ORIGIN + '/#app';
const LOGO_URL = ORIGIN + '/icon-512.png';
const LICENSE_URL = repo + '/blob/main/LICENSE';
const APP_VERSION: string = (
  JSON.parse(appPkgRaw) as { dependencies: { svg2lottie: string } }
).dependencies.svg2lottie;

const author = { '@type': 'Person', '@id': 'https://github.com/XueHua-s#person', name: 'XueHua-s', url: 'https://github.com/XueHua-s' };
const publisher = {
  '@type': 'Organization', '@id': ORIGIN + '/#publisher', name: 'svg2lottie', url: ORIGIN + '/',
  logo: { '@type': 'ImageObject', url: LOGO_URL, width: 512, height: 512 }, sameAs: [repo, npm],
};
const appRef = { '@type': 'WebApplication', '@id': APP_ID, name: 'svg2lottie', url: ORIGIN + '/', sameAs: [repo, npm] };
const sourceCode = {
  '@type': 'SoftwareSourceCode', '@id': ORIGIN + '/#source', name: 'svg2lottie', codeRepository: repo,
  programmingLanguage: ['Rust', 'TypeScript', 'WebAssembly'],
  runtimePlatform: ['Browser WebAssembly', 'Node.js 22+', 'Vite'],
  version: APP_VERSION, license: LICENSE_URL, author,
};

function webSite(lang: Lang) {
  const { schema } = getCopy(lang);
  return {
    '@type': 'WebSite', '@id': WEBSITE_ID, name: 'svg2lottie', url: ORIGIN + '/',
    description: schema.siteDescription,
    inLanguage: LOCALE_META[lang].htmlLang, publisher,
  };
}

function imageObject(url: string, caption: string) {
  return { '@type': 'ImageObject', url, width: 1200, height: 630, caption };
}

function breadcrumb(lang: Lang, currentName: string, currentUrl: string) {
  const homeUrl = ORIGIN + pagePath('converter', lang);
  const { schema } = getCopy(lang);
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: schema.converterBreadcrumb, item: homeUrl },
      { '@type': 'ListItem', position: 2, name: currentName, item: currentUrl },
    ],
  };
}

function guideHowTo(lang: Lang, url: string, title: string, description: string) {
  const { schema } = getCopy(lang);
  return {
    '@type': 'HowTo', '@id': url + '#howto', name: title, description, inLanguage: LOCALE_META[lang].htmlLang,
    tool: ['svg2lottie', 'Node.js 22+', 'lottie-react-native'].map(name => ({ '@type': 'HowToTool', name })),
    step: schema.howToSteps.map(([name, text, hash], index) => ({
      '@type': 'HowToStep', position: index + 1, name, text, url: url + hash,
    })),
  };
}

export function buildPageSchemas(input: SchemaInput): Record<string, unknown>[] {
  const { kind, lang, url, title, description, imageUrl, imageAlt } = input;
  const { chrome, schema } = getCopy(lang);
  const inLanguage = LOCALE_META[lang].htmlLang;
  const site = webSite(lang);
  const pageImage = imageObject(imageUrl, imageAlt ?? title);

  if (kind === 'guide') {
    return [{
      '@context': 'https://schema.org', '@type': 'TechArticle', '@id': url + '#article',
      url, name: title, headline: title, description, inLanguage, isAccessibleForFree: true,
      image: pageImage, dependencies: 'Node.js 22+, svg2lottie, lottie-react-native',
      author, publisher, isPartOf: site,
      mainEntityOfPage: {
        '@type': 'WebPage', '@id': url, url, isPartOf: { '@id': WEBSITE_ID },
        breadcrumb: breadcrumb(lang, schema.guideBreadcrumb, url),
      },
      about: [appRef, ...chrome.articleTags.map(name => ({ '@type': 'Thing', name }))],
      hasPart: [
        {
          '@type': 'SoftwareSourceCode',
          name: schema.rnExampleName,
          programmingLanguage: 'TypeScript', codeRepository: repo,
          url: repo + '/tree/main/examples/react-native', license: LICENSE_URL,
        },
        guideHowTo(lang, url, title, description),
      ],
    }];
  }

  if (kind === 'gallery') {
    const items = input.galleryItems ?? examples.map(({ id, name, summary, loop }) => ({
      id, name, summary, frames: 60, fps: 60, width: 64, height: 64, loop,
    }));
    return [{
      '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': url + '#collection',
      url, name: title, description, inLanguage, isAccessibleForFree: true,
      image: pageImage, isPartOf: site, publisher,
      breadcrumb: breadcrumb(lang, schema.galleryBreadcrumb, url),
      about: appRef,
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: items.length,
        itemListElement: items.map((item, i) => ({
          '@type': 'ListItem', position: i + 1, name: item.name[lang], url: url + '#' + item.id,
          item: {
            '@type': 'CreativeWork', '@id': ORIGIN + '/examples/#' + item.id,
            name: item.name[lang], description: item.summary[lang], url: url + '#' + item.id, license: LICENSE_URL,
            encoding: [
              { '@type': 'MediaObject', encodingFormat: 'image/svg+xml', contentUrl: ORIGIN + '/examples/' + item.id + '.svg' },
              { '@type': 'MediaObject', encodingFormat: 'application/json', contentUrl: ORIGIN + '/examples/' + item.id + '.json' },
            ],
          },
        })),
      },
      hasPart: {
        '@type': 'Dataset', '@id': ORIGIN + '/examples/catalog.json#dataset',
        name: schema.catalogName,
        description: schema.catalogDescription,
        license: LICENSE_URL,
        distribution: { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: ORIGIN + '/examples/catalog.json' },
      },
    }];
  }

  return [
    {
      '@context': 'https://schema.org', '@type': 'WebApplication', '@id': APP_ID,
      url, name: 'svg2lottie', alternateName: schema.alternateName,
      description, inLanguage, isAccessibleForFree: true,
      applicationCategory: 'DeveloperApplication',
      applicationSubCategory: schema.subCategory,
      operatingSystem: 'Any', browserRequirements: 'Requires JavaScript and WebAssembly',
      softwareVersion: APP_VERSION, codeRepository: repo, installUrl: npm, downloadUrl: npm,
      keywords: schema.keywords,
      featureList: [...schema.featureList],
      softwareHelp: [
        { '@type': 'CreativeWork', name: 'llms.txt', url: ORIGIN + '/llms.txt' },
        { '@type': 'CreativeWork', name: 'llms-full.txt', url: ORIGIN + '/llms-full.txt' },
        { '@type': 'CreativeWork', name: schema.supportMatrix, url: features },
      ],
      logo: LOGO_URL, image: pageImage, screenshot: pageImage,
      sameAs: [repo, npm], license: LICENSE_URL,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author, publisher, isPartOf: site, isBasedOn: sourceCode,
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage', '@id': url + '#faq',
      inLanguage, url, isPartOf: { '@id': WEBSITE_ID }, about: { '@id': APP_ID },
      mainEntity: buildFaqEntities(lang),
    },
  ];
}
