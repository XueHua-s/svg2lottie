# Support matrix

This matrix describes what the current alpha compiler actually accepts. ✅ means covered by the implementation and fixture/native tests. ⚠ means partial, constrained, or planned. ❌ means rejected or not implemented. A successful compile is not a promise that browser SVG semantics outside this table are preserved.

## SVG structure and geometry

| Feature | Status | Current behavior |
| --- | :---: | --- |
| Root `<svg>` | ✅ | Required root; positive `width`/`height` or a positive `viewBox` fallback. `viewBox` and `preserveAspectRatio` map the viewport. |
| `<g>`, `<a>` groups | ✅ | Structural layers, inherited supported styles, nested transforms and parent links. |
| `<path>` | ✅ | `kurbo` parses SVG path data and lowers contours/tangents to Lottie paths. |
| `<rect>` | ✅ | Rectangles and `rx`/`ry` rounded corners. |
| `<circle>`, `<ellipse>` | ✅ | Converted to cubic Bézier paths. |
| `<line>`, `<polyline>`, `<polygon>` | ✅ | Open/closed paths from numeric point lists. |
| Multiple contours in one path | ✅ | Preserved as separate Lottie shape paths. |
| `<defs>`, `<title>`, `<desc>`, metadata | ⚠ | Ignored. `<use>`, symbol references and clip paths are not resolved. |
| Gradients (`linearGradient`, `radialGradient`) | ⚠ | Not lowered to Lottie gradient fills/strokes; paint values outside supported colors fail. |
| `<text>`, `<tspan>` | ⚠ | Not converted to outlines or text layers. |
| Filters, masks, markers, patterns, images | ⚠ | Not implemented. |
| Nested `<svg>` viewports | ❌ | Explicitly rejected as an unsupported feature. |

## Paint, CSS and transforms

| Feature | Status | Current behavior |
| --- | :---: | --- |
| `fill`, `stroke`, `currentColor` | ✅/⚠ | Supported solid CSS colors, `none`, alpha, and inherited `currentColor`; gradients, context paints and URL paints are not emitted. |
| `fill-opacity`, `stroke-opacity`, `opacity` | ✅ | Clamped to `[0, 1]` and mapped to Lottie opacity. Group opacity with children uses an isolated precomposition. |
| Stroke width and line cap | ✅ | Nonnegative numeric/`px` widths; `butt`, `round`, and `square` caps. |
| Stroke line join | ⚠ | Lottie output uses the emitter's fixed join mapping; SVG `stroke-linejoin` is not independently resolved. |
| `stroke-dasharray`, `stroke-dashoffset` | ✅/⚠ | Native dash patterns are emitted. Animation-driven Trim Paths is used only for recognized single-contour cases; general multi-contour/complex patterns retain native dashes or remain partial. |
| CSS style attributes and presentation attributes | ✅ | Supported properties participate in a cascade with inline style, specificity, `!important`, and inheritance. |
| CSS selectors | ⚠ | Tag, `.class`, `#id`, child (`>`) and descendant selectors only. Pseudo-classes/elements, attribute selectors, sibling combinators, namespaces and other complex selectors are ignored. |
| CSS lengths and numbers | ⚠ | Unitless values and `px` are supported where applicable. Relative units (`em`, `rem`, viewport units), `calc()`, and CSS custom properties are not generally resolved. Percentages are supported for opacity and `transform-origin`, not for general geometry/stroke lengths. |
| `transform` | ✅/⚠ | `translate`, `scale`, `rotate`/`rotateZ`, `skewX`, `skewY`, and `matrix`, including supported angle units. Other transform functions and unsupported transform-list semantics fail. |
| `transform-origin` / `transform-box` | ✅/⚠ | Supported origins using unitless/`px` offsets, percentages and keywords; selected `view-box`/`fill-box`/`content-box` behavior. Unsupported boxes/values fail. |
| Gradients and advanced color syntax | ⚠ | Not emitted as Lottie gradients; unsupported paint syntax returns a diagnostic. |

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
| Timeline projection bounds | ✅ | The finite preview may be clipped at 120,000 output frames. More than 20,000 generated keys in one projected IR track returns an invalid-timeline diagnostic. |

## Outputs and environments

| Feature | Status | Current behavior |
| --- | :---: | --- |
| Lottie v5 JSON | ✅ | Compact JSON with canvas, frame range, layers, shape paths, paint and supported keyframes. |
| JavaScript/WASM binding | ✅ | `compile(svg, fps)` returns JSON or throws a diagnostic `Error`. |
| npm distribution artifact | ✅ | A locally packed WASM library, separate from the playground. See the [package documentation](../packages/svg2lottie/README.md) for tested consumers and [release guide](releasing.md) for registry prerequisites. |
| Native Rust API | ✅ | `compile_svg_to_lottie(svg, fps)` returns `Result<String, CompileError>`. |
| `.lottie`/DotLottie archive | ❌ | No packager is present in this repository. |
| CLI | ❌ | No command-line binary is present. |
| Browser DOM execution | ❌ | The compiler is headless; the playground is a separate Vite + `lottie-web` demonstration. |
