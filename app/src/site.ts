export const repo = 'https://github.com/XueHua-s/svg2lottie';
export const features = repo + '/blob/main/docs/supported-matrix.md';
export const npm = 'https://www.npmjs.com/package/svg2lottie';
export const skill = repo + '/blob/main/skills/svg-to-lottie/SKILL.md';

// One set of localized URLs for static paths, alternates and the sitemap.
export const pages = [
  {
    kind: 'converter',
    en: {
      path: '/',
      title: 'SVG to Lottie converter for CSS animations · svg2lottie',
      description: 'Convert animated SVG and CSS keyframes to Lottie JSON. Preview, scrub and download locally in your browser, or use the Node.js package to build app assets.',
    },
    zh: {
      path: '/zh/',
      title: 'SVG 转 Lottie 在线转换器 · 支持 CSS 动画 · svg2lottie',
      description: '将 SVG 和 CSS 关键帧动画转换为 Lottie JSON。直接在浏览器中预览、调整帧率并下载，无需上传文件。也可用 Node.js 批量构建应用动画资源。',
    },
  },
  {
    kind: 'guide',
    en: {
      path: '/react-native/',
      title: 'SVG to Lottie for React Native and Expo · svg2lottie',
      description: 'Write SVG and CSS keyframes with a coding agent. Compile a pulse animation to Lottie JSON in Node.js and play it in React Native with lottie-react-native.',
    },
    zh: {
      path: '/zh/react-native/',
      title: 'React Native 与 Expo 动画教程 · SVG 和 CSS 转 Lottie',
      description: '和 AI 编程助手一起用 SVG 和 CSS 关键帧设计脉冲动画，在 Node.js 构建阶段生成 Lottie JSON，再用 lottie-react-native 在应用中播放。',
    },
  },
  {
    kind: 'gallery',
    en: {
      path: '/examples/',
      title: 'SVG to Lottie animation examples and AI prompts · svg2lottie',
      description: 'Preview Lottie animations for apps. Download editable SVG with CSS keyframes and matching JSON for loading, payment success, notifications, chat and audio.',
    },
    zh: {
      path: '/zh/examples/',
      title: 'SVG 转 Lottie 动画示例与 AI 提示词 · svg2lottie',
      description: '预览并下载应用动画，覆盖加载、支付成功、点赞、输入状态、网络恢复、通知与音频波形。每款都提供 SVG 和 CSS 源码、Lottie JSON 与 AI 修改提示词。',
    },
  },
] as const;
