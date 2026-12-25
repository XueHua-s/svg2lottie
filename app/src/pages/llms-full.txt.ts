import build from '../../../examples/react-native/build-pulse.mts?raw';
import component from '../../../examples/react-native/Pulse.tsx?raw';
import guide from '../../../examples/react-native/README.md?raw';
import matrix from '../../../docs/supported-matrix.md?raw';
import pulse from '../../../fixtures/pulse.svg?raw';
import api from '../../../packages/svg2lottie/README.md?raw';
import reportTypes from '../../../packages/svg2lottie/src/report.ts?raw';
import appPkgRaw from '../../package.json?raw';
import { gallery } from '../gallery/build';
import { LANGS, LOCALE_META, pagePath } from '../i18n';
import { renderLandingMarkdown } from '../landing-content';
import { npm, repo } from '../site';

const ORIGIN = 'https://svg2lottie.pages.dev';
const VERSION: string = (
  JSON.parse(appPkgRaw) as { dependencies: { svg2lottie: string } }
).dependencies.svg2lottie;

function transformLines(md: string, fn: (line: string, inFence: boolean) => string | null): string {
  let inFence = false;
  const out: string[] = [];
  for (const line of md.replace(/\r\n/g, '\n').split('\n')) {
    const trimmed = line.trimStart();
    const isFence = trimmed.startsWith('```');
    const next = fn(line, inFence || isFence);
    if (next !== null) out.push(next);
    if (isFence) inFence = !inFence;
  }
  return out.join('\n').trim();
}

function stripTitle(md: string): string {
  return md.trim().replace(/^#\s+[^\n]+\n+/, '').trim();
}

function shiftHeadings(md: string, delta: number): string {
  return transformLines(md, (line, inFence) => {
    if (inFence) return line;
    const match = /^(#{1,6})(\s+.*)$/.exec(line);
    if (!match) return line;
    return '#'.repeat(Math.min(6, match[1]!.length + delta)) + match[2]!;
  });
}

function stripSection(md: string, heading: string): string {
  const target = heading.toLowerCase();
  let inFence = false;
  let skipping = false;
  const out: string[] = [];
  for (const line of md.replace(/\r\n/g, '\n').split('\n')) {
    if (line.trimStart().startsWith('```')) {
      inFence = !inFence;
      if (!skipping) out.push(line);
      continue;
    }
    if (!inFence) {
      const match = /^##\s+(.+?)\s*$/.exec(line);
      if (match) {
        if (match[1]!.toLowerCase() === target) {
          skipping = true;
          continue;
        }
        skipping = false;
      }
    }
    if (!skipping) out.push(line);
  }
  return out.join('\n').trim();
}

function resolveLinks(md: string, base: string): string {
  return transformLines(md, (line, inFence) => (
    inFence ? line : line.replace(/\]\(([^)]+)\)/g, (full, href: string) => {
      if (href.startsWith('#') || /^[a-z]+:/i.test(href)) return full;
      return '](' + new URL(href, base).href + ')';
    })
  ));
}

function prepareDoc(md: string, base: string, dropSections: readonly string[] = []): string {
  let cleaned = stripTitle(md);
  for (const section of dropSections) cleaned = stripSection(cleaned, section);
  return shiftHeadings(resolveLinks(cleaned, base), 1);
}

const rustApiSection = [
  '## Rust API (`svg2lottie-core`)',
  '```rust',
  'use svg2lottie_core::{compile_svg_to_lottie, compile_svg_with_diagnostics, CompileError};',
  '',
  'fn main() -> Result<(), CompileError> {',
  '    let svg = r#"<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>"#;',
  '    let json = compile_svg_to_lottie(svg, 60.0)?;',
  '    let report = compile_svg_with_diagnostics(svg, 60.0)?;',
  '    println!("{} bytes, {} skipped", json.len(), report.warnings.len());',
  '    Ok(())',
  '}',
  '```',
  'Use a local path dependency (`svg2lottie-core = { path = "crates/core" }`) from a repository checkout. `fps` must be finite and positive.',
].join('\n');

const multilingualSection = [
  '## Multilingual website editions',
  ...LANGS.map(lang => {
    const { label, htmlLang } = LOCALE_META[lang];
    return `- ${label} (\`${htmlLang}\`): [Converter](${ORIGIN}${pagePath('converter', lang)}) · [Gallery](${ORIGIN}${pagePath('gallery', lang)}) · [React Native](${ORIGIN}${pagePath('guide', lang)})`;
  }),
].join('\n');

export async function GET() {
  const items = await gallery;
  const pkgSection = prepareDoc(api, repo + '/blob/main/packages/svg2lottie/', [
    'SVG to Lottie examples',
    'Build animations for React Native and Expo',
    'License',
  ]);
  const matrixSection = prepareDoc(matrix, repo + '/blob/main/docs/');
  const rnSection = prepareDoc(guide, repo + '/blob/main/examples/react-native/');

  const zhOverviewSection = [
    '## 中文概览',
    '`svg2lottie` 是一个基于 Rust + WebAssembly 的开源（MIT）编译器，将支持子集内的 SVG 图形与内嵌 CSS `@keyframes`（`transform`、`opacity`、`stroke-dashoffset`）在本地确定性编译为 Lottie v5 JSON。',
    '- 命令行与 API：0.3.0 及以上版本内置零依赖 CLI（`npx svg2lottie <input.svg|-> [-o output.json] [--fps 60] [--diagnostics] [--strict]`），并与 Node.js 22+ / Vite ESM API 同包发布。',
    '- [中文在线转换器](' + ORIGIN + '/zh/)：浏览器 Web Worker 本地运行，零文件上传（输入上限 1 MiB、预览上限 8 MiB、超时 15 秒）。',
    `- [中文动画示例与提示词](${ORIGIN}/zh/examples/)：${items.length} 款 MIT 许可动画，提供可编辑 SVG、60 FPS Lottie JSON 与多语言 AI 修改提示词。`,
    '- [React Native 与 Expo 动画教程](' + ORIGIN + '/zh/react-native/)：在 Node.js 22+ 构建阶段生成静态 JSON，移动端由 `lottie-react-native` 播放，不打包 WASM；从 0.1.x 升级至 0.2.0+ 时请重新编译并保留字段顺序以兼容 Android。',
    '- [中文项目文档](' + repo + '/blob/main/README.zh-CN.md) · [机器可读示例目录](' + ORIGIN + '/examples/catalog.json)',
  ].join('\n');

  const exampleTable = [
    '| Example | Category | Mode | Size | Frames @ FPS | Duration | Features | SVG | Lottie JSON | Edit (EN / ZH) |',
    '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |',
    ...items.map(({ info }) => {
      const svgUrl = ORIGIN + info.svg;
      const jsonUrl = ORIGIN + info.json;
      return `| ${info.name.en} | ${info.category} | ${info.loop ? 'Loop' : 'Once'} | ${info.width}×${info.height} | ${info.frames} @ ${info.fps} | ${info.durationSeconds}s | ${info.features.join(', ')} | [svg](${svgUrl}) | [json](${jsonUrl}) | [EN](${ORIGIN}/#${info.id}) / [ZH](${ORIGIN}${info.editZh}) |`;
    }),
  ].join('\n');

  const text = [
    '# svg2lottie',
    '> Compile animated SVG and embedded CSS `@keyframes` into deterministic Lottie v5 JSON with Rust and WebAssembly. MIT-licensed for Node.js 22+, Vite, Rust, and AI coding agents.',
    `Published npm version: \`${VERSION}\` · License: MIT · [Online converter](${ORIGIN}/) · [npm](${npm}) · [GitHub](${repo}) · Agent skill: \`npx skills add XueHua-s/svg2lottie --skill svg-to-lottie\``,
    '## Package install, CLI and JavaScript API',
    pkgSection,
    '### TypeScript diagnostic types (`packages/svg2lottie/src/report.ts`)',
    '```ts\n' + reportTypes.trim() + '\n```',
    rustApiSection,
    '## Supported SVG, CSS, outputs and limits',
    matrixSection,
    'Website converter limits (in addition to compiler boundaries): 1 MiB SVG input, 8 MiB preview JSON, 15-second worker timeout.',
    ...renderLandingMarkdown('en'),
    '## Editable SVG and Lottie examples',
    `Use the [JSON catalog](${ORIGIN}/examples/catalog.json) for machine-readable URLs, categories, dimensions, frame counts, features, and 8-language AI prompts across all ${items.length} examples.`,
    exampleTable,
    ...items.map(({ info }) => [
      `### [${info.name.en}](${ORIGIN}${info.galleryUrl})`,
      `${info.category} · ${info.loop ? 'Loop playback' : 'Play once'} (${info.width}×${info.height}, ${info.frames} frames @ ${info.fps} fps, ${info.durationSeconds}s). ${info.summary.en}`,
      `Files: [SVG](${ORIGIN}${info.svg}) · [Lottie JSON](${ORIGIN}${info.json}) · [Edit EN](${ORIGIN}/#${info.id}) · [Edit ZH](${ORIGIN}${info.editZh})`,
      `Prompt: ${info.prompt.en}`,
    ].join('\n\n')),
    '## React Native and Expo workflow',
    rnSection,
    '### assets/pulse.svg',
    '```xml\n' + pulse.trim() + '\n```',
    '### build-pulse.mts',
    '```ts\n' + build.trim() + '\n```',
    '### Pulse.tsx',
    '```tsx\n' + component.trim() + '\n```',
    multilingualSection,
    zhOverviewSection,
    `## License\n\nMIT. See [${repo}/blob/main/LICENSE](${repo}/blob/main/LICENSE) and [third-party web/WASM notices](${ORIGIN}/notices.txt).`,
  ].join('\n\n');

  return new Response(text + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
