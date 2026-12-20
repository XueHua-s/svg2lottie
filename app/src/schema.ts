import appPkgRaw from '../package.json?raw';
import { examples } from './gallery/catalog';
import { landingContent } from './landing-content';
import { features, npm, repo } from './site';

export interface SchemaInput {
  kind: 'converter' | 'guide' | 'gallery';
  lang: 'en' | 'zh';
  url: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt?: string;
  galleryItems?: ReadonlyArray<{
    id: string;
    name: { en: string; zh: string };
    summary: { en: string; zh: string };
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

function webSite(lang: 'en' | 'zh') {
  const zh = lang === 'zh';
  return {
    '@type': 'WebSite', '@id': WEBSITE_ID, name: 'svg2lottie', url: ORIGIN + '/',
    description: zh
      ? '开源 Rust + WebAssembly 编译器与在线工具，将 SVG 与 CSS @keyframes 动画确定性编译为 Lottie v5 JSON。'
      : 'Open-source Rust and WebAssembly compiler and online tool for converting animated SVG and CSS @keyframes into deterministic Lottie v5 JSON.',
    inLanguage: zh ? 'zh-CN' : 'en', publisher,
  };
}

function imageObject(url: string, caption: string) {
  return { '@type': 'ImageObject', url, width: 1200, height: 630, caption };
}

function breadcrumb(lang: 'en' | 'zh', currentName: string, currentUrl: string) {
  const homeUrl = ORIGIN + (lang === 'zh' ? '/zh/' : '/');
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: lang === 'zh' ? 'svg2lottie 转换器' : 'svg2lottie Converter', item: homeUrl },
      { '@type': 'ListItem', position: 2, name: currentName, item: currentUrl },
    ],
  };
}

function guideHowTo(lang: 'en' | 'zh', url: string, title: string, description: string) {
  const zh = lang === 'zh';
  const steps = zh
    ? [
      ['1. 用 AI 生成可编辑的 SVG', '编写包含 64 × 64 紫色圆点与内嵌 CSS @keyframes 缩放及透明度动画的 assets/pulse.svg。', '#prompt'],
      ['2. 在打包前生成 Lottie JSON', '在 Node.js 22+ 环境中安装开发依赖 svg2lottie 与 lottie-react-native，运行 build-pulse.mts 编译静态 JSON。', '#compile'],
      ['3. 用 lottie-react-native 播放', '在 React Native 或 Expo 组件中静态导入 assets/pulse.json 并交给 LottieView 播放，移动端不打包 WASM。', '#play'],
      ['4. 验证一次完整循环', '核对 60 FPS 下 78 帧（或改为 900ms 后 108 帧）循环衔接，并在目标设备上验证播放效果。', '#verify'],
    ]
    : [
      ['1. Prompt an AI agent for editable SVG', 'Create assets/pulse.svg with a 64 × 64 pulsing dot and embedded CSS @keyframes for scale and opacity.', '#prompt'],
      ['2. Compile the animation before bundling', 'Install svg2lottie as a Node.js 22+ devDependency alongside lottie-react-native and run build-pulse.mts.', '#compile'],
      ['3. Play the JSON with lottie-react-native', 'Import the static assets/pulse.json in a React Native or Expo component without shipping WebAssembly on mobile.', '#play'],
      ['4. Check one complete loop', 'Verify the 78-frame cycle at 60 fps (or 108 frames after editing 650ms to 900ms) on target devices.', '#verify'],
    ];
  return {
    '@type': 'HowTo', '@id': url + '#howto', name: title, description, inLanguage: zh ? 'zh-CN' : 'en',
    tool: ['svg2lottie', 'Node.js 22+', 'lottie-react-native'].map(name => ({ '@type': 'HowToTool', name })),
    step: steps.map(([name, text, hash], index) => ({ '@type': 'HowToStep', position: index + 1, name, text, url: url + hash })),
  };
}

export function buildPageSchemas(input: SchemaInput): Record<string, unknown>[] {
  const { kind, lang, url, title, description, imageUrl, imageAlt } = input;
  const zh = lang === 'zh';
  const inLanguage = zh ? 'zh-CN' : 'en';
  const site = webSite(lang);
  const pageImage = imageObject(imageUrl, imageAlt ?? title);

  if (kind === 'guide') {
    const topics = zh
      ? ['SVG 动画', 'CSS 关键帧', 'Lottie JSON', 'React Native', 'Expo']
      : ['SVG animation', 'CSS keyframes', 'Lottie JSON', 'React Native', 'Expo'];
    return [{
      '@context': 'https://schema.org', '@type': 'TechArticle', '@id': url + '#article',
      url, name: title, headline: title, description, inLanguage, isAccessibleForFree: true,
      image: pageImage, dependencies: 'Node.js 22+, svg2lottie, lottie-react-native',
      author, publisher, isPartOf: site,
      mainEntityOfPage: {
        '@type': 'WebPage', '@id': url, url, isPartOf: { '@id': WEBSITE_ID },
        breadcrumb: breadcrumb(lang, zh ? 'React Native 与 Expo 教程' : 'React Native & Expo Guide', url),
      },
      about: [appRef, ...topics.map(name => ({ '@type': 'Thing', name }))],
      hasPart: [
        {
          '@type': 'SoftwareSourceCode',
          name: zh ? 'React Native 脉冲动画构建与播放示例' : 'React Native pulse animation example',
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
      breadcrumb: breadcrumb(lang, zh ? 'SVG 与 Lottie 动画库' : 'Animation Examples', url),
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
        name: zh ? 'svg2lottie 动画示例 JSON 目录' : 'svg2lottie animation examples catalog',
        description: zh
          ? '包含全部可编辑 SVG、60 FPS Lottie JSON、尺寸、帧数、循环模式与中英 AI 提示词的机器可读目录。'
          : 'Machine-readable catalog of editable SVG sources, 60 fps Lottie JSON assets, dimensions, frame counts, playback modes, and bilingual AI prompts.',
        license: LICENSE_URL,
        distribution: { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: ORIGIN + '/examples/catalog.json' },
      },
    }];
  }

  const featureList = zh
    ? [
      '将支持子集内的 SVG 形状与 CSS @keyframes 编译为确定性 Lottie v5 JSON',
      '通过 Rust + WebAssembly 在浏览器 Web Worker 与 Node.js 22+ 本地执行，零文件上传',
      '通过 compileWithDiagnostics 报告被跳过场景元素的 1 起始行列位置',
      '为 lottie-web、lottie-react-native、Expo、lottie-android 与 lottie-ios 构建静态 JSON',
      '提供 Node.js 22+ 与 Vite ESM API，以及零依赖命令行工具 npx svg2lottie',
    ]
    : [
      'Compile SVG shapes and CSS @keyframes into deterministic Lottie v5 JSON',
      'Local Rust + WebAssembly execution in browser Web Worker and Node.js 22+ with zero uploads',
      'Skipped-element diagnostics with 1-based line and column locations via compileWithDiagnostics',
      'Build-time JSON generation for lottie-web, lottie-react-native, Expo, lottie-android, and lottie-ios',
      'Zero-dependency Node.js 22+ CLI (npx svg2lottie) alongside the Node.js and Vite ESM API',
    ];

  return [
    {
      '@context': 'https://schema.org', '@type': 'WebApplication', '@id': APP_ID,
      url, name: 'svg2lottie', alternateName: zh ? 'SVG 转 Lottie 在线转换器' : 'SVG to Lottie Converter',
      description, inLanguage, isAccessibleForFree: true,
      applicationCategory: 'DeveloperApplication',
      applicationSubCategory: zh ? 'SVG 转 Lottie 编译器' : 'SVG to Lottie Compiler',
      operatingSystem: 'Any', browserRequirements: 'Requires JavaScript and WebAssembly',
      softwareVersion: APP_VERSION, codeRepository: repo, installUrl: npm, downloadUrl: npm,
      keywords: zh
        ? 'SVG 转 Lottie, CSS 关键帧转 Lottie, Rust WebAssembly, AI 编程助手动画, React Native Lottie, Expo Lottie'
        : 'SVG to Lottie, CSS keyframes to Lottie, Rust WebAssembly, AI coding agent animation, React Native Lottie, Expo Lottie',
      featureList,
      softwareHelp: [
        { '@type': 'CreativeWork', name: 'llms.txt', url: ORIGIN + '/llms.txt' },
        { '@type': 'CreativeWork', name: 'llms-full.txt', url: ORIGIN + '/llms-full.txt' },
        { '@type': 'CreativeWork', name: zh ? '支持矩阵' : 'SVG and CSS support matrix', url: features },
      ],
      logo: LOGO_URL, image: pageImage, screenshot: pageImage,
      sameAs: [repo, npm], license: LICENSE_URL,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author, publisher, isPartOf: site, isBasedOn: sourceCode,
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage', '@id': url + '#faq',
      inLanguage, url, isPartOf: { '@id': WEBSITE_ID }, about: { '@id': APP_ID },
      mainEntity: landingContent[lang].faq.map(({ q, a }) => ({
        '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    },
  ];
}
