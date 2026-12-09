# Feature Support Matrix

This document tracks the support status of SVG elements, CSS properties, and animation features in `svg2lottie`.

> **Note**: The repository is currently in the initial scaffolding phase. Features below reflect the **v0.1.0 Target Baseline** design and implementation roadmap.

**Legend**:
- 🎯 v0.1 Target (In Progress)
- 🚧 Planned / Backlog
- ❌ Not Planned / Out of Scope

---

## 1. SVG Elements

| Element | Status | Notes |
| :--- | :---: | :--- |
| `<svg>` | 🎯 | `viewBox`, `width`, `height` canvas mapping |
| `<g>` | 🎯 | Nested groups, inherited styles and transforms |
| `<path>` | 🎯 | `M`, `L`, `H`, `V`, `C`, `S`, `Q`, `T`, `A`, `Z` commands |
| `<rect>` | 🎯 | Including `rx`, `ry` rounded corners |
| `<circle>` / `<ellipse>` | 🎯 | Converted to cubic Bezier paths |
| `<line>` / `<polyline>` / `<polygon>` | 🎯 | Converted to open/closed shape paths |
| `<defs>` / `<use>` | 🚧 | Symbol and clipPath resolution |
| `<linearGradient>` / `<radialGradient>` | 🚧 | Planned for gradient fill/stroke support |
| `<text>` / `<tspan>` | 🚧 | Path outlining planned |
| `<filter>` | ❌ | Complex raster SVG filters are not supported by Lottie |

---

## 2. CSS & Presentation Attributes

| Property | Status | Lottie Mapping |
| :--- | :---: | :--- |
| `fill` / `fill-opacity` | 🎯 | Shape Fill (`fl`) |
| `stroke` / `stroke-width` / `stroke-opacity` | 🎯 | Shape Stroke (`st`) |
| `stroke-linecap` / `stroke-linejoin` | 🎯 | Stroke `lc` / `lj` properties |
| `stroke-dasharray` / `stroke-dashoffset` | 🚧 | Mapped to Dash (`d`) / Trim Paths (`tm`) |
| `opacity` | 🎯 | Layer / Group Transform Opacity (`o`) |
| `transform` (`translate`, `rotate`, `scale`, `matrix`) | 🎯 | Decomposed to `p`, `r`, `s`, `a` |
| `transform-origin` | 🚧 | Mapped to Lottie Anchor Point (`a`) |

---

## 3. Animation Features

| Feature | Status | Notes |
| :--- | :---: | :--- |
| CSS `@keyframes` | 🚧 | Transform, opacity, fill/stroke color interpolation |
| CSS `animation-timing-function` | 🚧 | `linear`, `ease`, `cubic-bezier(...)` |
| SMIL `<animate>` | 🚧 | Attribute keyframe extraction |
| SMIL `<animateTransform>` | 🚧 | Translate, rotate, scale timelines |
| SMIL `<animateMotion>` | 🚧 | Motion path translation and rotation |
| Path Morphing (`d` animation) | 🚧 | Vertex alignment & Bezier interpolation |
| `.lottie` (DotLottie) Output | 🚧 | Native ZIP archive with `manifest.json` |
