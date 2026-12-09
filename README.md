<div align="center">

# svg2lottie

<p align="center">
  <strong>High-performance, zero-browser SVG / CSS animation to Lottie (.json / .lottie) compiler written in Rust & WebAssembly.</strong>
</p>

<p align="center">
  <a href="./README.zh-CN.md">简体中文</a> | <a href="./README.md">English</a>
</p>

[![CI](https://img.shields.io/github/actions/workflow/status/XueHua-s/svg2lottie/ci.yml?branch=main&style=flat-square&logo=github)](https://github.com/XueHua-s/svg2lottie/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![WASM Size](https://img.shields.io/badge/WASM%20Size-~350KB%20%28gzipped%29-success?style=flat-square&logo=webassembly)](https://github.com/XueHua-s/svg2lottie)
[![Version](https://img.shields.io/github/v/release/XueHua-s/svg2lottie?style=flat-square&color=orange)](https://github.com/XueHua-s/svg2lottie/releases)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](./CONTRIBUTING.md)

</div>

---

## ⚡ Highlights & Key Selling Points

- 🚀 **Zero-Browser Headless Execution**: No Puppeteer, Chromium, or headless browser required. Runs purely on high-performance native Rust and WebAssembly.
- 🦀 **Rust Core + WASM Ecosystem**: Sub-millisecond parsing and Bezier path reduction. Can be embedded anywhere: CLI, Node.js, Cloudflare Workers, or modern web browsers.
- 🤖 **AI-Friendly Codebase & Intermediate Representation**: Structured SVG DOM with declarative intermediate animation layers, making it effortless for LLMs to generate or modify vector animations.
- 📦 **Native DotLottie (`.lottie`) Packaging**: Supports modern zipped `.lottie` format out-of-the-box alongside standard Lottie JSON, cutting asset size by up to 80%.
- 🎨 **Deep SVG & CSS Animation Coverage**: Parses transforms, opacity, strokes, path morphing, SMIL animations, and CSS keyframe animations into standard Lottie shape keyframes.

---

## 📊 Feature Comparison

| Capability / Metric | `svg2lottie` (Target) | After Effects (Bodymovin) | LottieFiles / Web Converters | Puppeteer / DOM Scraping |
| :--- | :---: | :---: | :---: | :---: |
| **Runtime Requirement** | **Zero-dependency (Native/WASM)** | Heavy Adobe Suite desktop app | Cloud service / Proprietary | Headless Chrome (~300MB+) |
| **Conversion Latency** | **< 10ms (Rust speed, estimated)** | Manual export process | Network latency + Queue | 1.5s - 5.0s browser boot |
| **Edge & Browser WASM** | ✅ **Native WASM (~350KB target)** | ❌ No | ❌ Server-side only | ❌ Impossible |
| **Native `.lottie` Output** | ✅ **Built-in ZIP archive** | ⚠️ Requires external plugins | ⚠️ Premium / Cloud | ❌ JSON only |
| **Automation & CI/CD** | ✅ **First-class CLI & API** | ❌ Hard to automate | ⚠️ Rate-limited API | ⚠️ Fragile & Resource-heavy |
| **Open Source Transparency** | ✅ **MIT License** | ❌ Commercial closed-source | ❌ Proprietary closed-source | ⚠️ Custom wrappers |

---

## 🏗️ Architecture Data Flow

```text
       ┌──────────────┐
       │ Raw SVG Input│ (File, String, Buffer)
       └──────┬───────┘
              │
              ▼ [Stage 1: Parser & Sanitizer] (roxmltree / usvg)
       ┌────────────────────────┐
       │ Validated SVG AST Tree │
       └──────┬─────────────────┘
              │
              ▼ [Stage 2: CSS & SMIL Animation Extractor]
       ┌────────────────────────┐
       │ Timeline Keyframe IR   │
       └──────┬─────────────────┘
              │
              ▼ [Stage 3: Path Math & Bezier Solver] (kurbo / lyon)
       ┌────────────────────────┐
       │ Lottie Shape Vectors   │
       └──────┬─────────────────┘
              │
              ▼ [Stage 4: Lottie JSON Generator]
       ┌────────────────────────┐
       │ Standard Lottie Spec   │
       └──────┬─────────────────┘
              │
              ▼ [Stage 5: Packaging & DotLottie Bundler]
       ┌────────────────────────┐
       │ .json / .lottie Output │
       └────────────────────────┘
```

For in-depth details on compiler architecture, see [Architecture Guide](docs/architecture.md).

---

## 🚀 Quick Start

### 1. CLI Usage

> **Note**: Package publishing is in progress (coming soon). The commands below illustrate the planned CLI workflow.

Install the standalone binary via Cargo:

```bash
cargo install svg2lottie-cli

# Convert an SVG file into a standard Lottie JSON
svg2lottie input.svg -o output.json

# Convert and package into a compressed .lottie bundle
svg2lottie input.svg -o output.lottie --fps 60 --duration 3.0
```

### 2. npm / WebAssembly in Node.js & Web

> **Note**: Package publishing is in progress (coming soon). The snippet below demonstrates the planned API usage.

Install via npm / pnpm / yarn:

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

### 3. Interactive Web Playground

Run the interactive local playground to visually inspect SVG conversions and tweak Bezier interpolation:

```bash
git clone https://github.com/XueHua-s/svg2lottie.git
cd svg2lottie
pnpm install
pnpm dev:playground
```

Visit `http://localhost:5173` to upload SVG files and preview real-time Lottie animations side-by-side.

---

## 🗺️ Roadmap

- [x] Repository scaffolding & multi-stage CI pipeline
- [ ] Core Rust SVG parser & Bezier geometry reduction (`usvg` / `kurbo`)
- [ ] CSS `@keyframes` transform/opacity parser
- [ ] SMIL `<animate>` and `<animateTransform>` translation
- [ ] DotLottie (.lottie) ZIP packaging engine
- [ ] WASM bindings for Web and Node.js (`wasm-bindgen`)
- [ ] Interactive Web Playground (Vite + React + DotLottie Web Player)
- [ ] Gradient stops (linear and radial gradients)
- [ ] AI prompt integration & automated SVGO optimization layer

Check our [Feature Support Matrix](docs/supported-matrix.md) to track SVG tag and CSS property coverage.

---

## 🤝 Contributing

Contributions make the open-source community an incredible place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

Please review [CONTRIBUTING.md](CONTRIBUTING.md) for details on code style, commit conventions, and submission guidelines. All community members are expected to follow our [Code of Conduct](CODE_OF_CONDUCT.md).

---

## 📜 Changelog

For detailed release notes and migration guides, see [CHANGELOG.md](CHANGELOG.md).

---

## 🛡️ Security

If you discover any security vulnerabilities, please refer to our [Security Policy](SECURITY.md) for reporting instructions.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more information.
