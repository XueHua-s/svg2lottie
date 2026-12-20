# svg2lottie compiler architecture

[README](../README.md) · [Support matrix](supported-matrix.md) · [Mobile playback](mobile-playback.md) · [Release guide](releasing.md) · [Online converter](https://svg2lottie.pages.dev/)

This guide describes the implementation present in the repository, not a proposed roadmap. The public native entry points are `svg2lottie_core::compile_svg_to_lottie(svg: &str, fps: f64) -> Result<String, CompileError>` and `svg2lottie_core::compile_svg_with_diagnostics(svg: &str, fps: f64) -> Result<Compilation, CompileError>` in `crates/core/src/lib.rs`; `crates/wasm/src/lib.rs` exposes them to JavaScript as `compile(svg, fps)` and `compileWithDiagnostics(svg, fps)`, and `packages/svg2lottie/` packages both the ESM library and the Node.js `svg2lottie` CLI. There is no browser DOM, SMIL implementation, or DotLottie packager in this version.

## Compiler flow

```mermaid
flowchart TD
    A["SVG source text"] --> B["1. Parse and resolve styles"]
    B --> C["2. Build scene IR and keyframe tracks"]
    C --> D["3. Resolve timing to output frames"]
    D --> E["4. Lower paths and properties to Lottie"]
    E --> F["5. Serialize Lottie v5 JSON"]
```

The five-stage flow is exercised by the fixture integration tests: each compiles a source SVG, then assertions inspect serialized Lottie JSON for expected layers, path/paint properties, animation keyframes and frame bounds.

### 1. Parse SVG and resolve styles

`crates/core/src/parser/scene.rs` parses XML with `roxmltree`, checks the root `<svg>`, reads the canvas and `viewBox`, and resolves the supported embedded CSS and presentation attributes. It recognizes SVG `<g>` and `<a>` as structural groups; supported drawable primitives become `kurbo::BezPath` values. CSS selector matching is limited to tag, class, ID, child and descendant components. It skips `<defs>`, `<title>`, `<desc>`, and metadata nodes; nested SVG viewports are unsupported.

The parser accepts only the documented CSS/SVG subset: it is not a browser CSS engine. Unsupported selectors or declarations are not a promise of browser-equivalent cascade behavior; use the support matrix when deciding whether an input is in scope.

`crates/core/src/parser/transform.rs` parses supported transform functions and decomposes the affine matrix. `crates/core/src/parser/css.rs` reads CSS `@keyframes`; the `parser/animation/` modules resolve animation settings and build per-property tracks. Their accepted subsets and explicit exclusions are listed in the [support matrix](supported-matrix.md).

### 2. Build scene IR

`crates/core/src/ir.rs` defines `SceneIr`, `LayerIr`, paint styles, transforms and typed animation values. Scene layers preserve source preorder and parent relationships; SVG viewport mapping is held separately so it can be applied once outside authored transforms. CSS animation tracks cover only transform, opacity and stroke dash offset.

### 3. Resolve timing

`crates/core/src/timeline/` owns frame-space timing: it selects the composition horizon and projects typed time tracks at the requested positive finite FPS, including delays, finite/infinite iteration counts, alternate direction and cubic easing. It preserves discontinuities such as resets when relevant to the output. The emitted composition is finite and may be clipped at **120,000 frames**; excessive key generation returns a diagnostic when a projected track exceeds **20,000 keys**. This is an IR projection budget, not a promised limit on the number of keys in serialized JSON. Looping beyond the preview is a player concern.

### 4. Lower geometry and properties

`crates/core/src/geometry.rs` converts `kurbo::BezPath` contours and tangents into Lottie shape paths and computes path perimeter/bounds. `crates/core/src/lottie/properties.rs` maps static and animated Rust values to Lottie property shapes. `crates/core/src/lottie/dash.rs` emits native dash patterns or uses Trim Paths only for the recognized single-contour cases.

### 5. Emit Lottie JSON

`crates/core/src/lottie/mod.rs` emits a Lottie v5 JSON object with canvas size, frame range, layers, shape items, assets, and an optional viewport transform layer. Layer/group opacity is expressed on the appropriate transform; groups with opacity and children are isolated into precomposition assets. When animation-driven Trim Paths are used, the emitter separates trimmed stroke geometry from fill geometry to keep fill untrimmed. It returns compact JSON text via `serde_json`; it does not wrap that JSON in a `.lottie` archive.

## Input Boundary Validation

- **Scene depth.** The scene parser caps its traversal at 500 element levels below the root `<svg>`, counting the root's children as level 1. It returns `UnsupportedFeature` before entering level 501. XML tokenization in `roxmltree` does not recurse on element nesting, and scene construction uses an explicit stack to preserve preorder layer indices while resolving group bounds after visiting children. The depth cap applies to scene traversal, not to XML tokenization or the contents of skipped scene subtrees.
- **Selector depth and cost.** CSS parsing rejects otherwise supported selectors with more than 32 child or descendant combinators as `UnsupportedFeature`. The matcher walks from right to left and selects the nearest ancestor that satisfies an entire child-connected chain before moving across the next descendant combinator. That match leaves at least as many ancestors for the remaining chains as a farther match would. This avoids backtracking and bounds work per element and selector to `O(ancestor depth × selector parts)` without capping ancestor lookback or limiting how many rules the cascade considers.
- **Finite transforms and geometry.** The parser rejects non-finite affine coefficients and accumulated rotation before decomposition. Finite inputs can still overflow during output lowering, for example when converting scales to percentages, adding the transform origin to a position, or subtracting a vertex from a path control point. The encoder checks computed transform, path, animation, and trim values before JSON serialization; non-finite results return `InvalidSvg` rather than being clamped or serialized as `null`.
- **Diagnostic order.** The cascade stores winning declarations in a `BTreeMap` instead of a `HashMap`. Resolving those declarations in a fixed order makes the first error reproducible when multiple values on the same element are invalid, without changing priority between competing declarations of a property. The exact order is not part of the public API.

See [Input/Resource Boundaries](supported-matrix.md#inputresource-boundaries) for observable limits and diagnostics.

## Consumers and distribution

- `crates/wasm/` exposes the core compiler and translates errors. Its release configuration enables bulk memory and non-trapping float-to-int operations during WASM optimization.
- The root [npm workspace](../package.json) builds the web target and TypeScript bindings into the ignored `packages/svg2lottie/pkg/` directory. Node reads the sibling WASM file and the browser loads it by URL. [The shared loader](../packages/svg2lottie/src/compiler.ts) owns readiness, concurrent initialization and retry after rejection. The default `init` and named `compile` and `compileWithDiagnostics` share the same readiness check. The optional report is collected where the scene walk skips a subtree. The default path performs no position lookups. The WASM adapter serializes the report and the npm loader returns a typed object.
- [Playground](../playground/src/main.ts) manages editor state, diagnostics and exports. [The preview](../playground/src/preview.ts) owns the sandboxed SVG image, Lottie player, replay and cleanup. An edit invalidates the previous export immediately. The editor uses the workspace browser entry.
- [Online converter](../app/README.md) uses static Astro pages and a React island. Its [Web Worker](../app/src/convert.worker.ts) imports the public npm release and returns the JSON and optional omission details. The UI cancels outdated work. The [shared geometry check](../shared/geometry.ts) prevents both demos exporting an empty result.
- [React Native example](../examples/react-native/) compiles SVG at build time in Node.js. The player imports the static JSON. The [site catalog](../app/src/site.ts) supplies localized URLs for the converter, gallery, mobile guide and sitemap.
- [Gallery sources](../app/src/gallery/sources.ts) map editor deep links to the trusted SVG fixtures. [The catalog](../app/src/gallery/catalog.ts) owns playback intent and localized prompts. [Static generation](../app/src/gallery/build.ts) compiles those sources using the pinned npm package and derives the downloadable JSON, frame counts and dimensions. The website serves a machine-readable index alongside both formats.
- [Packaging](../packages/svg2lottie/pack.ts) assembles the compiled JS, CLI (`cli.ts` / `cli-core.ts`), matching generated declarations and WASM using the Cargo version. The [notice generator](../packages/svg2lottie/notices.ts) records licenses and source URLs for the locked WASM dependency graph. The private workspace name and its development dependencies stay local. A separate consumer installs the tarball. See the [release guide](releasing.md).

## Tests

- The isolated [Expo harness](../tests/mobile/) renders static JSON from the core or the website’s published npm dependency in native players. Its separate package lock keeps simulator dependencies outside the workspace used to ship the converter.
- `crates/core/src/parser/tests.rs` covers basic shape parsing, viewport mapping, and fixture parsing.
- `crates/core/src/timeline/` unit tests cover timing projection, alternate direction, negative delays, fill behavior, finite endings, common periods and limits.
- `crates/core/src/lottie/tests.rs` tests viewport/layer ordering, group opacity precompositions, rotation, Trim Paths and dashes.
- `crates/core/tests/integration.rs` checks spinner rotation/dash travel, ordered checkmark stroke reveals, pulse scale/opacity tracks, and typed errors for invalid FPS and malformed SVG.
- The checkout links `crates/core/fixtures` to the shared [fixtures](../fixtures/). Cargo includes the files themselves in the archive. [The crate test](../scripts/test-crate.ts) runs tests and the documentation example from an extracted archive outside the repository.
- `scripts/smoke-wasm.ts` checks fixture values, error paths, the project icon and 500-call timing samples.
- `scripts/test-playground.ts` exercises the built app in Chromium. `scripts/verify-render.ts` freezes four trusted example SVGs and their downloaded Lottie output at 15 frame positions at 60 FPS. Two additional static examples check asymmetric rounded corners without a viewBox. Both renderings use the original canvas size at double pixel density. The test compares RGB differences relative to the source's distance from white, allowing less than 8% per sample for rendering variation.
- The package [smoke test](../packages/svg2lottie/smoke/check.ts) checks the installed files, type resolution, exact Node/browser output and WASM loading under a nested URL.
- The [site checks](../scripts/test-discovery.ts) read the static pages without JavaScript, compare the documented example with the downloadable asset, rebuild edited CSS and reject a missing animation. [Browser tests](../scripts/test-app.ts) also exercise the links from each guide to the live editor.
- [Gallery tests](../scripts/test-gallery.ts) validate all example pairs, semantic tracks, 40 samples rendered in Chromium, playback modes, filtering, prompts and editor exports. They compare trusted local SVGs with the pinned release output independently of the playground's local compiler checks.

Run `cargo test --locked --workspace --all-features` for native coverage. After [development setup](../CONTRIBUTING.md#development-setup), run `./scripts/preflight.sh full` and `npm run pack:verify` for the complete local checks. The npm workflow calls the Rust workflow for `./scripts/preflight.sh rust` and runs `npm run pack:verify` so browser tests and packaging share one build. A version increase on `main` can publish the checked tarball after both jobs pass. [Release planning](../scripts/npm-release.ts) owns SemVer comparisons, channel selection and rerun checks.
