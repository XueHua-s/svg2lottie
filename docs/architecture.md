# Compiler Architecture

`svg2lottie` is designed as a deterministic, zero-browser 5-stage compiler pipeline that transforms static or animated SVG documents into standard Lottie JSON (`.json`) or DotLottie (`.lottie`) archives.

## Pipeline Overview

```text
Raw SVG -> [1. Parser & Sanitizer] -> [2. CSS & SMIL Animation Extractor] -> [3. Path Math & Bezier Solver] -> [4. Lottie JSON Generator] -> [5. Packaging & DotLottie Bundler]
```

---

## Stage 1: Parser & Sanitizer
- **Input**: Raw UTF-8 SVG string or byte stream.
- **Implementation**: Built on `roxmltree` / `usvg` for fast, memory-safe XML/SVG DOM parsing.
- **Responsibilities**:
  - Resolve `<defs>`, `<use>`, CSS class selectors, and inherited presentation attributes.
  - Normalize units (`px`, `em`, `%`, `viewBox` coordinate mapping) into a unified canvas coordinate space.
  - Strip unsupported or unsafe elements (scripts, external entities) deterministically.

## Stage 2: CSS & SMIL Animation Extractor
- **Input**: Validated SVG AST + embedded `<style>` stylesheets + SMIL elements.
- **Responsibilities**:
  - Parse CSS `@keyframes` rules, animation timing functions (`cubic-bezier()`, `ease`, `linear`), delays, and iteration counts.
  - Extract SMIL `<animate>`, `<animateTransform>`, and `<animateMotion>` timelines.
  - Lower all animations into a unified **Timeline Keyframe Intermediate Representation (IR)** normalized to frames (`fps` * `duration`).

## Stage 3: Path Math & Bezier Solver
- **Input**: SVG shape primitives + Timeline Keyframe IR.
- **Implementation**: Powered by `kurbo` / `lyon`.
- **Responsibilities**:
  - Convert SVG primitives (`<rect>`, `<circle>`, `<ellipse>`, `<polygon>`, `<polyline>`, `<line>`) into normalized cubic Bezier paths.
  - Compute path morphing interpolation compatibility (subdivision & vertex alignment) for animated `d` attributes.
  - Decompose SVG/CSS `transform` matrices into Lottie-compatible `anchor`, `position`, `scale`, `rotation`, and `skew` properties.

## Stage 4: Lottie JSON Generator
- **Input**: Normalized Lottie shapes, layers, and keyframed properties.
- **Responsibilities**:
  - Emit compliant Lottie schema structures (`v`, `fr`, `ip`, `op`, `w`, `h`, `layers`, `shapes`).
  - Map stroke styles (`stroke-linecap`, `stroke-linejoin`, `stroke-dasharray`, `stroke-dashoffset` -> Lottie Trim Paths).
  - Apply numeric precision rounding and redundant keyframe pruning to minimize JSON size.

## Stage 5: Packaging & DotLottie Bundler
- **Input**: Compiled Lottie JSON structure + metadata.
- **Responsibilities**:
  - Output minified or pretty-printed `.json`.
  - Optionally package into a `.lottie` (DotLottie v1/v2) ZIP archive containing `manifest.json` and compressed animation payloads.
