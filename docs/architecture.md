# Architecture

This guide describes the implementation present in the repository, not a proposed roadmap. The public native entry point is `svg2lottie_core::compile_svg_to_lottie(svg: &str, fps: f64) -> Result<String, CompileError>` in `crates/core/src/lib.rs`; `crates/wasm/src/lib.rs` exposes it to JavaScript as `compile(svg, fps)`. There is no CLI, browser DOM, SMIL implementation, or DotLottie packager in this alpha version.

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

- `crates/wasm/` maps one compiler call and its error to the JavaScript interface. It does not reimplement SVG/CSS behavior.
- `playground/` is a private Vite development app. Its WASM web build goes into ignored `playground/src/pkg/`; the app uses `lottie-web` to render the resulting JSON.
- [`packages/svg2lottie/`](../packages/svg2lottie/) contains the npm distribution and tests the packed library as a separate consumer. It uses the same WASM crate, not the playground bundle. See the [release guide](releasing.md) for version derivation, release authorization and the no-publish verification path.

## Tests

- `crates/core/src/parser/tests.rs` covers basic shape parsing, viewport mapping, and fixture parsing.
- `crates/core/src/timeline/` unit tests cover timing projection, alternate direction, negative delays, fill behavior, finite endings, common periods and limits.
- `crates/core/src/lottie/tests.rs` tests viewport/layer ordering, group opacity precompositions, rotation, Trim Paths and dashes.
- `crates/core/tests/integration.rs` compiles all three SVG fixtures at 60 FPS and checks spinner rotation/dash travel, ordered checkmark stroke reveals, pulse scale/opacity tracks, and typed errors for invalid FPS and malformed SVG.
- `scripts/smoke-wasm.mjs` checks the generated WASM package, fixture JSON validity and finite values, fixture-specific keyframes, error handling, and 500-call timing samples.

The WASM crate's release metadata (`crates/wasm/Cargo.toml`) passes `-O`, `--enable-bulk-memory`, and `--enable-nontrapping-float-to-int` to `wasm-opt`; the latter two feature flags are required for the optimized output emitted by this compiler. The playground preflight writes the web target to `playground/src/pkg`; the npm pack command validates its separate distribution output.

Run the native tests with `cargo test --locked --workspace --all-features`; `cargo check --locked --workspace --target wasm32-unknown-unknown` checks the WASM target. For the same full check as CI, run `./scripts/preflight.sh full` from the repository root after installing the [development prerequisites](../CONTRIBUTING.md#development-setup).
