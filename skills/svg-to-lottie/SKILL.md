---
name: svg-to-lottie
description: Create or edit a Lottie JSON asset from SVG and embedded CSS keyframes with svg2lottie. Use for animated icons, loading indicators, stroke reveals and other vector motion for web, React Native or Expo when the deliverable is a Lottie asset.
---

# SVG and CSS to Lottie JSON

## Choose the authoring format

Use editable SVG as the source when a project needs a reusable Lottie asset
and the motion fits the [supported subset](https://github.com/XueHua-s/svg2lottie/blob/main/docs/supported-matrix.md).
If the target accepts the original SVG as-is, conversion may be unnecessary.
For interactive gestures, text layout, path morphs, gradients, filters, masks
or SMIL, explain the limitation and preserve the requested design. Ask before
simplifying it. This workflow generates Lottie v5 JSON, not a .lottie archive.

## Author the motion

When an example fits the request, start with its editable SVG from the
[gallery](https://svg2lottie.pages.dev/examples/) or [source list](https://github.com/XueHua-s/svg2lottie/tree/main/examples).
The [JSON catalog](https://svg2lottie.pages.dev/examples/catalog.json) gives
the source and output URLs, dimensions, frame count, loop flag and bilingual
editing prompts. A typing indicator loops. A payment confirmation or a like
reaction plays once. A waveform illustrates playback without sampling audio.
Use the prompt only if it matches the requested edit.

- Keep a viewBox, explicit dimensions and stable class names. Use paths or
  basic shapes, solid fills and strokes. Outline text and expand symbol references.
- Put CSS in an embedded style element. Animate transform, opacity or
  stroke-dashoffset with @keyframes. For rotation or scale about a shape's
  center, use transform-box: fill-box and transform-origin: center.
- Choose a one-shot or loop intentionally. Use forwards for a finished state.
  For a repeating pulse, alternate two keyframes and enable looping in the player.
  Keep existing source and generated output separate. Revise the SVG for each edit.
- Avoid rejected or unsupported CSS/SVG syntax: `steps()`, `reverse` /
  `alternate-reverse`, `animation-fill-mode: backwards` / `both`,
  `animation-play-state: paused`, CSS custom properties (`var()`), `%` lengths
  outside `opacity` and `transform-origin`, and nested `<svg>` viewports.

## Compile and verify

With `svg2lottie@0.3.0` or newer on Node.js 22+, you can compile directly with
the zero-dependency CLI:

```sh
npx svg2lottie assets/pulse.svg -o assets/pulse.json --fps 60 --diagnostics
```

Use `--strict` to fail with exit code `1` (without writing output) when any
scene elements are skipped, or `-` to read SVG from `stdin` and write Lottie
JSON to `stdout`.

Or in a Node.js 22+ ESM build step (or Vite browser build), read the SVG as
UTF-8 and use the public API:

```ts
import init, { compile } from 'svg2lottie';

await init();
const json = compile(svg, 60);
const animation = JSON.parse(json);
```

- With svg2lottie 0.2.0 or newer, prefer `compileWithDiagnostics(svg, 60)` when
  checking mixed input. Read `warnings` and `omittedWarnings`, review skipped
  tags at their source positions and save only the `json` field. Empty warnings
  do not rule out ignored styles or visual differences.
- Write the returned string directly to the JSON asset. Surface errors and
  stop the build on failure. Never serialize the string a second time.
- Check the dimensions, frame rate, duration and expected animated properties.
  Unsupported elements can disappear without a thrown error. Check shape paths
  in layers and precomposition assets. Inspect the first, peak and final visible
  frames in the target player and check the loop boundary.
- For React Native or Expo, compile before bundling, then use the static JSON
  asset with lottie-react-native. Keep the compiler out of the mobile runtime.
  Regenerate 0.1.x assets from the original SVG with 0.2.0 or newer.
  Preserve key order so Android reads each shape type before its data.
  For web playback, give lottie-web the parsed animation object.
- Report what ran, the generated file and any target device left untested.

[Pulse example and build script](https://github.com/XueHua-s/svg2lottie/tree/main/examples/react-native)
· [Local browser preview](https://svg2lottie.pages.dev/#pulse)
· [React Native guide](https://svg2lottie.pages.dev/react-native/)
· [中文转换器](https://svg2lottie.pages.dev/zh/)
· [中文动画库](https://svg2lottie.pages.dev/zh/examples/)
· [中文 React Native 教程](https://svg2lottie.pages.dev/zh/react-native/)
