<div align="center">

# svg2lottie

<p><strong>使用 Rust 与 WebAssembly 实现的无浏览器 SVG + 部分 CSS 动画到 Lottie JSON 编译器。</strong></p>

<p><a href="./README.md">English</a> · <a href="./README.zh-CN.md">简体中文</a></p>

[![许可证：MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![WASM](https://img.shields.io/badge/WebAssembly-supported-654FF0?style=flat-square&logo=webassembly)](crates/wasm)

</div>

---

## 项目定位

`svg2lottie` 是一个不依赖浏览器的轻量编译器，支持范围见[功能支持矩阵](docs/supported-matrix.md)。它将 SVG/XML 与内嵌 CSS 解析为中间表示，解析已支持的动画时序，将几何图形降低为 Lottie Shape Path，最后生成 Lottie v5 JSON；同一套核心也通过 WebAssembly 暴露给 JavaScript。

本仓库仍处于 **alpha 库阶段**，不是完整的 SVG 渲染器。项目目前没有命令行程序、浏览器 DOM 仿真或 `.lottie`/DotLottie 打包器。对于不支持的结构，会返回诊断或按照支持矩阵跳过；不能保证与浏览器渲染结果一致。

## API

### Rust

核心 crate 暴露一个编译入口：

```rust
use svg2lottie_core::{compile_svg_to_lottie, CompileError};

let lottie_json: Result<String, CompileError> =
    compile_svg_to_lottie(svg_source, 60.0);
```

`svg_source` 是 SVG 字符串；`fps` 必须为有限且大于零的数。返回值是 JSON 字符串；错误包括 SVG/CSS 无效、时序无效、不支持的特性以及序列化失败。项目处于 alpha 阶段，从源码使用路径依赖：

```toml
[dependencies]
svg2lottie-core = { path = "crates/core" }
```

### WebAssembly

`crates/wasm` 为 JavaScript 导出相同操作。`wasm-pack` 的 web 构建会产生 `svg2lottie_wasm.js` 及其 `.wasm` 文件。在浏览器模块中，请按生成目录调整导入路径：

```js
import init, { compile } from "./pkg/svg2lottie_wasm.js";

await init();
const json = compile(svgSource, 60);
```

`compile(svg, fps)` 成功时返回 JSON 字符串；失败时抛出包含原生编译诊断的 JavaScript `Error`。

### npm 包（本地制品）

[npm 包源码](packages/svg2lottie/)与 Playground 独立。先完成[开发环境配置](CONTRIBUTING.md#development-setup)，再按[发布指南](docs/releasing.md)安装冒烟测试依赖和 Chromium。使用 Node.js 22 在仓库根目录构建 tarball，并用干净的消费项目做冒烟验证：

```sh
node packages/svg2lottie/pack.mjs
```

入口与已验证环境见[包说明](packages/svg2lottie/README.md)，版本与维护者审批要求见[发布指南](docs/releasing.md)。`@xuehua-s/svg2lottie` 是拟用于受限发布的包名；上述命令不会发布，也不能证明已可从 npm registry 安装。

## Playground

完成[开发环境配置](CONTRIBUTING.md#development-setup)后，在仓库根目录按顺序运行以下命令，构建 WASM、按 lockfile 安装 Playground 依赖并启动 Vite：

```sh
wasm-pack build crates/wasm --target web --release --out-dir ../../playground/src/pkg -- --locked
npm --prefix playground ci --include=dev --engine-strict --no-audit
npm --prefix playground run dev
```

打开 Vite 输出的本地 URL。playground 导入生成的包，编译仓库中固定的三个 fixture（`spinner`、`checkmark`、`pulse`），并用 `lottie-web` 渲染结果。你可以编辑 SVG 源码和 FPS，对比隔离的源 SVG 与 Lottie 预览，重播动画，查看编译耗时/JSON 大小统计，并复制或下载 JSON。`playground/src/pkg/` 已被 Git 忽略，干净检出后需要重新构建。

## WASM 实测 smoke 结果

集成 Node smoke 脚本（`scripts/smoke-wasm.mjs`）先对每个 fixture 预热 50 次，再使用 `performance.now()` 测量 500 次同步 `compile(svg, 60)` 调用。以下是早期 alpha release 构建的历史数据（首次记录于 `e118039`），不是当前构建的测量结果：

| Fixture | 单次平均 | p95 | 调用次数 |
| --- | ---: | ---: | ---: |
| `spinner.svg` | 0.188 ms | 0.290 ms | 500 |
| `checkmark.svg` | 0.145 ms | 0.153 ms | 500 |
| `pulse.svg` | 0.070 ms | 0.076 ms | 500 |

环境：Apple M5 arm64、macOS 27.3、Node v26.14.0、`wasm-pack` 0.13.1；使用 workspace 优化配置的 release 构建。该构建生成的 `playground/src/pkg/svg2lottie_wasm_bg.wasm` 为 **1,816,703 字节原始大小**、**470,303 字节 gzip 大小**。

这些是 fixture 测量值，不是延迟保证。CPU、运行时、SVG 大小与复杂度、分配器/运行时版本、浏览器和优化工具链都会改变结果；测量不包含 Vite 启动、模块加载、渲染和 JSON 解析。

## 已知限制

- SVG 场景嵌套：解析器在根 `<svg>` 下最多遍历 **500 层元素**。如果在 500 层嵌套组内再放一个图形，图形会超出一层，编译器会报告不支持的特性。
- CSS 选择器链深度：对于其他方面均受支持的选择器，如果子代组合符与后代组合符的总数超过 **32 个**，编译器会报告不支持的特性。
- 时序：合成预览可能在 **120,000 帧**处截断。单条轨道在投影阶段生成超过 **20,000 个关键帧**时会返回诊断。这不是序列化输出中关键帧数量的上限。
- 诊断：相同的 SVG 和帧率会返回相同的首个错误，但错误的优先顺序由实现决定。

详情见[输入与资源边界](docs/supported-matrix.md#inputresource-boundaries)。这些限制并不意味着任意输入的编译耗时都有上限。

## 开发与验证

在仓库根目录运行与 CI 相同的验证命令：

```sh
./scripts/preflight.sh full
```

[编译器 CI](.github/workflows/ci.yml)在 Ubuntu 上运行此命令，使用 [`rust-toolchain.toml`](rust-toolchain.toml) 固定的 Rust 版本与目标。完整检查覆盖生产源码的 300 物理行上限、Rust 格式、Clippy、测试、WASM 目标检查与构建、Playground lint/类型检查/构建、依赖审计及 WASM 冒烟测试。独立的 npm 打包验证见[发布指南](docs/releasing.md)。前置条件与快速检查见[贡献指南](CONTRIBUTING.md#development-setup)，源码边界见[架构说明](docs/architecture.md)与[功能支持矩阵](docs/supported-matrix.md)。

## 项目与社区

本项目仍处于 alpha 阶段。Playground 是不发布的私有开发应用。参与项目请查阅[贡献指南](CONTRIBUTING.md)、[问题分流与维护政策](docs/maintenance.md)、[行为准则](CODE_OF_CONDUCT.md)和[安全政策](SECURITY.md)。仓库提供 [Issue 模板](.github/ISSUE_TEMPLATE/)和 [Pull Request 模板](.github/PULL_REQUEST_TEMPLATE.md)。[代理协作规则](AGENTS.md)说明代码边界与验证要求；[Cherry Studio 工程对照](docs/engineering-comparison.md)解释本项目为何保留较轻的工程配置，不代表成熟度相同。

## 许可证

MIT，详见 [LICENSE](LICENSE)。
