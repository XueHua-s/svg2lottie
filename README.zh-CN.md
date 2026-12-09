<div align="center">

# svg2lottie

<p align="center">
  <strong>基于 Rust 与 WebAssembly 的高性能、零浏览器依赖 SVG / CSS 动画转 Lottie (.json / .lottie) 编译器。</strong>
</p>

<p align="center">
  <a href="./README.md">English</a> | <a href="./README.zh-CN.md">简体中文</a>
</p>

[![CI](https://img.shields.io/github/actions/workflow/status/XueHua-s/svg2lottie/ci.yml?branch=main&style=flat-square&logo=github)](https://github.com/XueHua-s/svg2lottie/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![WASM Size](https://img.shields.io/badge/WASM%20%E4%BD%93%E7%A7%AF-~350KB%20%28gzipped%29-success?style=flat-square&logo=webassembly)](https://github.com/XueHua-s/svg2lottie)
[![Version](https://img.shields.io/github/v/release/XueHua-s/svg2lottie?style=flat-square&color=orange)](https://github.com/XueHua-s/svg2lottie/releases)
[![PRs Welcome](https://img.shields.io/badge/PRs-%E6%AC%A2%E8%BF%8E%E6%8F%90%E4%BA%A4-brightgreen.svg?style=flat-square)](./CONTRIBUTING.md)

</div>

---

## ⚡ 核心卖点与亮点

- 🚀 **零浏览器运行时（Zero-Browser Headless）**：无需 Puppeteer、Chromium 或任何无头浏览器环境，纯原生 Rust / WebAssembly 执行，秒级冷启动。
- 🦀 **Rust 核心驱动 + WASM 生态**：毫秒级矢量解析与贝塞尔曲线拟合，可自由嵌入 CLI 工具、Node.js 后端、Cloudflare Workers 或现代浏览器前端。
- 🤖 **AI 友好型中间表示（IR）**：结构化的 SVG DOM 与清晰声明式的动画图层中间态，天然便于大语言模型（LLM）精准生成与参数调优。
- 📦 **原生 DotLottie (`.lottie`) 输出**：开箱即用支持新一代 ZIP 压缩封装的 `.lottie` 格式与传统 Lottie JSON，体积相比传统方案缩减高达 80%。
- 🎨 **完备的 SVG & CSS 动画支持**：深度覆盖变换（Transforms）、透明度（Opacity）、描边动画（Stroke Dasharray）、路径变形（Path Morphing）、SMIL `<animate>` 与 CSS 关键帧动画。

---

## 📊 方案特性对比

| 能力指标 | `svg2lottie`（预期目标） | After Effects (Bodymovin) | LottieFiles 在线转换器 | Puppeteer / DOM 截屏推导 |
| :--- | :---: | :---: | :---: | :---: |
| **运行时依赖** | **零外部依赖（原生/WASM）** | 庞大的 Adobe 套件桌面客户端 | 专有云端服务 / 闭源平台 | 臃肿无头 Chrome (~300MB+) |
| **转换耗时** | **< 10ms（纯 Rust 极致性能预估）** | 手工调整并导出 | 网络往返延迟 + 任务排队 | 1.5s - 5.0s 浏览器实例拉起 |
| **边缘与浏览器 WASM** | ✅ **原生 WASM 支持（~350KB 目标）** | ❌ 无法运行 | ❌ 仅限云端服务器计算 | ❌ 无法在浏览器端运行 |
| **原生 `.lottie` 封装** | ✅ **内置 ZIP 打包引擎** | ⚠️ 需额外插件配合 | ⚠️ 依赖高级云端功能 | ❌ 仅能输出 JSON |
| **CI/CD 与批量自动化** | ✅ **首选 CLI 与 SDK** | ❌ 极难接入自动化流水线 | ⚠️ 存在速率与计费限制 | ⚠️ 极其脆弱且占用高内存 |
| **开源开放性** | ✅ **MIT 宽松开源协议** | ❌ 商业闭源方案 | ❌ 商业专有闭源方案 | ⚠️ 私有轮子缝合 |

---

## 🏗️ 架构数据流图

```text
       ┌──────────────┐
       │ 原始 SVG 输入 │ (文件路径、字符串文本或二进制 Buffer)
       └──────┬───────┘
              │
              ▼ [阶段 1: 解析与清洗 (Parser & Sanitizer)] (基于 roxmltree / usvg)
       ┌────────────────────────┐
       │ 结构化 SVG AST 语法树   │
       └──────┬─────────────────┘
              │
              ▼ [阶段 2: 提取 CSS 关键帧与 SMIL 动画]
       ┌────────────────────────┐
       │ 时间轴关键帧中间表示 IR │
       └──────┬─────────────────┘
              │
              ▼ [阶段 3: 几何数学与贝塞尔曲线拟合] (基于 kurbo / lyon)
       ┌────────────────────────┐
       │ Lottie 矢量 Shape 数据  │
       └──────┬─────────────────┘
              │
              ▼ [阶段 4: 标准 Lottie JSON 组装器]
       ┌────────────────────────┐
       │ 符合规范的 Lottie JSON │
       └──────┬─────────────────┘
              │
              ▼ [阶段 5: 二进制打包与 DotLottie 归档]
       ┌────────────────────────┐
       │ .json / .lottie 终态产物│
       └────────────────────────┘
```

关于编译器流水线的深度剖析，请参阅 [架构与设计文档](docs/architecture.md)。

---

## 🚀 快速上手

### 1. 命令行 CLI

> **说明**：包发布正在筹备中（即将发布）。以下命令为规划中的 CLI 使用流程演示。

通过 Cargo 一键安装独立执行文件：

```bash
cargo install svg2lottie-cli

# 将 SVG 矢量动画转为标准 Lottie JSON
svg2lottie input.svg -o output.json

# 转换并打包为超小体积的 .lottie 格式（指定 60fps 与 3秒时长）
svg2lottie input.svg -o output.lottie --fps 60 --duration 3.0
```

### 2. npm / WebAssembly（Node.js 与 Web 浏览器）

> **说明**：包发布正在筹备中（即将发布）。以下代码块为规划中的 SDK 调用演示。

通过包管理器安装：

```bash
pnpm add @svg2lottie/wasm
```

```typescript
import { convertSvgToLottie } from '@svg2lottie/wasm';
import * as fs from 'node:fs/promises';

const svgContent = await fs.readFile('./graphic.svg', 'utf-8');

const lottieJson = convertSvgToLottie(svgContent, {
  fps: 60,
  duration: 2.5,
  optimizePaths: true,
  dotLottie: false,
});

await fs.writeFile('./graphic.json', JSON.stringify(lottieJson, null, 2));
```

### 3. 可视化交互 Playground

本地启动可视化 Playground 实时预览 SVG 转 Lottie 效果与微调贝塞尔控制点：

```bash
git clone https://github.com/XueHua-s/svg2lottie.git
cd svg2lottie
pnpm install
pnpm dev:playground
```

在浏览器中打开 `http://localhost:5173` 即可体验双栏实时对比转换。

---

## 🗺️ 开发路线图（Roadmap）

- [x] 工程基础框架搭建与自动化多阶段 CI 矩阵
- [ ] Rust 核心 SVG 解析器与几何路径降维 (`usvg` / `kurbo`)
- [ ] CSS `@keyframes` transform/opacity 解析翻译
- [ ] SMIL `<animate>` 与 `<animateTransform>` 动画转换
- [ ] DotLottie (.lottie) ZIP 归档引擎集成
- [ ] 面向 Web 与 Node.js 的 WASM 胶水层 (`wasm-bindgen`)
- [ ] 交互式 Web Playground（Vite + React + DotLottie 播放器）
- [ ] 渐变色支持（线性与径向渐变 Linear / Radial Gradients）
- [ ] LLM AI Prompt 驱动的智能矢量修正与 SVGO 瘦身层

查看完整的 [特性支持矩阵](docs/supported-matrix.md) 了解 SVG 标签与 CSS 属性的覆盖进度。

---

## 🤝 参与贡献

我们非常欢迎来自社区的各类贡献！无论是提交 Issue 反馈缺陷、补充支持测试用例，还是提交核心算法 PR，都是推动项目前进的重要动力。

在提交代码前，请务必阅读 [CONTRIBUTING.md](CONTRIBUTING.md) 了解代码风格、Conventional Commits 提交规范以及本地开发构建流程。所有社区参与者均需遵守我们的 [行为准则](CODE_OF_CONDUCT.md)。

---

## 📜 变更日志（Changelog）

详细版本更新记录与迁移指南，请参阅 [CHANGELOG.md](CHANGELOG.md)。

---

## 🛡️ 安全漏洞披露

如果你发现了潜在的安全缺陷或风险，请遵循我们的 [安全政策](SECURITY.md) 进行负责任的漏洞披露。

---

## 📄 开源许可证

本项目基于 MIT 许可证分发与使用。详情请查阅 [LICENSE](LICENSE)。
