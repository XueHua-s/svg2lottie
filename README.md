<div align="center">

# svg2lottie

<p><strong>Headless SVG + selected CSS animation to Lottie JSON, implemented in Rust and WebAssembly.</strong></p>

<p><a href="./README.zh-CN.md">简体中文</a> · <a href="./README.md">English</a></p>

[![CI](https://img.shields.io/github/actions/workflow/status/XueHua-s/svg2lottie/ci.yml?branch=main&style=flat-square&logo=github)](https://github.com/XueHua-s/svg2lottie/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![WASM](https://img.shields.io/badge/WebAssembly-supported-654FF0?style=flat-square&logo=webassembly)](crates/wasm)

</div>

---

## What it is

`svg2lottie` is a small, browser-independent compiler for the SVG subset documented in the [support matrix](docs/supported-matrix.md). It parses SVG/XML and embedded CSS into an intermediate representation, resolves supported animation timing, lowers geometry to Lottie shape paths, and emits Lottie v5 JSON. The same core is exposed to JavaScript through WebAssembly.

This repository is an **alpha library**, not a complete SVG renderer. It does not provide a command-line binary, browser DOM emulation, or `.lottie`/DotLottie packaging. Unsupported constructs fail with a diagnostic or are skipped according to the documented matrix; they are not silently guaranteed to match browser rendering.

## API

### Rust

The core crate exposes one compiler entry point:

```rust
use svg2lottie_core::{compile_svg_to_lottie, CompileError};

let lottie_json: Result<String, CompileError> =
    compile_svg_to_lottie(svg_source, 60.0);
```

`svg_source` is an SVG string. `fps` must be finite and positive. The result is a JSON string; errors include invalid SVG/CSS, invalid timing, unsupported features, and serialization failures. Add the workspace crate from a checkout with a path dependency while the project is alpha:

```toml
[dependencies]
svg2lottie-core = { path = "crates/core" }
```

### WebAssembly

`crates/wasm` exports the same operation for JavaScript. A `wasm-pack` web build produces `svg2lottie_wasm.js` and its `.wasm` companion:

```js
import init, { compile } from "./pkg/svg2lottie_wasm.js";

await init();
const json = compile(svgSource, 60);
```

`compile(svg, fps)` returns a JSON string or throws a JavaScript `Error` containing the native compiler diagnostic.

## Playground

From the repository root, this single command builds the WASM package, installs the locked playground dependencies, and starts Vite:

```sh
wasm-pack build crates/wasm --target web --release --out-dir ../../playground/src/pkg && npm --prefix playground ci && npm --prefix playground run dev
```

Open the local URL printed by Vite. The playground imports the generated package, compiles the three checked-in fixtures (`spinner`, `checkmark`, and `pulse`), and renders the resulting JSON with `lottie-web`. The generated `playground/src/pkg/` directory is ignored by Git and must be rebuilt after a fresh checkout.

## Measured WASM smoke results

The integrated Node smoke script (`scripts/smoke-wasm.mjs`) warms each fixture with 50 calls and measures 500 synchronous `compile(svg, 60)` calls with `performance.now()`. The following are means from the release package used for the alpha integration run:

| Fixture | Mean per call | p95 | Calls |
| --- | ---: | ---: | ---: |
| `spinner.svg` | 0.188 ms | 0.290 ms | 500 |
| `checkmark.svg` | 0.145 ms | 0.153 ms | 500 |
| `pulse.svg` | 0.070 ms | 0.076 ms | 500 |

Environment: Apple M5 arm64, macOS 27.3, Node v26.14.0, `wasm-pack` 0.13.1, release build with the workspace optimizer settings. The generated `playground/src/pkg/svg2lottie_wasm_bg.wasm` was **1,816,703 bytes raw** and **470,303 bytes gzip-compressed** for that build.

These are fixture measurements, not latency guarantees. Results vary with CPU, runtime, SVG size/complexity, allocator/runtime versions, browser, and optimization toolchain. They exclude Vite startup, module loading, rendering, and JSON parsing. The compiler also enforces timeline projection limits (120,000 frames and 20,000 generated keyframes per track); it is not a promise of bounded time for arbitrary input.

## Development and verification

```sh
cargo fmt --all --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo test --workspace --all-features
cargo check --workspace --target wasm32-unknown-unknown
wasm-pack build crates/wasm --target web --release --out-dir ../../playground/src/pkg
npm --prefix playground ci
npm --prefix playground run build
node scripts/smoke-wasm.mjs
```

The CI workflow runs these checks on Ubuntu with the stable Rust toolchain, `wasm32-unknown-unknown`, Cargo caching, the release `wasm-pack` build, and the locked npm install. See [the architecture guide](docs/architecture.md) for the actual compiler stages and [the support matrix](docs/supported-matrix.md) for boundaries.

## Project and community

This is an alpha project. The playground is a private npm application for development and is not a published compiler package. For development prerequisites, verified commands, fixture locations, and pull request guidance, see [Contributing](CONTRIBUTING.md). See the [Code of Conduct](CODE_OF_CONDUCT.md), [Security Policy](SECURITY.md), [issue templates](.github/ISSUE_TEMPLATE/), and [pull request template](.github/PULL_REQUEST_TEMPLATE.md) for community and reporting processes.

## License

MIT. See [LICENSE](LICENSE).
