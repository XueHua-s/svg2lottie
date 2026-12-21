# svg2lottie SVG and CSS to Lottie support matrix

[Online converter](https://svg2lottie.pages.dev/) · [中文在线转换](https://svg2lottie.pages.dev/zh/) · [README](../README.md) · [简体中文 README](../README.zh-CN.md) · [Mobile playback](mobile-playback.md) · [Architecture](architecture.md)

This matrix describes what the current compiler actually accepts. ✅ means covered by the implementation and fixture/native tests. ⚠ means partial, constrained, or planned. ❌ means rejected or not implemented. A successful compile is not a promise that browser SVG semantics outside this table are preserved.

## SVG structure and geometry

| Feature | Status | Current behavior |
| --- | :---: | --- |
| Root `<svg>` | ✅ | Required root; positive `width`/`height` or a positive `viewBox` fallback. `viewBox` and `preserveAspectRatio` map the viewport. |
| `<g>`, `<a>` groups | ✅ | Structural layers, inherited supported styles, nested transforms and parent links. |
| `<path>` | ✅ | `kurbo` parses SVG path data and lowers contours/tangents to Lottie paths. |
| `<rect>` | ✅ | Rectangles and `rx`/`ry` rounded corners. If only one radius is specified, its authored value supplies both axes before each is capped at half its dimension. |
| `<circle>`, `<ellipse>` | ✅ | Converted to cubic Bézier paths. |
| `<line>`, `<polyline>`, `<polygon>` | ✅ | Open/closed paths from numeric point lists. |
| Multiple contours in one path | ✅ | Preserved as separate Lottie shape paths. |
| `<defs>`, `<title>`, `<desc>`, metadata | ⚠ | Ignored. `<use>`, symbol references and clip paths are not resolved. |
| `<text>`, `<tspan>` | ⚠ | Not converted to outlines or text layers. |
| Filters, masks, markers, patterns, images | ⚠ | Not implemented. |
| Nested `<svg>` viewports | ❌ | Explicitly rejected as an unsupported feature. |

## Paint, CSS and transforms

| Feature | Status | Current behavior |
| --- | :---: | --- |
| `fill`, `stroke`, `currentColor` | ✅/⚠ | Supported solid CSS colors, `none`, alpha, and inherited `currentColor`; gradients, context paints and URL paints are not emitted. |
| `fill-rule` | ✅ | `nonzero` (default) and `evenodd` are inherited and cascaded, and map to Lottie fill rule `r` values `1` and `2`. |
| `fill-opacity`, `stroke-opacity`, `opacity` | ✅ | Clamped to `[0, 1]` and mapped to Lottie opacity. Group opacity with children uses an isolated precomposition. |
| Stroke width and line cap | ✅ | Nonnegative numeric/`px` widths; `butt`, `round`, and `square` caps. |
| Stroke line join | ⚠ | Lottie output uses the emitter's fixed join mapping; SVG `stroke-linejoin` is not independently resolved. |
| `stroke-dasharray`, `stroke-dashoffset` | ✅/⚠ | Native dash patterns are emitted. Animation-driven Trim Paths is used only for recognized single-contour cases; general multi-contour/complex patterns retain native dashes or remain partial. |
| CSS style attributes and presentation attributes | ✅ | Supported properties participate in a cascade with inline style, specificity, `!important`, and inheritance. |
| CSS selectors | ⚠ | Tag, `.class`, `#id`, child (`>`), and descendant selectors. Pseudo-classes/elements, attribute selectors, sibling combinators, namespaces, and other complex selectors are ignored. Otherwise supported selectors must meet the [chain-depth limit](#inputresource-boundaries). |
| CSS lengths and numbers | ⚠ | Unitless values and `px` are supported where applicable. Relative units (`em`, `rem`, viewport units), `calc()`, and CSS custom properties are not generally resolved. Percentages are supported for opacity and `transform-origin`, not for general geometry/stroke lengths. |
| `transform` | ✅/⚠ | `translate`, `scale`, `rotate`/`rotateZ`, `skewX`, `skewY`, and `matrix`, including supported angle units. Other transform functions and unsupported transform-list semantics fail. |
| `transform-origin` / `transform-box` | ✅/⚠ | Supported origins using unitless/`px` offsets, percentages and keywords; selected `view-box`/`fill-box`/`content-box` behavior. Unsupported boxes/values fail. |
| Gradients (`linearGradient`, `radialGradient`) and advanced color syntax | ⚠ | Not lowered to Lottie gradient fills/strokes; paint values outside supported solid colors fail with a diagnostic. |

## Animation and timing

| Feature | Status | Current behavior |
| --- | :---: | --- |
| CSS `@keyframes` | ✅/⚠ | Keyframes for `transform`, `opacity`, and `stroke-dashoffset` are extracted and merged. Other animated properties are not emitted. |
| `linear`, `ease`, `ease-in`, `ease-out`, `ease-in-out`, `cubic-bezier()` | ✅ | Converted to Lottie interpolation. Cubic-bezier x control points must be in `[0, 1]`. |
| `steps()` | ❌ | Rejected as unsupported easing. |
| Delay and negative delay | ✅ | Projected into output frames, with clipping at composition start. |
| Finite iteration counts, fractional counts | ✅ | Projected into a finite composition, including terminal partial iterations. |
| `infinite` iteration count | ⚠ | Materialized as a finite preview span; the whole Lottie composition is not an unbounded timeline. |
| `alternate` direction | ✅ | Supported, including mirrored easing. `reverse` and `alternate-reverse` are unsupported. |
| `animation-fill-mode: none`, `forwards` | ✅ | Supported. Backwards/both fill behavior is unsupported. |
| Paused animations | ❌ | `animation-play-state: paused` is rejected. |
| Custom animation timelines | ❌ | Non-auto timelines are rejected. |
| SMIL (`<animate>`, `<animateTransform>`, `<animateMotion>`) | ⚠ | Not implemented in the current parser. |
| Animated path morphing (`d`) | ⚠ | Not implemented; geometry remains static. |
| Timeline projection bounds | ✅ | The finite preview and per-track key generation are bounded; see [Input/Resource Boundaries](#inputresource-boundaries). |

## Outputs and environments

| Feature | Status | Current behavior |
| --- | :---: | --- |
| Lottie v5 JSON | ✅ | Compact JSON with canvas, frame range, layers, shape paths, paint and supported keyframes. |
| JavaScript/WASM binding | ✅ | `compile(svg, fps)` returns JSON or throws a diagnostic `Error`. |
| npm distribution artifact | ✅ | The [published package](https://www.npmjs.com/package/svg2lottie) supports Node.js 22+ ESM and Vite browser builds. See the [package documentation](../packages/svg2lottie/README.md) for entry points. |
| React Native and Expo | ⚠ | The [example](../examples/react-native/) builds JSON in Node.js and imports the asset into `lottie-react-native`. Mobile bundling is separate from device playback. Running the WASM compiler in Hermes is unverified. |
| Native Rust API | ✅ | `compile_svg_to_lottie(svg, fps)` returns `Result<String, CompileError>`. |
| `.lottie`/DotLottie archive | ❌ | No packager is present in this repository. |
| CLI | ✅ | Zero-dependency Node.js 22+ ESM `svg2lottie` binary (`npx svg2lottie`, shipped in `svg2lottie@0.3.0+`). Compiles a file or `-` (`stdin`) to `-o`/`stdout` Lottie JSON with `--fps`, `--diagnostics`, `--strict`, `--help`, and `--version`; diagnostics always go to `stderr` and errors or `--strict` warnings exit non-zero. |
| Browser DOM execution | ❌ | The compiler is headless. The playground uses Vite and `lottie-web`. |

Skipped elements can leave an empty composition. The library preserves this behavior, including when all input elements are ignored. The playground checks the result for shape paths in both the main composition and its assets. Without any paths it displays a diagnostic and disables export. This check cannot detect missing content in a mixed scene or guarantee visibility.

## Optional omission report

`compileWithDiagnostics(svg, fps)` in npm and `compile_svg_with_diagnostics` in
Rust return the same JSON and preserve fatal errors. The raw wasm-bindgen
function serializes the entire report as a string. The npm adapter parses
that envelope, leaving the `json` field as a string.

- Each `skipped-element` warning gives the local tag name and one-based line
  and column of the opening tag. The first 32 are returned in document order.
  `omittedWarnings` (Rust `omitted_warnings`) counts further warnings.
- The report covers unsupported scene elements such as `text`, `use`, images
  and SMIL, as well as paths with missing data and zero-size geometry skipped
  by the parser. A skipped subtree produces one warning at its root.
- The parser excludes `style`, `title`, `desc`, `metadata` and `defs` subtrees.
  This check cannot detect ignored CSS, unsupported attributes, visual
  differences or off-canvas content. Review the result in the target player.

## Preparing SVGs from design tools

Before compiling SVGs exported from Figma, Illustrator, or icon libraries:

- Convert `<text>` and `<tspan>` layers to vector outlines (`<path>`).
- Expand `<use>` symbol instances and avoid nested `<svg>` viewports.
- Replace gradients, filters, masks, and embedded raster images with solid `fill`/`stroke` colors and `opacity`.
- Author motion with embedded `<style>` CSS `@keyframes` (`transform`, `opacity`, `stroke-dashoffset`) instead of SMIL, then inspect skipped tags with `compileWithDiagnostics` (or `npx svg2lottie --diagnostics` / `--strict`).

## Input/Resource Boundaries

| Boundary | Limit | Behavior |
| --- | --- | --- |
| SVG scene nesting | 500 element levels below the root `<svg>` | The scene parser counts the root's children as level 1 and returns `UnsupportedFeature` if it reaches level 501. A shape inside 499 nested groups is within the limit; a shape inside 500 nested groups is not. This limit does not apply inside subtrees the scene parser skips, such as `<defs>`. |
| CSS selector chain depth | 32 child (`>`) or descendant (space) combinators per selector | An otherwise supported selector with more than 32 combinators returns `UnsupportedFeature` during stylesheet parsing, even if no element would match it. The limit counts combinators, not the number of ancestors traversed. |
| CSS cascade lookback | No separate limit | The compiler considers all collected rules for each element; earlier rules are not dropped because of their position in the stylesheet. |
| Composition frame span | 120,000 output frames | The preview may be clipped at this frame count. |
| Projected key generation | 20,000 keys per track | Exceeding the projection budget returns an invalid-timeline diagnostic. This is not a cap on the number of keys in the serialized JSON. |
| Transforms, path geometry, and animated property values | Finite numbers | The parser rejects non-finite transforms. The Lottie encoder rejects non-finite values in transforms, path geometry, animated properties, and Trim Paths with `InvalidSvg` rather than writing `null` for a number. |

For the same input and FPS, the first diagnostic is deterministic, but error precedence is implementation-defined. These limits are not a general bound on compile time or output size.
