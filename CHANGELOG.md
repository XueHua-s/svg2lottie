# Changelog

All notable changes to this project are documented here. This project is in alpha; APIs and supported input may change between releases.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html) where applicable.

## [0.1.0-alpha] - Unreleased

### Added
- Rust core API for compiling supported SVG and embedded CSS animation to Lottie v5 JSON.
- WebAssembly `compile(svg, fps)` binding with JavaScript error reporting.
- Five-stage compiler flow: SVG/CSS parsing, scene IR, timing projection, Lottie geometry/property emission, and JSON serialization.
- Fixture coverage and an editable Vite playground for spinner, checkmark, and pulse animations, with isolated source/Lottie previews, compile-time and JSON-size stats, replay, JSON copy, and download controls.
- Local-only npm tarball validation for the WASM package through Node ESM, TypeScript, and Vite/Chromium consumer smoke checks. This prepares the artifact workflow but does not publish a registry package.
- Node WASM smoke checks for fixture output, finite JSON values, invalid input, and compile-time measurements.
- A fail-closed 300-physical-line limit for production source, exercised by local preflight and the staged-file pre-commit hook.
- CI checks for formatting, strict Clippy, workspace tests, the WASM target/package, and the playground build/smoke test.
- Bilingual usage documentation, implementation architecture, explicit support matrix, agent workflow rules, and issue/PR maintenance guidance.

### Limitations
- The project is alpha and supports a constrained SVG/CSS subset; consult the [support matrix](docs/supported-matrix.md).
- No CLI, SMIL animation, animated path morphing, browser DOM renderer, or `.lottie`/DotLottie packager is included.
- Timing projections are finite and bounded; infinite CSS animation becomes a finite preview composition. Package publishing and registry ownership are maintainer-only and are not implied by local validation.

[0.1.0-alpha]: https://github.com/XueHua-s/svg2lottie/tree/main
