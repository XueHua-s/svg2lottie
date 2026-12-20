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
  faqHeading: string;
  faq: readonly FaqItem[];
}

export const landingContent: Record<'en' | 'zh', LandingCopy> = {
  en: {
    comparisonHeading: 'Why SVG + CSS keyframes instead of hand-editing Lottie JSON?',
    comparisonLead: 'Keep vector animations in readable SVG files that developers and AI coding agents can edit cleanly, then compile deterministic Lottie v5 JSON locally with Rust and WebAssembly.',
    columns: ['Criterion', 'svg2lottie (SVG + CSS)', 'Raw Lottie JSON', 'After Effects + Bodymovin'],
    rows: [
      {
        topic: 'AI coding agent edits',
        svg2lottie: 'Reliable: agents edit clean SVG shapes and CSS @keyframes, then recompile deterministically.',
        rawJson: 'Fragile: nested numeric keyframe arrays and Bezier tangents are easy to hallucinate or corrupt.',
        afterEffects: 'Binary .aep project files cannot be edited directly by text-based coding agents.',
      },
      {
        topic: 'Git diffs & reviews',
        svg2lottie: 'Tiny, readable diffs (for example changing 650ms to 900ms in CSS).',
        rawJson: 'Large numeric JSON diffs that are difficult to review or adjust by hand.',
        afterEffects: 'Opaque project files plus regenerated JSON exports.',
      },
      {
        topic: 'Build & privacy',
        svg2lottie: 'Local Rust + WebAssembly in Node.js 22+ or browser Web Worker. No server upload.',
        rawJson: 'No compiler, but every timing edit requires manual frame and easing math.',
        afterEffects: 'Requires desktop Creative Cloud licensing and a manual plugin export step.',
      },
      {
        topic: 'Target players',
        svg2lottie: 'Standard Lottie v5 JSON for lottie-web, lottie-react-native, Expo, lottie-android, and lottie-ios (no WASM in app bundles).',
        rawJson: 'Standard Lottie JSON when manually authored to match each player.',
        afterEffects: 'Broad Lottie feature set including advanced motion outside CSS animations.',
      },
      {
        topic: 'Best fit',
        svg2lottie: 'Spinners, checkmarks, status pulses, icons, and UI micro-interactions in the documented subset.',
        rawJson: 'One-off fixes when original source files are unavailable.',
        afterEffects: 'Complex character rigs, path morphs, masks, gradients, and video-grade scenes.',
      },
    ],
    workflowHeading: 'Built for AI coding agent animation workflows',
    workflowLead: 'Pair Claude, Codex, Cursor, or any coding agent with editable SVG + CSS sources instead of asking models to write raw Lottie JSON from scratch.',
    steps: [
      {
        title: '1. Edit SVG & CSS @keyframes',
        body: 'Keep shapes, colors, durations, delays, and cubic-bezier curves in an ordinary .svg file with an embedded <style> block.',
      },
      {
        title: '2. Compile deterministically',
        body: 'Run svg2lottie locally in this browser converter, via npx svg2lottie in the terminal (0.3.0+), or through the Node.js 22+ and Vite ESM API.',
      },
      {
        title: '3. Ship static Lottie JSON',
        body: 'Pass the generated JSON straight to lottie-web, lottie-react-native, lottie-android, or lottie-ios. Mobile builds bundle plain JSON with zero WebAssembly at runtime.',
      },
    ],
    skillLabel: 'Optional agent skill',
    faqHeading: 'Frequently asked questions',
    faq: [
      {
        q: 'How does svg2lottie convert CSS @keyframes to Lottie JSON?',
        a: 'svg2lottie compiles a documented subset of SVG geometry and embedded CSS @keyframes in Rust (compiled to WebAssembly). It resolves styles and transforms into a scene timeline, projects transform, opacity, and stroke-dashoffset tracks at your chosen FPS, and emits compact Lottie v5 JSON locally.',
      },
      {
        q: 'Why should AI coding agents edit SVG + CSS instead of raw Lottie JSON?',
        a: 'Raw Lottie JSON encodes paths, keyframes, and easing handles as dense nested numeric objects where LLMs often hallucinate invalid timing, tangents, or shape field order. Authoring readable SVG and CSS @keyframes keeps changes small and reviewable while svg2lottie produces exact Lottie keyframes.',
      },
      {
        q: 'How do I use svg2lottie with React Native and Expo?',
        a: 'Install svg2lottie as a Node.js 22+ devDependency, compile your SVG files to Lottie JSON before Metro bundles the app, and load the static JSON with lottie-react-native. WebAssembly never runs inside the mobile app. When upgrading from 0.1.x, recompile with 0.2.0 or newer and preserve field order for Android playback.',
      },
      {
        q: 'Is there a command-line interface (CLI)?',
        a: 'Yes. svg2lottie (0.3.0 and newer) ships a zero-dependency Node.js 22+ CLI alongside the Node.js and Vite ESM API. Run npx svg2lottie <input.svg|-> [-o output.json] [--fps 60] [--diagnostics] [--strict] to compile files or stdin to Lottie JSON, with skipped-element warnings printed to stderr.',
      },
      {
        q: 'What SVG and CSS features are supported or skipped?',
        a: 'Paths, basic shapes (rect, circle, ellipse, line, polyline, polygon), solid fills and strokes, transforms, opacity, and stroke-dashoffset keyframes are supported. Text, <use> references, gradients, filters, masks, SMIL, and path morphing are not converted. Use compileWithDiagnostics(svg, fps) to list up to 32 skipped scene elements with 1-based line and column numbers.',
      },
      {
        q: 'Why does a CSS infinite animation produce a finite frame count?',
        a: 'Lottie JSON compositions require finite start and end frames (ip and op), so svg2lottie projects infinite CSS animations onto one bounded preview cycle (capped at 120,000 frames and 20,000 projected keys per track). Enable loop in lottie-web, lottie-react-native, lottie-android, or lottie-ios to repeat playback.',
      },
      {
        q: 'Does svg2lottie export .lottie (DotLottie) archives?',
        a: 'No. svg2lottie emits compact Lottie v5 JSON strings only. There is no .lottie/DotLottie archive packager or browser DOM renderer in this repository; wrap the emitted JSON separately if a workflow requires DotLottie packaging.',
      },
      {
        q: 'Are my SVG files uploaded to a server?',
        a: 'No. The online converter runs the Rust + WebAssembly compiler locally inside a browser Web Worker under a strict same-origin Content Security Policy (1 MiB input, 8 MiB preview, 15 s timeout). Your SVG source and generated Lottie JSON stay on your device.',
      },
    ],
  },
  zh: {
    comparisonHeading: '为什么用 SVG + CSS 关键帧编译，而不是手写 Lottie JSON？',
    comparisonLead: '把矢量动画保存在开发者和 AI 编程助手都能轻松阅读的 SVG 文件中，再通过 Rust + WebAssembly 在本地确定性编译为 Lottie v5 JSON。',
    columns: ['对比维度', 'svg2lottie（SVG + CSS）', '原始 Lottie JSON', 'After Effects + Bodymovin'],
    rows: [
      {
        topic: 'AI 编程助手修改',
        svg2lottie: '可靠：直接修改清晰的 SVG 图形与 CSS @keyframes，再确定性重新编译。',
        rawJson: '易出错：深层嵌套的数值关键帧与贝塞尔控制柄很容易被模型编错或写坏。',
        afterEffects: '二进制 .aep 工程文件无法被文本型编程助手直接编辑。',
      },
      {
        topic: 'Git 差异与审查',
        svg2lottie: '差异极小且可读（例如把 CSS 里的 650ms 改成 900ms）。',
        rawJson: '大段压缩后的数值 JSON 差异，人工审查和微调成本高。',
        afterEffects: '不透明的工程文件加上重新导出的整份 JSON。',
      },
      {
        topic: '构建与隐私',
        svg2lottie: '本地 Rust + WebAssembly，在 Node.js 22+ 或浏览器 Worker 中运行，不上传文件。',
        rawJson: '无需编译步骤，但每次改时长都要手工重算帧号和缓动曲线。',
        afterEffects: '需要桌面端 Creative Cloud 授权与手动插件导出流程。',
      },
      {
        topic: '目标播放器',
        svg2lottie: '输出标准 Lottie v5 JSON，适用于 lottie-web、lottie-react-native、Expo、lottie-android 与 lottie-ios（移动端不打包 WASM）。',
        rawJson: '手写合法时同样是标准 Lottie JSON，但需自行保证各端兼容。',
        afterEffects: '覆盖更完整的 Lottie 特性集，包括超出 CSS 动画子集的复杂特效。',
      },
      {
        topic: '最适合的场景',
        svg2lottie: '加载圈、成功勾选、状态脉冲、动态图标以及文档支持范围内的界面微交互。',
        rawJson: '缺失源文件时的临时小修补。',
        afterEffects: '复杂角色骨骼动画、路径变形、遮罩、渐变与影视级动效。',
      },
    ],
    workflowHeading: '为 AI 编程助手打造的 Lottie 动画工作流',
    workflowLead: '让 Claude、Codex、Cursor 等编程助手直接维护可编辑的 SVG + CSS 源码，告别手写或硬编原始 Lottie JSON。',
    steps: [
      {
        title: '1. 编辑 SVG 与 CSS @keyframes',
        body: '把图形、颜色、时长、延迟和 cubic-bezier 缓动写在普通 .svg 文件的内嵌 <style> 中。',
      },
      {
        title: '2. 本地确定性编译',
        body: '通过本页浏览器转换器、命令行 npx svg2lottie（0.3.0 及以上）或 Node.js 22+ / Vite ESM API 在本地编译为 Lottie JSON。',
      },
      {
        title: '3. 直接交付静态 JSON',
        body: '将生成的 JSON 交给 lottie-web、lottie-react-native、lottie-android 或 lottie-ios。移动端只打包静态 JSON，运行时无需 WebAssembly。',
      },
    ],
    skillLabel: '可选 Agent 技能',
    faqHeading: '常见问题',
    faq: [
      {
        q: 'svg2lottie 如何把 CSS @keyframes 转成 Lottie JSON？',
        a: 'svg2lottie 使用编译为 WebAssembly 的 Rust 编译器解析文档支持范围内的 SVG 图形与内嵌 CSS @keyframes，完成样式与变换求解后，按目标帧率把 transform、opacity 和 stroke-dashoffset 投影为关键帧，并在本地输出紧凑的 Lottie v5 JSON。',
      },
      {
        q: '为什么应该让 AI 编程助手改 SVG + CSS 而不是直接改 Lottie JSON？',
        a: '原始 Lottie JSON 把路径点、关键帧和缓动控制柄编码成密集嵌套的数值数组，大模型很容易在帧数、切线或字段顺序上产生幻觉。保留 SVG + CSS 源码让每次修改小而清晰，再由 svg2lottie 精确生成关键帧。',
      },
      {
        q: '如何在 React Native 和 Expo 项目中使用 svg2lottie？',
        a: '在 Node.js 22+ 环境中将 svg2lottie 安装为开发依赖，在 Metro 打包前把 SVG 编译为静态 JSON，再交由 lottie-react-native 播放，移动端运行时不包含 WebAssembly。从 0.1.x 升级时请用 0.2.0 或更新版本重新生成 JSON，并保留字段顺序以兼容 Android。',
      },
      {
        q: '是否提供命令行工具（CLI）？',
        a: '提供。svg2lottie（0.3.0 及以上）内置零额外依赖的 Node.js 22+ CLI，并与 Node.js / Vite ESM API 同包发布。直接运行 npx svg2lottie <input.svg|-> [-o output.json] [--fps 60] [--diagnostics] [--strict] 即可从文件或标准输入编译 Lottie JSON，跳过元素警告会输出至 stderr。',
      },
      {
        q: '支持哪些 SVG 和 CSS 特性？被跳过的元素如何排查？',
        a: '支持路径、基础形状（rect、circle、ellipse、line、polyline、polygon）、纯色填充与描边、变换、透明度以及 stroke-dashoffset 关键帧动画。文字（<text>）、<use> 引用、渐变、滤镜、遮罩、SMIL 和路径变形暂不支持。调用 compileWithDiagnostics(svg, fps) 可列出前 32 个被跳过元素及从 1 开始的行列位置。',
      },
      {
        q: '为什么 CSS 的 infinite 无限循环动画会输出有限帧数？',
        a: 'Lottie JSON 合成必须声明有限的起止帧（ip 与 op），因此 svg2lottie 会将 infinite 动画投影为一个有限周期（上限 120,000 帧、单轨 20,000 个投影关键帧）。在 lottie-web、lottie-react-native、lottie-android 或 lottie-ios 中开启 loop 即可无缝循环播放。',
      },
      {
        q: 'svg2lottie 支持导出 .lottie（DotLottie）压缩包吗？',
        a: '不支持。svg2lottie 只输出紧凑的 Lottie v5 JSON 字符串，仓库内不包含 .lottie / DotLottie 打包器或浏览器 DOM 渲染器；如需 DotLottie 格式请在编译后单独打包。',
      },
      {
        q: '在线转换器会上传我的 SVG 文件吗？',
        a: '不会。在线转换器在严格的同源内容安全策略（CSP）下，通过本地浏览器 Web Worker 运行 Rust + WebAssembly 编译器（单文件上限 1 MiB、预览上限 8 MiB、超时 15 秒），SVG 源码和生成的 Lottie JSON 均留在你的设备上。',
      },
    ],
  },
};
