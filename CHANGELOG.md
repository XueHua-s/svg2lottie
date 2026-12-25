# Changelog
All notable changes to this project are documented here. Before 1.0, APIs and supported input may change between releases.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html) where applicable.

## [Unreleased]

### Added
- Expand the public website (`app/`) to 8 languages (`en`, `zh`, `ja`, `ko`, `es`, `fr`, `de`, `pt`) with localized converter, examples gallery, and React Native & Expo guide routes, an accessible language switcher menu, localized skipped-element warning diagnostics, and updated `hreflang` / sitemap / structured data / `catalog.json` entries.
- Add 90 new MIT-licensed animated SVG + CSS fixtures across four balanced categories (25 loaders, 25 icons, 25 interactions, and 25 status indicators), expanding the animation gallery to 100 categorized examples with 8-language names, summaries, and AI editing prompts.
- Add instant search, category filter pills (`loaders`, `icons`, `interactions`, `status`), and a light/dark canvas backdrop toggle to the animation gallery.

### Changed
- Update both root READMEs (`README.md` and `README.zh-CN.md`) with direct links to the 100-example gallery (including `https://svg2lottie.pages.dev/zh/examples/` in `README.md`) and the 8-language website routes.

### Fixed
- Preserve SVG `fill-rule` (`nonzero` and `evenodd`) in Lottie fills, including CSS cascade and group inheritance, instead of always emitting non-zero.

## [0.3.1] - 2026-12-21

### Added
- Static favicons, web app manifest, per-route 1200×630 bilingual OG cards, route-scoped CSS/Schema.org entity graphs, cold-load precompiled JSON fast-path, explicit AI crawler directives, and richer `llms-full.txt` / `catalog.json` metadata on the public converter website.

### Changed
- Update `scripts/example-table.ts` so `examples/README.md` links to both English and Chinese live editor URLs.
- Improve SEO/GEO/BEO metadata, cross-linking, EN/ZH README parity, troubleshooting docs, agent skill gotchas, `playground/index.html` `noindex` guard, npm package keywords/README, and Cargo crate metadata (`homepage`, `keywords`, `categories`, rustdoc).

## [0.3.0] - 2026-12-20

### Added
- Zero-dependency Node.js 22+ `svg2lottie` CLI in `packages/svg2lottie/` (`npx svg2lottie` / `svg2lottie`) supporting file or `stdin` (`-`) input, `-o`/`--output` or `stdout` Lottie JSON output, `--fps`, `--diagnostics` (to `stderr`), `--strict`, `-h`/`--help`, and `-v`/`--version`, verified on clean Node.js 22 and 24 installs.
- Animated browser demo (`docs/assets/demo.gif`) in both READMEs and bilingual SEO/GEO landing content (comparison table, AI coding agent workflow, `FAQPage` structured data, expanded `llms-full.txt`, and sitemap `lastmod` metadata).

### Changed
- Group Dependabot updates for Cargo, npm production, npm development, and GitHub Actions dependencies, and update `roxmltree` and workspace tooling dependencies.

## [0.2.0] - 2026-12-13

### Added
- Opt in to source-position warnings for skipped scene elements in Rust and npm. The existing JSON string API and error behavior remain available.
- Show mixed-scene warnings in the editors. Include a [connection restored](https://svg2lottie.pages.dev/#reconnect) animation, downloadable assets and a reproducible 61-to-73-frame edit.
- Exercise real installs on Node.js 22 and 24 and add [Expo simulator tests](tests/mobile/) for playback, app lifecycle and reduced motion.

### Fixed
- Write `ty` before shape data so Lottie Android can read paths and load the composition. [Rebuild older mobile assets](docs/mobile-playback.md) and preserve the emitted key order. JSON text and hashes can change.

## [0.1.1] - 2026-12-13

### Added
- [Animation gallery](https://svg2lottie.pages.dev/examples/) with nine original SVG and Lottie pairs, downloadable JSON, editable CSS, localized prompts and a [machine-readable catalog](https://svg2lottie.pages.dev/examples/catalog.json). New fixtures cover payment success, likes, typing, notifications and an audio waveform.
- Test gallery controls and compare 35 rendered frame positions in addition to the existing playground tests.
- [React Native and Expo guide](https://svg2lottie.pages.dev/react-native/) with a Node.js build script, a mobile player component, downloadable SVG and Lottie JSON, and a [coding agent skill](skills/svg-to-lottie/SKILL.md).
- Bilingual guide pages, structured metadata, an expanded sitemap, a real 404 page and a [plain-text documentation index](https://svg2lottie.pages.dev/llms.txt).
- [Online converter](https://svg2lottie.pages.dev/) with English and Chinese static pages, local Web Worker conversion, SVG import and Lottie timeline controls. The website uses the published npm package.
- Test the production site in Chromium on desktop and mobile. Use Node.js 24 for workspace development. The published library still supports Node.js 22+.

### Changed
- Expand the npm README and keywords for CSS keyframes, React Native, Expo and Lottie players. The compiler API and supported input subset are unchanged. Gallery assets are separate from the npm package.

## [0.1.0] - 2026-12-13

### Changed
- Publish the first non-prerelease npm version on `latest`. Use `npm install svg2lottie`.
- Include third-party notices and source links for the locked WebAssembly build.
- Keep the same compiler, supported subset and ESM entry points as `0.1.0-alpha`.

## [0.1.0-alpha] - 2026-12-13

### Added
- Rust core API for compiling supported SVG and embedded CSS animation to Lottie v5 JSON.
- WebAssembly `compile(svg, fps)` binding with JavaScript error reporting.
- Five-stage compiler flow: SVG/CSS parsing, scene IR, timing projection, Lottie geometry/property emission, and JSON serialization.
- Fixture coverage and an editable Vite playground for spinner, checkmark, and pulse animations, with isolated source/Lottie previews, compile-time and JSON-size stats, replay, JSON copy, and download controls.
- Public `svg2lottie` npm package with generated declarations, offline installation tests, Node ESM and Vite/Chromium checks.
- GitHub Actions publishing for approved version increases on `main` using npm trusted publishing.
- Node WASM smoke checks for fixture output, finite JSON values, invalid input, and compile-time measurements.
- A fail-closed 300-physical-line limit for production source, exercised by local preflight and the staged-file pre-commit hook.
- CI checks for formatting, strict Clippy, workspace tests, the WASM target/package, and the playground build/smoke test.
- Bilingual usage documentation, implementation architecture, explicit support matrix, agent workflow rules, and issue/PR maintenance guidance.
- Both READMEs now feature an [animated SVG icon](docs/assets/icon.svg) that you can compile to Lottie.
- Root npm workspaces, strict TypeScript tooling, generated library declarations and isolated Rust source package tests.
- Chromium tests compare 15 animated frames and two static rounded rectangles and verify playground controls.

### Fixed
- Preserve valid Unicode pairs and transparent backgrounds in the playground SVG preview.
- Copy a missing rectangle corner radius before limiting each radius to half its own axis.
- Share one WASM initialization across callers, allow retries after failure and explain how to initialize before compiling.
- Include the license and three SVG fixtures in the Rust core crate so its tests run after extraction.
- Remap local source paths embedded in the release WASM binary.
- Disable empty path exports in the playground, including documents with only text or symbol references.
- Report an invalid-SVG error when encoding transforms, path geometry, or animation would produce non-finite Lottie values, instead of writing `null` in place of numbers.
- Avoid stack overflow during XML parsing and scene construction on deeply nested SVG input. Scene traversal reports an unsupported-feature diagnostic if it reaches more than 500 element levels below the root.
- Avoid exponential backtracking when matching CSS descendant selectors.
- Return the same first diagnostic on repeated compilations when more than one style value is invalid.

### Changed
- Build the playground and npm package from one library build. Use `npm run dev` and `npm run pack:verify` from the root. Full preflight now needs Chromium.
- Report an unsupported-feature diagnostic for otherwise supported CSS selectors with more than 32 child or descendant combinators.
- Documented the SVG nesting, CSS selector, and timeline limits in the [support matrix](docs/supported-matrix.md#inputresource-boundaries).

### Limitations
- The project is alpha and supports a constrained SVG/CSS subset; consult the [support matrix](docs/supported-matrix.md).
- No CLI, SMIL animation, animated path morphing, browser DOM renderer, or `.lottie`/DotLottie packager is included.
- Timing projections are finite and bounded; infinite CSS animation becomes a finite preview composition. Package publishing and registry ownership are maintainer-only and are not implied by local validation.
