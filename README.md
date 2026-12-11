<div align="center">

# svg2lottie

<p><strong>Headless SVG + selected CSS animation to Lottie JSON, implemented in Rust and WebAssembly.</strong></p>

<p><a href="./README.zh-CN.md">简体中文</a> · <a href="./README.md">English</a></p>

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

`crates/wasm` exports the same operation for JavaScript. A `wasm-pack` web build produces `svg2lottie_wasm.js` and its `.wasm` companion. In a browser module, adjust the import to the generated output path:

```js
import init, { compile } from "./pkg/svg2lottie_wasm.js";

await init();
const json = compile(svgSource, 60);
```

`compile(svg, fps)` returns a JSON string or throws a JavaScript `Error` containing the native compiler diagnostic.

### npm package (local artifact)

The [package source](packages/svg2lottie/) is separate from the playground. To build and smoke-test a tarball in a clean consumer, use Node.js 22 and run this from the repository root after [development setup](CONTRIBUTING.md#development-setup) and installing the smoke-test dependencies and Chromium as described in the [release guide](docs/releasing.md):

```sh
node packages/svg2lottie/pack.mjs
```

See the [package README](packages/svg2lottie/README.md) for entry points and tested environments, and the [release guide](docs/releasing.md) for versioning and maintainer approvals. `@xuehua-s/svg2lottie` is a proposed restricted npm name; these steps do not publish the package or confirm that it can be installed from the registry.

## Playground

After [development setup](CONTRIBUTING.md#development-setup), run these commands from the repository root to build WASM, install locked playground dependencies, and start Vite:

```sh
wasm-pack build crates/wasm --target web --release --out-dir ../../playground/src/pkg -- --locked
npm --prefix playground ci --include=dev --engine-strict --no-audit
npm --prefix playground run dev
```

Open the local URL printed by Vite. The playground imports the generated package, compiles the three checked-in fixtures (`spinner`, `checkmark`, and `pulse`), and renders the resulting JSON with `lottie-web`. You can edit the SVG source and FPS, compare an isolated source SVG with the Lottie preview, replay the animation, inspect compile-time/JSON-size stats, and copy or download the JSON. The generated `playground/src/pkg/` directory is ignored by Git and must be rebuilt after a fresh checkout.

## Measured WASM smoke results

The integrated Node smoke script (`scripts/smoke-wasm.mjs`) warms each fixture with 50 calls and measures 500 synchronous `compile(svg, 60)` calls with `performance.now()`. These are historical measurements from an early alpha release build, first recorded in `e118039`, not measurements of the current build:

| Fixture | Mean per call | p95 | Calls |
| --- | ---: | ---: | ---: |
| `spinner.svg` | 0.188 ms | 0.290 ms | 500 |
| `checkmark.svg` | 0.145 ms | 0.153 ms | 500 |
| `pulse.svg` | 0.070 ms | 0.076 ms | 500 |

Environment: Apple M5 arm64, macOS 27.3, Node v26.14.0, `wasm-pack` 0.13.1, release build with the workspace optimizer settings. The generated `playground/src/pkg/svg2lottie_wasm_bg.wasm` was **1,816,703 bytes raw** and **470,303 bytes gzip-compressed** for that build.

These are fixture measurements, not latency guarantees. Results vary with CPU, runtime, SVG size/complexity, allocator/runtime versions, browser, and optimization toolchain. They exclude Vite startup, module loading, rendering, and JSON parsing.

## Known limitations

- SVG scene nesting: the parser traverses at most **500 element levels** below the root `<svg>`. A shape inside 500 nested groups is one level too deep and triggers an unsupported-feature diagnostic.
- CSS selector chain depth: an otherwise supported selector with more than **32 child or descendant combinators** returns an unsupported-feature diagnostic.
- Timing: the preview may be clipped at **120,000 composition frames**. More than **20,000 keys** during projection of a single track returns a diagnostic. This is not a cap on serialized keyframes.
- Diagnostics: the same SVG and FPS return the same first error, but error precedence is implementation-defined.

See [Input/Resource Boundaries](docs/supported-matrix.md#inputresource-boundaries) for details. These limits do not bound the compile time of arbitrary inputs.

## Development and verification

From the repository root, run the same verification command as CI:

```sh
./scripts/preflight.sh full
```

The [compiler CI workflow](.github/workflows/ci.yml) runs this on Ubuntu with the Rust version and target pinned in [`rust-toolchain.toml`](rust-toolchain.toml). Full mode checks the 300-physical-line source cap, formatting, Clippy, Rust tests, the WASM target and build, playground lint/typecheck/build, dependency audits, and the WASM smoke test. npm package verification is separate; see the [release guide](docs/releasing.md). See [Contributing](CONTRIBUTING.md#development-setup) for prerequisites and the fast check, and the [architecture guide](docs/architecture.md) and [support matrix](docs/supported-matrix.md) for compiler boundaries.

## Project and community

This is an alpha project. The playground is a private development app and is not published. See [Contributing](CONTRIBUTING.md), the [maintenance and triage policy](docs/maintenance.md), the [Code of Conduct](CODE_OF_CONDUCT.md), and the [Security Policy](SECURITY.md). The repository includes [issue templates](.github/ISSUE_TEMPLATE/) and a [pull request checklist](.github/PULL_REQUEST_TEMPLATE.md). [Agent instructions](AGENTS.md) cover source and verification rules. The [Cherry Studio comparison](docs/engineering-comparison.md) explains why the toolchain stays small; it is not a claim of comparable maturity.

## License

MIT. See [LICENSE](LICENSE).
