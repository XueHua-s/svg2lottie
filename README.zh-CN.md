<div align="center">

<img src="./docs/assets/icon.svg" width="112" height="112" alt="svg2lottie 图标">

# svg2lottie

<p><strong>在 Node.js 或浏览器里，将 SVG 和 CSS 关键帧动画转换为 Lottie JSON。</strong></p>

<p><strong><a href="https://svg2lottie.pages.dev/zh/">在线转换</a></strong> · <a href="https://www.npmjs.com/package/svg2lottie">npm 包</a> · <a href="https://svg2lottie.pages.dev/zh/react-native/">React Native 与 Expo</a> · <a href="./skills/svg-to-lottie/SKILL.md">Agent 技能</a> · <a href="./docs/supported-matrix.md">功能支持矩阵</a></p>

<p><a href="./README.md">English</a> · <a href="./README.zh-CN.md">简体中文</a></p>

[![npm 版本](https://img.shields.io/npm/v/svg2lottie?style=flat-square&logo=npm)](https://www.npmjs.com/package/svg2lottie)
[![许可证：MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![WASM](https://img.shields.io/badge/WebAssembly-supported-654FF0?style=flat-square&logo=webassembly)](crates/wasm)

</div>

---

## 为网页和移动应用制作 Lottie 动画

`svg2lottie` 将 SVG 图形与内嵌 CSS `@keyframes` 编译成 Lottie v5 JSON。加载图标、成功勾选、状态指示灯都可以保留为可编辑的 SVG 文件。你和 AI 编程助手只需修改 CSS 时长，再生成动画，无需手写 Lottie 关键帧。Rust 编译器通过 WebAssembly 在本地运行。

| 目标 | 从这里开始 |
| --- | --- |
| 在线把 SVG 动画转成 Lottie | [在线转换器](https://svg2lottie.pages.dev/zh/)，支持时间轴预览与 JSON 下载 |
| 从应用交互或动态图标开始创作 | [十套可编辑动画](https://svg2lottie.pages.dev/zh/examples/)，附带 AI 提示词 |
| 给 React Native 或 Expo 项目生成动画资源 | [Node.js 构建脚本与 LottieView 组件](examples/react-native/) |
| 让 AI 编程助手参与动画设计 | [Agent 技能](skills/svg-to-lottie/SKILL.md)与[纯文本 API 和示例](https://svg2lottie.pages.dev/llms-full.txt) |
| 在网页或构建工具中集成转换器 | [Node.js 与 Vite API](#npm-包) |

适合路径、基础形状、纯色、变换、透明度和描边偏移动画。部分不支持的元素可能被跳过，导出前请核对预览和[支持矩阵](docs/supported-matrix.md)。本库不包含播放器、命令行程序或 DotLottie 打包工具。

## 动画库

从[支付成功](https://svg2lottie.pages.dev/zh/#payment)、[正在输入](https://svg2lottie.pages.dev/zh/#typing)或[音频波形](https://svg2lottie.pages.dev/zh/#equalizer)开始。每套示例都提供可编辑的 SVG 和 CSS 源码，以及 60 FPS 的 Lottie JSON 下载。可以[查看全部源文件](examples/)，也可以让工具读取 [JSON 目录](https://svg2lottie.pages.dev/examples/catalog.json)，获取播放方式、帧数、尺寸和中英文修改提示词。

[发展计划](docs/roadmap.md)记录移动端播放验证、诊断接口与示例扩充标准。

## 用 AI 为 React Native 和 Expo 制作动画

可以把 [pulse.svg](fixtures/pulse.svg) 和这段需求交给编程助手。

> 把脉冲动画放慢到单程 900 毫秒，保持圆心和透明度范围不变。用 svg2lottie 按 60 FPS 重新生成 JSON，并验证完整循环为 108 帧。

[原动画](https://svg2lottie.pages.dev/zh/#pulse)单程 650 毫秒，往返共 78 帧。可以对照 [SVG 源文件](https://svg2lottie.pages.dev/examples/pulse.svg)与[生成的 JSON](https://svg2lottie.pages.dev/examples/pulse.json)。打包前在 Node.js 中完成编译，移动端通过 `lottie-react-native` 加载 JSON，应用包里无需引入 WASM。[查看 React Native 中文教程](https://svg2lottie.pages.dev/zh/react-native/)。

**Android 项目升级至 0.2.0 后，请从 SVG 重新生成旧 JSON。** 保留导出的字段顺序，让原生播放器先读到形状类型，再读取路径数据。详见[原生播放验证与兼容矩阵](docs/mobile-playback.md)。

需要让兼容的 Agent 复用这套流程时，可以先查看[可选技能](skills/svg-to-lottie/SKILL.md)，再在项目中执行 `npx skills add XueHua-s/svg2lottie --skill svg-to-lottie`。能联网的工具也可以直接读取[文档索引](https://svg2lottie.pages.dev/llms.txt)。

## 在线试用

打开 **[https://svg2lottie.pages.dev/zh/](https://svg2lottie.pages.dev/zh/)**，选择[火箭动画示例](fixtures/rocket.svg)，也可以直接拖入 SVG 文件。调整帧率，拖动时间轴预览效果，再下载 JSON。转换在浏览器本地完成，SVG 不会上传。

[![SVG 编辑器与火箭动画的 Lottie 实时预览](app/public/converter-zh.png)](https://svg2lottie.pages.dev/zh/)

## 快速开始

执行 `npm install svg2lottie` 安装[已发布的 npm 包](https://www.npmjs.com/package/svg2lottie)，然后运行 [ESM 示例](#npm-包)。包内已包含 WebAssembly 和 TypeScript 类型声明。

开发环境建议使用 Node.js 24。单独运行 [Astro + React 网站](app/README.md) 时，执行 `npm ci --ignore-scripts` 和 `npm run dev:app`。运行本地编译器 Playground 还需要 rustup 和 wasm-pack 0.13.1。完成[开发环境配置](CONTRIBUTING.md#development-setup)后，在仓库根目录执行以下命令。

```sh
npm ci --include=dev --ignore-scripts
npm run dev
```

打开终端显示的本地地址，选择 **Project icon** 再点击 **Download JSON**，即可用 60 FPS 转换[项目图标](docs/assets/icon.svg)。更简单的动画示例见 [pulse.svg](fixtures/pulse.svg)。如果只使用 Rust，可直接执行 `cargo test --locked -p svg2lottie-core --test integration`，无需安装 Node.js。

## API

### Rust

只需要动画 JSON 时，可以直接调用返回字符串的接口。

```rust
use svg2lottie_core::{compile_svg_to_lottie, CompileError};

fn main() -> Result<(), CompileError> {
    let svg = r#"<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>"#;
    let json = compile_svg_to_lottie(svg, 60.0)?;
    println!("{json}");
    Ok(())
}
```

`svg` 是 SVG 字符串；`fps` 必须为有限且大于零的数。返回值是 JSON 字符串；错误包括 SVG/CSS 无效、时序无效、不支持的特性以及序列化失败。从源码使用 Rust 库时，请添加本地路径依赖。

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

### npm 包

在 ESM 项目中安装最新正式版。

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

混合图形可能只转换了一部分。使用 `compileWithDiagnostics` 可以在导出前检查遗漏。

```js
import init, { compileWithDiagnostics } from 'svg2lottie';

await init();
const source = '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="8"/><text>Pay</text></svg>';
const { json, warnings, omittedWarnings } = compileWithDiagnostics(source, 60);
console.log(warnings[0].element, omittedWarnings); // text 0
console.log(JSON.parse(json).layers.length); // 1
```

npm 接口的 `json` 与 `compile` 的返回值相同。`warnings` 按文档顺序列出前 32 处被跳过的元素，
每项含 `skipped-element` 代码、标签名及从 1 开始的行列号。`omittedWarnings` 是剩余数量。
空几何也会提示。定义、元数据、样式节点和被忽略的 CSS 声明不在检查范围内。编译失败时仍会抛出异常。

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

## 已知限制

- SVG 场景嵌套：解析器在根 `<svg>` 下最多遍历 **500 层元素**。如果在 500 层嵌套组内再放一个图形，图形会超出一层，编译器会报告不支持的特性。
- CSS 选择器链深度：对于其他方面均受支持的选择器，如果子代组合符与后代组合符的总数超过 **32 个**，编译器会报告不支持的特性。
- 时序：合成预览可能在 **120,000 帧**处截断。单条轨道在投影阶段生成超过 **20,000 个关键帧**时会返回诊断。这不是序列化输出中关键帧数量的上限。
- 诊断：相同的 SVG 和帧率会返回相同的首个错误，但错误的优先顺序由实现决定。

详情见[输入与资源边界](docs/supported-matrix.md#inputresource-boundaries)。这些限制并不意味着任意输入的编译耗时都有上限。

## 开发与验证

完成[开发环境配置](CONTRIBUTING.md#development-setup)后，运行 `./scripts/preflight.sh fast` 进行快速检查，运行 `./scripts/preflight.sh full` 进行完整的编译器和 Playground 检查。完整检查包含解包后的 Rust 测试和 Chromium 逐帧对照。npm 压缩包需另行执行 `npm run pack:verify` 验证。

[GitHub Actions](.github/workflows/npm.yml) 调用[编译器检查](.github/workflows/ci.yml)，浏览器和包测试复用一次 WASM 构建。`main` 合入更高的版本号后，编译器和包检查均通过才会自动发布到 npm，随后在 Node.js 22 和 24 上从公共仓库安装验证。详见[架构说明](docs/architecture.md)与[发布指南](docs/releasing.md)。

## 项目与社区

Playground 是本地开发应用。参与项目请查阅[贡献指南](CONTRIBUTING.md)、[问题分流与维护政策](docs/maintenance.md)、[行为准则](CODE_OF_CONDUCT.md)和[安全政策](SECURITY.md)。仓库提供 [Issue 模板](.github/ISSUE_TEMPLATE/)和 [Pull Request 模板](.github/PULL_REQUEST_TEMPLATE.md)。[代理协作规则](AGENTS.md)说明代码边界与验证要求；[Cherry Studio 工程对照](docs/engineering-comparison.md)解释本项目为何保留较轻的工程配置，不代表成熟度相同。

## 许可证

MIT，详见 [LICENSE](LICENSE)。
