<div align="center">

<img src="./docs/assets/icon.svg" width="112" height="112" alt="svg2lottie logo">

# svg2lottie

<p><strong>Compile animated SVG + CSS <code>@keyframes</code> into deterministic Lottie v5 JSON (Rust + WebAssembly) — built for AI coding agents, web, React Native &amp; Expo.</strong></p>

<p>Stop hand-editing or letting LLMs hallucinate raw Lottie JSON. Keep spinners, checkmarks, and micro-interactions in readable SVG + CSS, tweak timing in seconds, and compile locally.</p>

<p><strong><a href="https://svg2lottie.pages.dev/">Try the live converter</a></strong> · <a href="https://svg2lottie.pages.dev/examples/">Examples</a> (<a href="https://svg2lottie.pages.dev/zh/examples/">中文动画示例库</a>) · <a href="https://www.npmjs.com/package/svg2lottie">npm package</a> · <a href="https://svg2lottie.pages.dev/react-native/">React Native &amp; Expo</a> · <a href="./skills/svg-to-lottie/SKILL.md">Agent skill</a> · <a href="./docs/supported-matrix.md">Supported features</a> · <a href="https://github.com/XueHua-s/svg2lottie/discussions">Discussions</a></p>

<p><a href="./README.zh-CN.md">简体中文</a> · <a href="./README.md">English</a> · Website: <a href="https://svg2lottie.pages.dev/">EN</a> · <a href="https://svg2lottie.pages.dev/zh/">中文</a> · <a href="https://svg2lottie.pages.dev/ja/">日本語</a> · <a href="https://svg2lottie.pages.dev/ko/">한국어</a> · <a href="https://svg2lottie.pages.dev/es/">Español</a> · <a href="https://svg2lottie.pages.dev/fr/">Français</a> · <a href="https://svg2lottie.pages.dev/de/">Deutsch</a> · <a href="https://svg2lottie.pages.dev/pt/">Português</a></p>

[![npm version](https://img.shields.io/npm/v/svg2lottie?style=flat-square&logo=npm)](https://www.npmjs.com/package/svg2lottie)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![WASM](https://img.shields.io/badge/WebAssembly-supported-654FF0?style=flat-square&logo=webassembly)](crates/wasm)
[![Good first issues](https://img.shields.io/github/issues/XueHua-s/svg2lottie/good%20first%20issue?style=flat-square&label=good%20first%20issues&color=7c3aed)](https://github.com/XueHua-s/svg2lottie/labels/good%20first%20issue)

<br>

<a href="https://svg2lottie.pages.dev/">
  <img src="./docs/assets/demo.gif" width="880" alt="Animated demo of svg2lottie compiling SVG and CSS keyframes into live 60 fps Lottie playback in the browser">
</a>

</div>

---

## SVG to Lottie: why SVG + CSS keyframes instead of raw Lottie JSON?

`svg2lottie` compiles SVG shapes and embedded CSS `@keyframes` into compact Lottie v5 JSON using a local Rust + WebAssembly compiler. Keep your motion in editable source files that both developers and AI coding agents can read, review in Git, and regenerate deterministically.

| Criterion | `svg2lottie` (SVG + CSS `@keyframes`) | Raw Lottie JSON (manual / LLM) | After Effects + Bodymovin |
| --- | --- | --- | --- |
| **AI coding agent edits** | Reliable: agents edit clean SVG + CSS and recompile exact keyframes | Fragile: deeply nested keyframe arrays and Bézier tangents are easy to hallucinate | Binary `.aep` projects cannot be edited directly by coding agents |
| **Git diffs & reviews** | Tiny, human-readable diffs (e.g. `650ms` → `900ms`) | Large numeric JSON diffs that are hard to audit | Opaque project files plus exported JSON blobs |
| **Build & privacy** | Local Rust + WASM in Node.js 22+ or browser Web Worker; zero uploads | No build step, but every timing change needs manual frame math | Desktop Creative Cloud license and plugin export step |
| **Target players** | Standard Lottie v5 JSON for `lottie-web`, `lottie-react-native` & Expo (no WASM in mobile bundles) | Standard Lottie JSON if valid per target player | Full Lottie feature set beyond the CSS animation subset |

| Goal | Where to start |
| --- | --- |
| Convert SVG + CSS animation to Lottie online | [Live browser converter](https://svg2lottie.pages.dev/) in 8 languages (English, 简体中文, 日本語, 한국어, Español, Français, Deutsch, Português) with timeline scrubbing, diagnostics, and JSON download |
| Start from an animated icon or app interaction | [100 editable SVG and Lottie examples](https://svg2lottie.pages.dev/examples/) ([中文动画示例库](https://svg2lottie.pages.dev/zh/examples/)) with instant search, category & backdrop filters, and copyable AI prompts |
| Build an asset for React Native or Expo | [Node.js build script and LottieView component](examples/react-native/) (`lottie-react-native`) |
| Check Android & iOS playback and 0.2.0 migration | [Native playback matrix](docs/mobile-playback.md) (`lottie-android`, `lottie-ios`) |
| Give Claude, Codex, or Cursor this workflow | [Agent skill](skills/svg-to-lottie/SKILL.md) and [plain-text API, comparison & FAQ](https://svg2lottie.pages.dev/llms-full.txt) |
| Integrate into a Node.js build, CLI, or Vite web app | [npm package ESM API](#npm-package) (`lottie-web` compatible) and [`npx svg2lottie` CLI](#cli) (`0.3+`) |

Supported inputs include `<path>`, basic shapes, solid colors, transforms, opacity, and `stroke-dashoffset` keyframes. Unsupported elements such as `<text>` and `<use>` are skipped (inspect them with [`compileWithDiagnostics`](#detect-skipped-elements) and the [support matrix](docs/supported-matrix.md)). Playback and DotLottie (`.lottie`) packaging are outside the compiler.

## Animation gallery

Explore **100 editable SVG and Lottie examples** across four balanced categories (25 loaders, 25 animated icons, 25 micro-interactions, and 25 status indicators) in the [English animation gallery](https://svg2lottie.pages.dev/examples/) or the [中文动画示例库](https://svg2lottie.pages.dev/zh/examples/) — with instant search, category and playback filters, and a light/dark preview canvas toggle. Try an [orbital loader](https://svg2lottie.pages.dev/#orbit), [AI sparkles](https://svg2lottie.pages.dev/#sparkles), [payment confirmation](https://svg2lottie.pages.dev/#payment), [typing indicator](https://svg2lottie.pages.dev/#typing), [connection restored](https://svg2lottie.pages.dev/#reconnect), [security lock](https://svg2lottie.pages.dev/#lock), or [audio waveform](https://svg2lottie.pages.dev/#equalizer). Each example pairs editable SVG and CSS with a 60 fps Lottie JSON download. [Browse the source files](examples/) or read the [JSON catalog](https://svg2lottie.pages.dev/examples/catalog.json) for categories, playback mode, timing, dimensions, and 8-language editing prompts.

## React Native and Expo with AI-assisted animation

Try this prompt with a coding agent using [pulse.svg](fixtures/pulse.svg):

> Slow the pulse to 900 ms in each direction. Keep the center and opacity range. Use svg2lottie at 60 fps to regenerate the JSON, then verify a 108-frame loop.

The [original animation](https://svg2lottie.pages.dev/#pulse) takes 650 ms in each direction, or 78 frames. Compare the [SVG source](https://svg2lottie.pages.dev/examples/pulse.svg) with the [generated JSON](https://svg2lottie.pages.dev/examples/pulse.json). Run the compiler in Node.js before Metro bundles the app — the mobile app loads plain JSON with `lottie-react-native` and leaves WASM out of the bundle. [Follow the React Native guide](https://svg2lottie.pages.dev/react-native/).

**Upgrading from 0.1.x for Android?** Regenerate older JSON assets from the SVG with 0.2.0 or newer. Preserve the emitted field order so the native player sees the shape type before its path data. See [playback checks and compatibility](docs/mobile-playback.md).

To install this workflow in compatible coding agents, review the [optional skill](skills/svg-to-lottie/SKILL.md) and run:

```sh
npx skills add XueHua-s/svg2lottie --skill svg-to-lottie
```

Tools with web access can also read the [documentation index](https://svg2lottie.pages.dev/llms.txt) or [full plain-text reference](https://svg2lottie.pages.dev/llms-full.txt).

## Try it online

Open **[https://svg2lottie.pages.dev/](https://svg2lottie.pages.dev/)** to try the [animated rocket](fixtures/rocket.svg), [checkmark](fixtures/checkmark.svg), or drop in your own SVG. Change FPS, inspect skipped-element warnings, scrub the timeline, and download JSON. Everything runs locally in a browser Web Worker — your SVG never leaves your device.

## Quick start

To use the [published npm package](https://www.npmjs.com/package/svg2lottie) right now, run `npx svg2lottie pulse.svg -o pulse.json` via the [CLI](#cli) or `npm install svg2lottie` for the [ESM API](#npm-package). The package includes its WebAssembly binary, CLI binary, and TypeScript declarations with zero runtime npm dependencies.

Use Node.js 24 for local repository development. To run just the [Astro + React website](app/README.md), use `npm ci --ignore-scripts` and `npm run dev:app`. The local compiler playground additionally requires `rustup` and `wasm-pack 0.13.1`. After [development setup](CONTRIBUTING.md#development-setup), run from the repository root:

```sh
npm ci --include=dev --ignore-scripts
npm run dev
```

Open the printed local URL, select **Project icon**, and click **Download JSON**. This converts [the animated logo](docs/assets/icon.svg) at 60 FPS. Try [pulse.svg](fixtures/pulse.svg) for a smaller example. A Rust-only checkout can run `cargo test --locked -p svg2lottie-core --test integration` without Node.js.

## API

### npm package

Install the latest release in a Node.js 22+ or Vite ESM project:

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

Use `compileWithDiagnostics` to review a mixed SVG before exporting it:

```js
import init, { compileWithDiagnostics } from "svg2lottie";

await init();
const source = '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="8"/><text>Pay</text></svg>';
const { json, warnings, omittedWarnings } = compileWithDiagnostics(source, 60);
console.log(warnings[0].element, omittedWarnings); // text 0
console.log(JSON.parse(json).layers.length); // 1
```

The npm API returns the same JSON string as `compile` plus the first 32 skipped scene elements and a count of additional warnings. Each warning has a `skipped-element` code, a tag name, and one-based `line` and `column`. This includes empty geometry. Definitions, metadata, styles, and ignored CSS declarations are outside this check. Conversion errors still throw.

### CLI

`svg2lottie` (`0.3.0+`) ships a zero-dependency Node.js 22+ CLI (`svg2lottie` / `npx svg2lottie`):

```sh
svg2lottie <input.svg|-> [-o|--output <output.json>] [--fps <number>] [--diagnostics] [--strict] [-h|--help] [-v|--version]
```

```sh
# Compile a file to JSON at 60 fps
npx svg2lottie pulse.svg -o pulse.json --fps 60

# Read from stdin, emit pure Lottie JSON to stdout, and print warnings to stderr
cat icon.svg | npx svg2lottie - --diagnostics > icon.json

# Fail the build (exit 1, no output written) if any elements are skipped
npx svg2lottie icon.svg -o icon.json --strict
```

- **Input / output:** accepts a file path or `-` for `stdin`; writes pure Lottie JSON to `-o`/`--output <path>` or `stdout` by default (`-` also writes to `stdout`).
- **Diagnostics:** `--diagnostics` and `--strict` write skipped-element warnings to `stderr` so `stdout` stays valid JSON.
- **Exit codes:** `0` on success, `1` on compile, I/O, or `--strict` warning failure, and `2` on CLI usage errors.

### Rust

Use the string API when you only need the animation:

```rust
use svg2lottie_core::{compile_svg_to_lottie, CompileError};

fn main() -> Result<(), CompileError> {
    let svg = r#"<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>"#;
    let json = compile_svg_to_lottie(svg, 60.0)?;
    println!("{json}");
    Ok(())
}
```

`svg` is an SVG string. `fps` must be finite and positive. The result is a JSON string; errors include invalid SVG/CSS, invalid timing, unsupported features, and serialization failures. Use a local path dependency for the Rust crate from a checkout:

```toml
[dependencies]
svg2lottie-core = { path = "crates/core" }
```

For optional warnings, use `svg2lottie_core::compile_svg_with_diagnostics`. It returns a `Compilation` with `json`, `warnings`, and `omitted_warnings`.

### WebAssembly

`crates/wasm` exports the same operation for JavaScript. A `wasm-pack` web build produces `svg2lottie_wasm.js` and its `.wasm` companion. In a browser module, adjust the import to the generated output path:

```js
import init, { compile } from "./pkg/svg2lottie_wasm.js";

await init();
const json = compile('<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>', 60);
```

`compile(svg, fps)` returns a JSON string or throws a JavaScript `Error` containing the native compiler diagnostic.

## Playground

The [quick start](#quick-start) builds the browser entry into the ignored `packages/svg2lottie/pkg/` directory and starts Vite. Rebuild with `npm run build:lib` after editing the compiler. Edit the source and FPS, compare SVG and Lottie, replay, copy, or download the JSON. Templates include spinner, checkmark, pulse, and the project icon.

The Lottie preview loops. If the source animation plays once, use **Replay** to restart both previews. The compiler skips some unsupported inputs such as text and referenced symbols. It can produce an empty or partial animation. The playground disables export when there are no shape paths, including inside precompositions. Check the preview and [support matrix](docs/supported-matrix.md) for mixed content.

## Measured WASM smoke results

The integrated Node smoke script (`scripts/smoke-wasm.ts`) warms each fixture with 50 calls and measures 500 synchronous `compile(svg, 60)` calls with `performance.now()`. The following run used the 0.2.0 release build on 13 December 2026.

| Fixture | Mean per call | p95 | Calls |
| --- | ---: | ---: | ---: |
| `spinner.svg` | 0.341 ms | 0.546 ms | 500 |
| `checkmark.svg` | 0.315 ms | 0.431 ms | 500 |
| `pulse.svg` | 0.161 ms | 0.239 ms | 500 |

This run used an Apple M5 arm64, macOS 27.3, Node v24.18.1, `wasm-pack` 0.13.1, and the workspace release settings. The WASM binary was **1,865,903 bytes raw** and **479,946 bytes gzip-compressed** for that build.

Results vary with CPU, runtime, SVG size/complexity, allocator/runtime versions, browser, and optimization toolchain. They exclude Vite startup, module loading, rendering, and JSON parsing.

## FAQ

- **Which Lottie players work with the output?** `svg2lottie` emits standard Lottie v5 JSON for `lottie-web`, `lottie-react-native` (Expo / React Native), `lottie-android`, and `lottie-ios`. On mobile, compile in Node.js before bundling so WASM stays out of the app binary; see [mobile playback checks](docs/mobile-playback.md).
- **Why does an `infinite` CSS animation export a finite frame count?** Lottie compositions have a finite `[ip, op]` range. `svg2lottie` projects one clean cycle and relies on your player's `loop` setting to repeat it.
- **Why did `<text>`, `<use>`, gradients, or SMIL disappear?** Unsupported elements are skipped rather than guessed. Outline text to `<path>`, expand `<use>` references, and use [`compileWithDiagnostics`](#detect-skipped-elements) (or `npx svg2lottie --diagnostics` / `--strict` in the [CLI](#cli)) to locate skipped tags by line and column.
- **Does `svg2lottie` include a CLI or `.lottie` (DotLottie) packager?** Yes — `svg2lottie` (`0.3.0+`) includes both the Node.js 22+ / Vite ESM API and the zero-dependency `npx svg2lottie` [CLI](#cli). DotLottie (`.lottie`) packaging is outside the compiler.
- **Are SVGs sent to a server in the online converter?** No. The converter runs the Rust/WebAssembly compiler locally inside a browser Web Worker under a strict same-origin CSP.

## Known limitations

- SVG scene nesting: the parser traverses at most **500 element levels** below the root `<svg>`. A shape inside 500 nested groups is one level too deep and triggers an unsupported-feature diagnostic.
- CSS selector chain depth: an otherwise supported selector with more than **32 child or descendant combinators** returns an unsupported-feature diagnostic.
- Timing: the preview may be clipped at **120,000 composition frames**. More than **20,000 keys** during projection of a single track returns a diagnostic. This is not a cap on serialized keyframes.
- Diagnostics: the same SVG and FPS return the same first error, but error precedence is implementation-defined.

See [Input/Resource Boundaries](docs/supported-matrix.md#inputresource-boundaries) for details. These limits do not bound the compile time of arbitrary inputs.

## Development and verification

After [development setup](CONTRIBUTING.md#development-setup), run `./scripts/preflight.sh fast` for a quick check and `./scripts/preflight.sh full` for the complete compiler and playground checks. The latter tests the unpacked Rust crate and compares rendered frames in Chromium. Run `npm run pack:verify` separately for the npm tarball.

[GitHub Actions](.github/workflows/npm.yml) runs the [compiler checks](.github/workflows/ci.yml) and shares one WASM build across browser and package tests. A version increase on `main` triggers public npm publication after the compiler and package checks pass, followed by public installs on Node.js 22 and 24. See [architecture](docs/architecture.md) and the [release guide](docs/releasing.md).

## Contributing and community

Contributions, showcase animations, and player test reports are warmly welcome!

- **Ask questions & share animations:** [GitHub Discussions](https://github.com/XueHua-s/svg2lottie/discussions)
- **Pick up a starter task:** browse [`good first issue`](https://github.com/XueHua-s/svg2lottie/labels/good%20first%20issue) and [`help wanted`](https://github.com/XueHua-s/svg2lottie/labels/help%20wanted) — including [adding a mobile UI animation example (#16)](https://github.com/XueHua-s/svg2lottie/issues/16), [SVG gradients (#17)](https://github.com/XueHua-s/svg2lottie/issues/17), [basic SMIL `<animateTransform>` (#18)](https://github.com/XueHua-s/svg2lottie/issues/18), and [optional DotLottie `.lottie` packaging (#19)](https://github.com/XueHua-s/svg2lottie/issues/19).
- **Read the project guides:** [Contributing](CONTRIBUTING.md), [roadmap](docs/roadmap.md), [maintenance and triage policy](docs/maintenance.md), [Code of Conduct](CODE_OF_CONDUCT.md), [Security Policy](SECURITY.md), [issue templates](.github/ISSUE_TEMPLATE/), [PR checklist](.github/PULL_REQUEST_TEMPLATE.md), and [agent working rules](AGENTS.md).
- The [Cherry Studio comparison](docs/engineering-comparison.md) explains why the toolchain stays small; it is not a claim of comparable maturity.

## License

MIT. See [LICENSE](LICENSE).
