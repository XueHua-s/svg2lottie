export const SITE = 'https://svg2lottie.pages.dev';
export const REPO = 'https://github.com/XueHua-s/svg2lottie';
export const NPM = 'https://www.npmjs.com/package/svg2lottie';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const repo = REPO;
export const features = REPO + '/blob/main/docs/supported-matrix.md';
export const npm = NPM;
export const skill = REPO + '/blob/main/skills/svg-to-lottie/SKILL.md';

// One set of localized URLs for static paths, alternates and the sitemap.
export const pages = [
  {
    kind: 'converter',
    en: {
      path: '/',
      image: 'converter.png',
      title: 'SVG to Lottie converter for CSS keyframes & AI agents · svg2lottie',
      description: 'Compile animated SVG and CSS @keyframes to deterministic Lottie v5 JSON locally with Rust + WebAssembly. Built for AI coding agents, web, React Native and Expo.',
      ogImageAlt: 'svg2lottie browser workspace converting animated SVG with CSS keyframes into a live Lottie v5 JSON preview',
    },
    zh: {
      path: '/zh/',
      image: 'converter-zh.png',
      title: 'SVG 转 Lottie 在线转换器 · 支持 CSS 关键帧与 AI 工作流 · svg2lottie',
      description: '使用 Rust + WebAssembly 在本地将 SVG 与 CSS @keyframes 动画确定性编译为 Lottie v5 JSON。适合 AI 编程助手、网页、React Native 与 Expo 项目。',
      ogImageAlt: 'svg2lottie 浏览器在线转换界面，左侧编辑 SVG 与 CSS 关键帧源码，右侧实时预览 Lottie v5 JSON 动画',
    },
  },
  {
    kind: 'guide',
    en: {
      path: '/react-native/',
      image: 'react-native.png',
      title: 'SVG to Lottie for React Native and Expo · svg2lottie',
      description: 'Write SVG and CSS keyframes with a coding agent. Compile a pulse animation to Lottie JSON in Node.js and play it in React Native with lottie-react-native.',
      ogImageAlt: 'svg2lottie workflow guide showing SVG and CSS keyframes compiled to Lottie JSON for React Native and Expo',
    },
    zh: {
      path: '/zh/react-native/',
      image: 'react-native-zh.png',
      title: 'React Native 与 Expo SVG 转 Lottie 教程 · svg2lottie',
      description: '和 AI 编程助手一起用 SVG 和 CSS 关键帧设计脉冲动画，在 Node.js 构建阶段生成 Lottie JSON，再用 lottie-react-native 在应用中播放。',
      ogImageAlt: 'svg2lottie React Native 与 Expo 动画教程，通过 Node.js 将 SVG 与 CSS 关键帧编译为 Lottie JSON',
    },
  },
  {
    kind: 'gallery',
    en: {
      path: '/examples/',
      image: 'examples.png',
      title: 'SVG to Lottie animation examples and AI prompts · svg2lottie',
      description: 'Preview Lottie animations for apps. Download editable SVG with CSS keyframes and matching Lottie JSON for loading, payment success, notifications, chat and audio.',
      ogImageAlt: 'svg2lottie animation gallery with editable SVG CSS sources, matching Lottie JSON previews, and AI prompts',
    },
    zh: {
      path: '/zh/examples/',
      image: 'examples-zh.png',
      title: 'SVG 转 Lottie 动画示例与 AI 提示词 · svg2lottie',
      description: '预览并下载应用动画，覆盖加载、支付成功、点赞、输入状态、网络恢复、通知与音频波形。每款都提供 SVG 和 CSS 源码、Lottie JSON 与 AI 修改提示词。',
      ogImageAlt: 'svg2lottie 动画示例库，展示可编辑 SVG 与 CSS 源码、Lottie JSON 预览及 AI 修改提示词',
    },
  },
] as const;

export type PageEntry = (typeof pages)[number];
export type PageKind = PageEntry['kind'];
export type Lang = 'en' | 'zh';

export function getPage(kind: PageKind): PageEntry {
  const entry = pages.find(page => page.kind === kind);
  if (!entry) throw new Error('Unknown page kind: ' + kind);
  return entry;
}
