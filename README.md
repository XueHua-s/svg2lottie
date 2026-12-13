<div align="center">

<img src="./docs/assets/icon.svg" width="112" height="112" alt="svg2lottie logo">

# svg2lottie

<p><strong>Convert animated SVG and CSS keyframes to Lottie JSON in Node.js or the browser.</strong></p>

<p><strong><a href="https://svg2lottie.pages.dev/">Try the converter</a></strong> · <a href="https://www.npmjs.com/package/svg2lottie">npm package</a> · <a href="https://svg2lottie.pages.dev/react-native/">React Native &amp; Expo</a> · <a href="./skills/svg-to-lottie/SKILL.md">Agent skill</a> · <a href="./docs/supported-matrix.md">Supported features</a></p>

<p><a href="./README.zh-CN.md">简体中文</a> · <a href="./README.md">English</a></p>

[![npm version](https://img.shields.io/npm/v/svg2lottie?style=flat-square&logo=npm)](https://www.npmjs.com/package/svg2lottie)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![WASM](https://img.shields.io/badge/WebAssembly-supported-654FF0?style=flat-square&logo=webassembly)](crates/wasm)

</div>

---

## SVG to Lottie for web and mobile apps

`svg2lottie` compiles SVG shapes and embedded CSS `@keyframes` to Lottie v5 JSON. Keep a spinner, success checkmark or status pulse in an editable SVG file. You or a coding agent can change the timing in CSS and regenerate the animation without hand-editing Lottie keyframes. The Rust compiler runs locally through WebAssembly.

| Goal | Where to start |
| --- | --- |
| Convert an SVG animation to Lottie online | [Live editor](https://svg2lottie.pages.dev/) with timeline preview and JSON download |
| Start from an animated icon or app interaction | [Ten editable SVG and Lottie examples](https://svg2lottie.pages.dev/examples/) with AI prompts |
| Build an asset for React Native or Expo | [Node.js build script and LottieView component](examples/react-native/) |
| Generate animation with an AI coding agent | [Agent skill](skills/svg-to-lottie/SKILL.md) and [plain-text API and examples](https://svg2lottie.pages.dev/llms-full.txt) |
| Integrate the converter into a web app or build tool | [Node.js and Vite API](#npm-package) |

Use paths, basic shapes, solid colors, transforms, opacity and stroke offsets. Some unsupported elements are skipped, so check the preview and [support matrix](docs/supported-matrix.md). Playback, CLI commands and DotLottie packaging are outside the compiler.

## Animation gallery

Try a [payment confirmation](https://svg2lottie.pages.dev/#payment), [typing indicator](https://svg2lottie.pages.dev/#typing) or [audio waveform](https://svg2lottie.pages.dev/#equalizer). Each example pairs editable SVG and CSS with a 60 fps Lottie JSON download. [Browse the source files](examples/) or read the [JSON catalog](https://svg2lottie.pages.dev/examples/catalog.json) for the playback mode, timing, dimensions and editing prompts.

## React Native and Expo with AI-assisted animation

Try this request with a coding agent using [pulse.svg](fixtures/pulse.svg).

> Slow the pulse to 900 ms in each direction. Keep the center and opacity range. Use svg2lottie at 60 fps to regenerate the JSON, then verify a 108-frame loop.

The [original animation](https://svg2lottie.pages.dev/#pulse) takes 650 ms in each direction, or 78 frames. Compare the [SVG source](https://svg2lottie.pages.dev/examples/pulse.svg) with the [generated JSON](https://svg2lottie.pages.dev/examples/pulse.json). Run the compiler in Node.js before bundling. The mobile app loads the JSON with `lottie-react-native` and leaves WASM out of the bundle. [Follow the React Native guide](https://svg2lottie.pages.dev/react-native/).

**Upgrading to 0.2.0 for Android?** Regenerate older JSON assets from the SVG. Preserve the emitted field order so the native player sees the shape type before its path data. See [playback checks and compatibility](docs/mobile-playback.md).

To give a compatible agent this workflow, review the [optional skill](skills/svg-to-lottie/SKILL.md) and install it in your project with `npx skills add XueHua-s/svg2lottie --skill svg-to-lottie`. Tools with web access can also read the [documentation index](https://svg2lottie.pages.dev/llms.txt).

## Try it online

Open **[https://svg2lottie.pages.dev/](https://svg2lottie.pages.dev/)**. Try the [animated rocket](fixtures/rocket.svg) or drop in your own SVG. Change the frame rate, scrub the timeline and download the JSON. Your SVG stays on your device.

[![SVG editor and live Lottie preview with the animated rocket](app/public/converter.png)](https://svg2lottie.pages.dev/)

## Quick start

To use the [published npm package](https://www.npmjs.com/package/svg2lottie), run `npm install svg2lottie` and try the [ESM example](#npm-package). The package includes WebAssembly and TypeScript declarations.

Use Node.js 24 for development. To run just the [Astro + React website](app/README.md), use `npm ci --ignore-scripts` and `npm run dev:app`. The local compiler playground additionally requires rustup and wasm-pack 0.13.1. After [development setup](CONTRIBUTING.md#development-setup), run from the repository root.

```sh
npm ci --include=dev --ignore-scripts
npm run dev
```

Open the printed local URL, select **Project icon**, and click **Download JSON**. This converts [the animated logo](docs/assets/icon.svg) at 60 FPS. Try [pulse.svg](fixtures/pulse.svg) for a smaller example. A Rust-only checkout can run `cargo test --locked -p svg2lottie-core --test integration` without Node.js.

## API

### Rust

Use the string API when you only need the animation.

```rust
use svg2lottie_core::{compile_svg_to_lottie, CompileError};

fn main() -> Result<(), CompileError> {
    let svg = r#"<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>"#;
    let json = compile_svg_to_lottie(svg, 60.0)?;
    println!("{json}");
    Ok(())
}
```

`svg` is an SVG string. `fps` must be finite and positive. The result is a JSON string; errors include invalid SVG/CSS, invalid timing, unsupported features, and serialization failures. Use a local path dependency for the Rust crate from a checkout.

```toml
[dependencies]
svg2lottie-core = { path = "crates/core" }
```

For optional warnings, use `svg2lottie_core::compile_svg_with_diagnostics`. It returns a `Compilation` with `json`, `warnings` and `omitted_warnings`.

### WebAssembly

`crates/wasm` exports the same operation for JavaScript. A `wasm-pack` web build produces `svg2lottie_wasm.js` and its `.wasm` companion. In a browser module, adjust the import to the generated output path:

```js
import init, { compile } from "./pkg/svg2lottie_wasm.js";

await init();
const json = compile('<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>', 60);
```

`compile(svg, fps)` returns a JSON string or throws a JavaScript `Error` containing the native compiler diagnostic.

### npm package

Install the latest release in an ESM project.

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

Node.js 22+ and Vite browser builds share this interface. Concurrent callers share initialization. After a failed load, call `init()` again. See the [package README](packages/svg2lottie/README.md) for a CSS animation example. To test a local build, follow the [no-publish verification guide](docs/releasing.md#pack-and-test-without-credentials).

### Detect skipped elements

Use `compileWithDiagnostics` to review a mixed SVG before exporting it.

```js
import init, { compileWithDiagnostics } from 'svg2lottie';

await init();
const source = '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="8"/><text>Pay</text></svg>';
const { json, warnings, omittedWarnings } = compileWithDiagnostics(source, 60);
console.log(warnings[0].element, omittedWarnings); // text 0
console.log(JSON.parse(json).layers.length); // 1
```

The npm API returns the same JSON string as `compile` plus the first 32 skipped
scene elements and a count of additional warnings. Each warning has a
`skipped-element` code, a tag name and one-based `line` and `column`. This
includes empty geometry. Definitions, metadata, styles and ignored CSS
declarations are outside this check. Conversion errors still throw.

## Playground

The [quick start](#quick-start) builds the browser entry into the ignored `packages/svg2lottie/pkg/` directory and starts Vite. Rebuild with `npm run build:lib` after editing the compiler. Edit the source and FPS, compare SVG and Lottie, replay, copy or download the JSON. Templates include spinner, checkmark, pulse and the project icon.

The Lottie preview loops. If the source animation plays once, use **Replay** to restart both previews. The compiler skips some unsupported inputs such as text and referenced symbols. It can produce an empty or partial animation. The playground disables export when there are no shape paths, including inside precompositions. Check the preview and [support matrix](docs/supported-matrix.md) for mixed content.

## Measured WASM smoke results

The integrated Node smoke script (`scripts/smoke-wasm.ts`) warms each fixture with 50 calls and measures 500 synchronous `compile(svg, 60)` calls with `performance.now()`. The following run used the 0.2.0 release build on 13 December 2026.

| Fixture | Mean per call | p95 | Calls |
| --- | ---: | ---: | ---: |
| `spinner.svg` | 0.341 ms | 0.546 ms | 500 |
| `checkmark.svg` | 0.315 ms | 0.431 ms | 500 |
| `pulse.svg` | 0.161 ms | 0.239 ms | 500 |

This run used an Apple M5 arm64, macOS 27.3, Node v24.18.1, `wasm-pack` 0.13.1 and the workspace release settings. The WASM binary was **1,865,903 bytes raw** and **479,946 bytes gzip-compressed** for that build.

Results vary with CPU, runtime, SVG size/complexity, allocator/runtime versions, browser, and optimization toolchain. They exclude Vite startup, module loading, rendering, and JSON parsing.

## Known limitations

- SVG scene nesting: the parser traverses at most **500 element levels** below the root `<svg>`. A shape inside 500 nested groups is one level too deep and triggers an unsupported-feature diagnostic.
- CSS selector chain depth: an otherwise supported selector with more than **32 child or descendant combinators** returns an unsupported-feature diagnostic.
- Timing: the preview may be clipped at **120,000 composition frames**. More than **20,000 keys** during projection of a single track returns a diagnostic. This is not a cap on serialized keyframes.
- Diagnostics: the same SVG and FPS return the same first error, but error precedence is implementation-defined.

See [Input/Resource Boundaries](docs/supported-matrix.md#inputresource-boundaries) for details. These limits do not bound the compile time of arbitrary inputs.

## Development and verification

After [development setup](CONTRIBUTING.md#development-setup), run `./scripts/preflight.sh fast` for a quick check and `./scripts/preflight.sh full` for the complete compiler and playground checks. The latter tests the unpacked Rust crate and compares rendered frames in Chromium. Run `npm run pack:verify` separately for the npm tarball.

[GitHub Actions](.github/workflows/npm.yml) runs the [compiler checks](.github/workflows/ci.yml) and shares one WASM build across browser and package tests. A version increase on `main` triggers public npm publication after the compiler and package checks pass, followed by public installs on Node.js 22 and 24. See [architecture](docs/architecture.md) and the [release guide](docs/releasing.md).

## Project and community

The [development roadmap](docs/roadmap.md) covers mobile playback verification, diagnostics and how we select new examples.

The playground is a local development app. See [Contributing](CONTRIBUTING.md), the [maintenance and triage policy](docs/maintenance.md), the [Code of Conduct](CODE_OF_CONDUCT.md), and the [Security Policy](SECURITY.md). The repository includes [issue templates](.github/ISSUE_TEMPLATE/) and a [pull request checklist](.github/PULL_REQUEST_TEMPLATE.md). [Agent instructions](AGENTS.md) cover source and verification rules. The [Cherry Studio comparison](docs/engineering-comparison.md) explains why the toolchain stays small; it is not a claim of comparable maturity.

## License

MIT. See [LICENSE](LICENSE).
