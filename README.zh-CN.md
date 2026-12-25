<div align="center">

<img src="./docs/assets/icon.svg" width="112" height="112" alt="svg2lottie 图标">

# svg2lottie

<p><strong>用 Rust + WebAssembly 将 SVG 与 CSS <code>@keyframes</code> 确定性编译为 Lottie v5 JSON —— 专为 AI 编程助手、网页、React Native 与 Expo 打造。</strong></p>

<p>告别手写或让大模型硬编易错的原始 Lottie JSON。用清晰可读的 SVG + CSS 维护加载图标、勾选动效与微交互，几秒内改好时长并本地重新编译。</p>

<p><strong><a href="https://svg2lottie.pages.dev/zh/">在线转换</a></strong> · <a href="https://svg2lottie.pages.dev/zh/examples/">动画示例库</a> · <a href="https://www.npmjs.com/package/svg2lottie">npm 包</a> · <a href="https://svg2lottie.pages.dev/zh/react-native/">React Native 与 Expo</a> · <a href="./skills/svg-to-lottie/SKILL.md">Agent 技能</a> · <a href="./docs/supported-matrix.md">功能支持矩阵</a> · <a href="https://github.com/XueHua-s/svg2lottie/discussions">社区讨论</a></p>

<p><a href="./README.md">English</a> · <a href="./README.zh-CN.md">简体中文</a> · 官网多语言：<a href="https://svg2lottie.pages.dev/">EN</a> · <a href="https://svg2lottie.pages.dev/zh/">中文</a> · <a href="https://svg2lottie.pages.dev/ja/">日本語</a> · <a href="https://svg2lottie.pages.dev/ko/">한국어</a> · <a href="https://svg2lottie.pages.dev/es/">Español</a> · <a href="https://svg2lottie.pages.dev/fr/">Français</a> · <a href="https://svg2lottie.pages.dev/de/">Deutsch</a> · <a href="https://svg2lottie.pages.dev/pt/">Português</a></p>

[![npm 版本](https://img.shields.io/npm/v/svg2lottie?style=flat-square&logo=npm)](https://www.npmjs.com/package/svg2lottie)
[![许可证：MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![WASM](https://img.shields.io/badge/WebAssembly-supported-654FF0?style=flat-square&logo=webassembly)](crates/wasm)
[![新手友好 Issue](https://img.shields.io/github/issues/XueHua-s/svg2lottie/good%20first%20issue?style=flat-square&label=good%20first%20issues&color=7c3aed)](https://github.com/XueHua-s/svg2lottie/labels/good%20first%20issue)

<br>

<a href="https://svg2lottie.pages.dev/zh/">
  <img src="./docs/assets/demo.gif" width="880" alt="svg2lottie 实时演示：在浏览器中将 SVG 与 CSS 关键帧动画编译为 60 FPS Lottie 预览">
</a>

</div>

---

## SVG 转 Lottie：为什么用 SVG + CSS 关键帧，而不是手写原始 Lottie JSON？

`svg2lottie` 通过本地运行的 Rust + WebAssembly 编译器，将 SVG 图形与内嵌 CSS `@keyframes` 编译成紧凑的 Lottie v5 JSON。让开发者和 AI 编程助手直接维护可读、可在 Git 中清晰审查的源码，每次修改都能确定性重新生成。

| 对比维度 | `svg2lottie`（SVG + CSS `@keyframes`） | 原始 Lottie JSON（手写 / LLM 直出） | After Effects + Bodymovin |
| --- | --- | --- | --- |
| **AI 编程助手修改** | 可靠：直接修改 SVG 与 CSS，再确定性编译出精确关键帧 | 易出错：深层嵌套数值数组与贝塞尔控制柄容易被模型编坏 | 二进制 `.aep` 工程文件无法被文本型编程助手直接编辑 |
| **Git 差异与审查** | 改动极小且可读（如将 `650ms` 改为 `900ms`） | 大段数值 JSON 差异，人工核对成本高 | 不透明的工程文件加整份导出的 JSON |
| **构建与隐私** | Node.js 22+ 或浏览器 Web Worker 本地运行，零上传 | 无需编译，但每次调时长都要手算帧号与缓动 | 需桌面端 Creative Cloud 授权并手动导出 |
| **目标播放器** | 输出标准 Lottie v5 JSON，支持 `lottie-web`、`lottie-react-native` 与 Expo（移动端不打包 WASM） | 手写无误时同样是标准 Lottie JSON | 覆盖更完整的 Lottie 特性，超出 CSS 动画子集 |

| 目标 | 从这里开始 |
| --- | --- |
| 在线把 SVG + CSS 动画转成 Lottie | [在线转换器](https://svg2lottie.pages.dev/zh/)，官网支持 8 种语言（English、简体中文、日本語、한국어、Español、Français、Deutsch、Português），提供时间轴拖动、遗漏诊断与 JSON 下载 |
| 从应用交互或动态图标开始创作 | [100 套可编辑动画](https://svg2lottie.pages.dev/zh/examples/)（[English Examples](https://svg2lottie.pages.dev/examples/)），支持即时搜索、分类/深浅画布筛选与 8 语言可复制 AI 提示词 |
| 给 React Native 或 Expo 项目生成动画资源 | [Node.js 构建脚本与 LottieView 组件](examples/react-native/)（`lottie-react-native`） |
| 核对 Android / iOS 播放与 0.2.0 迁移 | [原生播放验证矩阵](docs/mobile-playback.md)（`lottie-android`、`lottie-ios`） |
| 让 Claude、Codex、Cursor 复用这套流程 | [Agent 技能](skills/svg-to-lottie/SKILL.md)与[纯文本 API、对比和 FAQ](https://svg2lottie.pages.dev/llms-full.txt) |
| 在 Node.js 构建、CLI 或 Vite 网页中集成 | [npm 包 ESM API](#npm-包)（兼容 `lottie-web`）与 [`npx svg2lottie` CLI](#cli)（`0.3+`） |

支持路径、基础形状、纯色、变换、透明度和描边偏移动画。不支持的元素（如 `<text>`、`<use>`）可能被跳过，可使用 [`compileWithDiagnostics`](#定位被跳过的元素) 结合预览和[支持矩阵](docs/supported-matrix.md)检查。播放器与 DotLottie（`.lottie`）打包不在编译器范围内。

## 动画库

在[中文动画示例库](https://svg2lottie.pages.dev/zh/examples/)（或 [English Examples](https://svg2lottie.pages.dev/examples/)）中浏览 **100 套可编辑 SVG 与 Lottie 动画**，涵盖加载器、动态图标、微交互与状态指示四大分类（每类 25 套），支持即时搜索、分类与播放方式筛选，以及深浅画布背景切换。可直接试玩[双轨加载](https://svg2lottie.pages.dev/zh/#orbit)、[AI 星光](https://svg2lottie.pages.dev/zh/#sparkles)、[支付成功](https://svg2lottie.pages.dev/zh/#payment)、[正在输入](https://svg2lottie.pages.dev/zh/#typing)、[连接已恢复](https://svg2lottie.pages.dev/zh/#reconnect)、[安全上锁](https://svg2lottie.pages.dev/zh/#lock)或[音频波形](https://svg2lottie.pages.dev/zh/#equalizer)。每套示例都提供可编辑的 SVG 和 CSS 源码，以及 60 FPS 的 Lottie JSON 下载。可以[查看全部源文件](examples/)，也可以让工具读取 [JSON 目录](https://svg2lottie.pages.dev/examples/catalog.json)，获取分类、播放方式、帧数、尺寸与 8 种语言的 AI 修改提示词。

## 用 AI 为 React Native 和 Expo 制作动画

可以把 [pulse.svg](fixtures/pulse.svg) 和这段需求交给编程助手：

> 把脉冲动画放慢到单程 900 毫秒，保持圆心和透明度范围不变。用 svg2lottie 按 60 FPS 重新生成 JSON，并验证完整循环为 108 帧。

[原动画](https://svg2lottie.pages.dev/zh/#pulse)单程 650 毫秒，往返共 78 帧。可以对照 [SVG 源文件](https://svg2lottie.pages.dev/examples/pulse.svg)与[生成的 JSON](https://svg2lottie.pages.dev/examples/pulse.json)。在 Metro 打包前于 Node.js 中完成编译，移动端通过 `lottie-react-native` 加载静态 JSON，应用包里无需引入 WASM。[查看 React Native 中文教程](https://svg2lottie.pages.dev/zh/react-native/)。

**Android 项目从 0.1.x 升级至 0.2.0 或更新版本后，请从 SVG 重新生成旧 JSON。** 保留导出的字段顺序，让原生播放器先读到形状类型，再读取路径数据。详见[原生播放验证与兼容矩阵](docs/mobile-playback.md)。

需要让兼容的 AI 编程助手复用这套流程时，可以先查看[可选技能](skills/svg-to-lottie/SKILL.md)，再在项目中执行：

```sh
npx skills add XueHua-s/svg2lottie --skill svg-to-lottie
```

能联网的工具也可以直接读取[文档索引](https://svg2lottie.pages.dev/llms.txt)或[完整纯文本参考](https://svg2lottie.pages.dev/llms-full.txt)。

## 在线试用

打开 **[https://svg2lottie.pages.dev/zh/](https://svg2lottie.pages.dev/zh/)**，选择[火箭动画示例](fixtures/rocket.svg)或[完成勾选](fixtures/checkmark.svg)，也可以直接拖入 SVG 文件。调整帧率、排查跳过元素、拖动时间轴预览效果，再下载 JSON。转换在浏览器本地 Web Worker 中完成，SVG 不会上传。

[![SVG 编辑器与火箭动画的 Lottie 实时预览](app/public/converter-zh.png)](https://svg2lottie.pages.dev/zh/)

## 快速开始

可直接运行 `npx svg2lottie pulse.svg -o pulse.json` 使用 [CLI](#cli)，或执行 `npm install svg2lottie` 安装[已发布的 npm 包](https://www.npmjs.com/package/svg2lottie)并运行 [ESM 示例](#npm-包)。包内已包含 WebAssembly、CLI 可执行程序和 TypeScript 类型声明，零额外运行时 npm 依赖。

开发环境建议使用 Node.js 24。单独运行 [Astro + React 网站](app/README.md) 时，执行 `npm ci --ignore-scripts` 和 `npm run dev:app`。运行本地编译器 Playground 还需要 `rustup` 和 `wasm-pack 0.13.1`。完成[开发环境配置](CONTRIBUTING.md#development-setup)后，在仓库根目录执行以下命令：

```sh
npm ci --include=dev --ignore-scripts
npm run dev
```

打开终端显示的本地地址，选择 **Project icon** 再点击 **Download JSON**，即可用 60 FPS 转换[项目图标](docs/assets/icon.svg)。更简单的动画示例见 [pulse.svg](fixtures/pulse.svg)。如果只使用 Rust，可直接执行 `cargo test --locked -p svg2lottie-core --test integration`，无需安装 Node.js。

## API

### npm 包

在 Node.js 22+ 或 Vite ESM 项目中安装最新正式版：

```sh
npm install svg2lottie
```

```js
import init, { compile } from "svg2lottie";

await init();
const svg = '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>';
const animation = JSON.parse(compile(svg, 60));
console.log(animation.layers.length); // 1
```

该接口支持 Node.js 22+ 和 Vite 浏览器构建。并发调用共享初始化，加载失败后可以再次调用 `init()`。[包说明](packages/svg2lottie/README.md)中提供了 CSS 动画示例。如需在发布前测试本地构建，请按[独立验收指南](docs/releasing.md#pack-and-test-without-credentials)操作。

### 定位被跳过的元素

混合图形可能只转换了一部分。使用 `compileWithDiagnostics` 可以在导出前检查遗漏：

```js
import init, { compileWithDiagnostics } from "svg2lottie";

await init();
const source = '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="8"/><text>Pay</text></svg>';
const { json, warnings, omittedWarnings } = compileWithDiagnostics(source, 60);
console.log(warnings[0].element, omittedWarnings); // text 0
console.log(JSON.parse(json).layers.length); // 1
```

npm 接口的 `json` 与 `compile` 的返回值相同。`warnings` 按文档顺序列出前 32 处被跳过的元素，每项含 `skipped-element` 代码、标签名及从 1 开始的行列号。`omittedWarnings` 是剩余数量。空几何也会提示。定义、元数据、样式节点和被忽略的 CSS 声明不在检查范围内。编译失败时仍会抛出异常。

### CLI

`svg2lottie`（`0.3.0+`）内置零额外依赖的 Node.js 22+ 命令行工具（`svg2lottie` / `npx svg2lottie`）：

```sh
svg2lottie <input.svg|-> [-o|--output <output.json>] [--fps <number>] [--diagnostics] [--strict] [-h|--help] [-v|--version]
```

```sh
# 按 60 FPS 将文件编译为 Lottie JSON
npx svg2lottie pulse.svg -o pulse.json --fps 60

# 从标准输入读取，stdout 输出纯 Lottie JSON，stderr 打印遗漏警告
cat icon.svg | npx svg2lottie - --diagnostics > icon.json

# 严格模式：检测到任何跳过元素时以退出码 1 终止且不写输出
npx svg2lottie icon.svg -o icon.json --strict
```

- **输入与输出：** 支持文件路径或 `-`（`stdin`）；默认将纯 Lottie JSON 写到 `stdout`（或通过 `-o`/`--output <path>` 指定输出文件，`-` 同样输出到 `stdout`）。
- **诊断输出：** `--diagnostics` 与 `--strict` 均将跳过元素警告输出至 `stderr`，不会污染 `stdout` JSON。
- **退出码：** `0` 表示成功，`1` 表示编译/读写错误或 `--strict` 触发警告，`2` 表示命令行参数错误。

### Rust

只需要动画 JSON 时，可以直接调用返回字符串的接口：

```rust
use svg2lottie_core::{compile_svg_to_lottie, CompileError};

fn main() -> Result<(), CompileError> {
    let svg = r#"<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>"#;
    let json = compile_svg_to_lottie(svg, 60.0)?;
    println!("{json}");
    Ok(())
}
```

`svg` 是 SVG 字符串；`fps` 必须为有限且大于零的数。返回值是 JSON 字符串；错误包括 SVG/CSS 无效、时序无效、不支持的特性以及序列化失败。从源码使用 Rust 库时，请添加本地路径依赖：

```toml
[dependencies]
svg2lottie-core = { path = "crates/core" }
```

Rust 可调用 `svg2lottie_core::compile_svg_with_diagnostics` 获取包含 `json`、`warnings` 和 `omitted_warnings` 的 `Compilation`。

### WebAssembly

`crates/wasm` 为 JavaScript 导出相同操作。`wasm-pack` 的 web 构建会产生 `svg2lottie_wasm.js` 及其 `.wasm` 文件。在浏览器模块中，请按生成目录调整导入路径：

```js
import init, { compile } from "./pkg/svg2lottie_wasm.js";

await init();
const json = compile('<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>', 60);
```

`compile(svg, fps)` 成功时返回 JSON 字符串；失败时抛出包含原生编译诊断的 JavaScript `Error`。

## Playground

[快速开始](#快速开始)会把浏览器入口构建到由 Git 忽略的 `packages/svg2lottie/pkg/` 目录，并启动 Vite。修改编译器后使用 `npm run build:lib` 重新构建。可以编辑源码和 FPS、对照 SVG 和 Lottie、重播、复制或下载 JSON。内置样例包括 spinner、checkmark、pulse 和项目图标。

Lottie 预览会循环播放。如果原始动画只播放一次，点击 **Replay** 可同时重播两侧的动画。编译器会跳过文字和符号引用等部分不支持的输入，结果可能为空或只保留部分内容。如果主合成和预合成都没有形状路径，Playground 会禁用导出。对于混合内容，请结合预览和[支持矩阵](docs/supported-matrix.md)检查转换结果。

## WASM 实测 smoke 结果

集成 Node smoke 脚本（`scripts/smoke-wasm.ts`）先对每个 fixture 预热 50 次，再使用 `performance.now()` 测量 500 次同步 `compile(svg, 60)` 调用。以下数据于 2026 年 12 月 13 日使用 0.2.0 发布构建测得。

| Fixture | 单次平均 | p95 | 调用次数 |
| --- | ---: | ---: | ---: |
| `spinner.svg` | 0.341 ms | 0.546 ms | 500 |
| `checkmark.svg` | 0.315 ms | 0.431 ms | 500 |
| `pulse.svg` | 0.161 ms | 0.239 ms | 500 |

测试使用 Apple M5 arm64、macOS 27.3、Node v24.18.1、`wasm-pack` 0.13.1 和工作区发布配置。该构建的 WASM 二进制文件为 **1,865,903 字节原始大小**、**479,946 字节 gzip 大小**。

CPU、运行时、SVG 大小与复杂度、分配器/运行时版本、浏览器和优化工具链都会改变结果；测量不包含 Vite 启动、模块加载、渲染和 JSON 解析。

## 常见问题

- **支持哪些 Lottie 播放器？** `svg2lottie` 输出标准 Lottie v5 JSON，可用于 `lottie-web`、`lottie-react-native`（Expo / React Native）、`lottie-android` 与 `lottie-ios`。移动端请在构建阶段于 Node.js 中编译，不要把 WASM 打包进应用；详见[移动端播放验证](docs/mobile-playback.md)。
- **为什么 `infinite` CSS 动画导出的帧数是有限的？** Lottie 合成具有有限的 `[ip, op]` 帧范围。编译器会投影出一个完整循环周期，重复播放由目标播放器的 `loop` 参数控制。
- **为什么 `<text>`、`<use>`、渐变或 SMIL 没有出现在导出结果中？** 不支持的元素会被跳过而非猜测。请先将文字转为路径（`<path>`）、展开 `<use>` 引用，并调用 [`compileWithDiagnostics`](#定位被跳过的元素)（或 [CLI](#cli) 的 `npx svg2lottie --diagnostics` / `--strict`）按行列定位跳过标签。
- **是否包含 CLI 或 `.lottie`（DotLottie）打包？** 支持。`svg2lottie`（`0.3.0+`）同时内置 Node.js 22+ / Vite ESM API 与零额外依赖的 `npx svg2lottie` [CLI](#cli)。DotLottie（`.lottie`）打包不在编译器范围内。
- **在线转换器会上传 SVG 文件吗？** 不会。在线工具在严格同源 CSP 下的浏览器 Web Worker 中运行 Rust/WebAssembly 编译器，SVG 与 JSON 均留在本地设备。

## 已知限制

- SVG 场景嵌套：解析器在根 `<svg>` 下最多遍历 **500 层元素**。如果在 500 层嵌套组内再放一个图形，图形会超出一层，编译器会报告不支持的特性。
- CSS 选择器链深度：对于其他方面均受支持的选择器，如果子代组合符与后代组合符的总数超过 **32 个**，编译器会报告不支持的特性。
- 时序：合成预览可能在 **120,000 帧**处截断。单条轨道在投影阶段生成超过 **20,000 个关键帧**时会返回诊断。这不是序列化输出中关键帧数量的上限。
- 诊断：相同的 SVG 和帧率会返回相同的首个错误，但错误的优先顺序由实现决定。

详情见[输入与资源边界](docs/supported-matrix.md#inputresource-boundaries)。这些限制并不意味着任意输入的编译耗时都有上限。

## 开发与验证

完成[开发环境配置](CONTRIBUTING.md#development-setup)后，运行 `./scripts/preflight.sh fast` 进行快速检查，运行 `./scripts/preflight.sh full` 进行完整的编译器和 Playground 检查。完整检查包含解包后的 Rust 测试和 Chromium 逐帧对照。npm 压缩包需另行执行 `npm run pack:verify` 验证。

[GitHub Actions](.github/workflows/npm.yml) 调用[编译器检查](.github/workflows/ci.yml)，浏览器和包测试复用一次 WASM 构建。`main` 合入更高的版本号后，编译器和包检查均通过才会自动发布到 npm，随后在 Node.js 22 和 24 上从公共仓库安装验证。详见[架构说明](docs/architecture.md)与[发布指南](docs/releasing.md)。

## 参与贡献与社区

欢迎提交代码、动画示例、AI 工作流经验与各端播放器实测报告！

- **交流提问与分享动画：** [GitHub Discussions 社区讨论](https://github.com/XueHua-s/svg2lottie/discussions)
- **从新手友好任务入手：** 查看 [`good first issue`](https://github.com/XueHua-s/svg2lottie/labels/good%20first%20issue) 与 [`help wanted`](https://github.com/XueHua-s/svg2lottie/labels/help%20wanted) —— 包括[新增移动端 UI 动画示例（#16）](https://github.com/XueHua-s/svg2lottie/issues/16)、[支持 SVG 渐变（#17）](https://github.com/XueHua-s/svg2lottie/issues/17)、[基础 SMIL `<animateTransform>` 支持（#18）](https://github.com/XueHua-s/svg2lottie/issues/18)以及[可选 DotLottie `.lottie` 打包（#19）](https://github.com/XueHua-s/svg2lottie/issues/19)。
- **项目文档与规范：** [贡献指南](CONTRIBUTING.md)、[发展计划](docs/roadmap.md)、[问题分流与维护政策](docs/maintenance.md)、[行为准则](CODE_OF_CONDUCT.md)、[安全政策](SECURITY.md)、[Issue 模板](.github/ISSUE_TEMPLATE/)、[Pull Request 模板](.github/PULL_REQUEST_TEMPLATE.md)与[代理协作规则](AGENTS.md)。
- [Cherry Studio 工程对照](docs/engineering-comparison.md)解释本项目为何保留较轻的工程配置，不代表成熟度相同。

## 许可证

MIT，详见 [LICENSE](LICENSE)。
