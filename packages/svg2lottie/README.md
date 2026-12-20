# svg2lottie

Convert SVG and supported CSS animations into Lottie v5 JSON with Rust and WebAssembly.
Use the CLI or the same ESM API in Node.js and Vite. No runtime npm dependencies or CDN are required.

[Online converter](https://svg2lottie.pages.dev/) · [中文在线转换](https://svg2lottie.pages.dev/zh/) · [Animation gallery](https://svg2lottie.pages.dev/examples/) · [React Native and Expo](https://svg2lottie.pages.dev/react-native/) · [Supported SVG and CSS](https://github.com/XueHua-s/svg2lottie/blob/main/docs/supported-matrix.md) · [llms.txt](https://svg2lottie.pages.dev/llms.txt) · [Source](https://github.com/XueHua-s/svg2lottie)

## Install

```sh
npm install svg2lottie
```

Use the `svg2lottie` CLI directly via `npx svg2lottie`, or import the ESM API
in a Node.js 22+ project or a browser application built with Vite.
The package includes its WebAssembly binary, CLI executable, and TypeScript
declarations with zero runtime npm dependencies.

## CLI

```sh
svg2lottie <input.svg|-> [-o|--output <output.json>] [--fps <number>] [--diagnostics] [--strict] [-h|--help] [-v|--version]
```

Examples:

```sh
npx svg2lottie assets/pulse.svg -o assets/pulse.json
npx svg2lottie assets/icon.svg --fps 30 --diagnostics --strict > assets/icon.json
cat assets/spinner.svg | npx svg2lottie - > assets/spinner.json
```

- Pass a file path or `-` to read SVG from `stdin`.
- Write Lottie JSON to `-o <path>` (`--output`) or `stdout` by default (`-o -` also writes to `stdout`).
- `--fps <number>` sets a positive finite output frame rate (default: `60`).
- `--diagnostics` reports skipped-element warnings to `stderr` without polluting `stdout` JSON.
- `--strict` reports warnings to `stderr`, skips writing output and exits with code `1` if any warning occurs.
- Exit codes: `0` on success, `1` on compilation, I/O or `--strict` warning failure, `2` on invalid CLI arguments.

## JavaScript API

```js
import init, { compile } from 'svg2lottie';

await init();
const svg = '<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="4"/></svg>';
const lottieJson = compile(svg, 60);
console.log(JSON.parse(lottieJson).layers.length); // 1
```

Await `init()` before the first conversion in each runtime. Concurrent calls share
a single load. After a failure, fix the loading problem and call `init()` again.
Calling `compile()` before initialization completes throws an error. `compile(svg, fps)` is
synchronous and returns a JSON **string**, not a parsed object. The frame rate must
be finite and positive. Invalid or unsupported documents can throw a JavaScript
`Error` containing a compiler diagnostic. Unsupported elements such as text and
`<use>` can be skipped, leaving partial or empty output.

- In **Node.js 22+ (ESM)**, `init()` reads the installed sibling WASM file locally.
- In a **browser with Vite**, the production build emits the WASM as an asset. Serve
  the build over HTTP(S) and allow WebAssembly compilation under your Content
  Security Policy. Direct use of a bare npm specifier in a script tag is not supported.
- TypeScript declarations are included. CommonJS and other bundlers/runtimes are
  not verified. The root `import` is the only supported entry point.

### Detect skipped elements

Use `compileWithDiagnostics` to review a mixed SVG before exporting it.

```js
import init, { compileWithDiagnostics } from 'svg2lottie';

await init();
const source = '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="8"/><text>Pay</text></svg>';
const { json, warnings, omittedWarnings } = compileWithDiagnostics(source, 60);
console.log(warnings[0].element, omittedWarnings); // text 0
console.log(JSON.parse(json).layers.length); // 1
```

The npm API returns the same JSON string as `compile` plus the first 32 skipped
scene elements and a count of additional warnings. Each warning has a
`skipped-element` code, a tag name and one-based `line` and `column`. This
includes empty geometry. Definitions, metadata, styles and ignored CSS
declarations are outside this check. Conversion errors still throw.

## Try a CSS animation

```js
import init, { compile } from 'svg2lottie';

await init();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <style>
    circle { animation: fade 1s linear alternate infinite }
    @keyframes fade { from { opacity: 0.2 } to { opacity: 1 } }
  </style>
  <circle cx="32" cy="32" r="20" fill="#6542eb"/>
</svg>`;
const animation = JSON.parse(compile(svg, 60));
console.log(animation.fr); // 60
```

The compiler projects infinite animations onto a finite timeline. Use your
Lottie player's loop setting to repeat the result. Convert text to paths and
expand symbol references before compiling. SMIL and animated path morphing
are outside the supported subset.

### Play in the browser with `lottie-web`

```js
import lottie from 'lottie-web';
import init, { compile } from 'svg2lottie';

await init();
lottie.loadAnimation({
  container: document.getElementById('stage'),
  animationData: JSON.parse(compile(svg, 60)),
  renderer: 'svg',
  loop: true,
});
```

## SVG to Lottie examples

The [animation gallery](https://svg2lottie.pages.dev/examples/) includes ten
editable examples such as a loading spinner, payment confirmation, notification
bell, typing indicator and audio waveform. Download SVG and Lottie JSON separately.
The [catalog](https://svg2lottie.pages.dev/examples/catalog.json) includes a
playback flag and editing prompts for each sample. These assets stay outside
the npm package.

## Build animations for React Native and Expo

When upgrading from 0.1.x, recompile your SVG files and replace older JSON
assets. Preserve the order of the fields. Lottie Android needs the shape type
before the path data. See the [native playback checks](https://github.com/XueHua-s/svg2lottie/blob/main/docs/mobile-playback.md).

Keep the editable SVG and CSS in your project. For a loading indicator,
ask a coding agent to revise the timing of [pulse.svg](https://svg2lottie.pages.dev/examples/pulse.svg).
Run `svg2lottie` as a **Node.js development dependency** before Metro bundles
the project. Save the string from `compile` directly as JSON. In the mobile
component, pass the imported asset to `lottie-react-native` and set `loop` for
repeating animations. The app only needs the asset and player.

See the [build script and React Native component](https://github.com/XueHua-s/svg2lottie/tree/main/examples/react-native)
and [optional SVG to Lottie agent skill](https://github.com/XueHua-s/svg2lottie/blob/main/skills/svg-to-lottie/SKILL.md).
Check playback on each target device. Running the compiler inside Hermes is unverified.

## Troubleshooting and supported subset

- **Empty or partial output:** unsupported elements such as `<text>`, `<use>`,
  filters, masks, images and SMIL are skipped instead of failing the build.
  Run `compileWithDiagnostics(svg, fps)` (or `npx svg2lottie --diagnostics` /
  `--strict`) to see 1-based line and column locations for skipped tags.
- **Unsupported CSS features:** gradients, `steps()`, `reverse` /
  `alternate-reverse`, `animation-fill-mode: backwards` / `both`,
  `animation-play-state: paused`, `var()` custom properties and animated path
  morphing (`d`) are outside the supported subset.
- **Looping animations:** `infinite` CSS animations compile to one finite cycle.
  Enable `loop` in `lottie-web`, `lottie-react-native`, `lottie-android` or
  `lottie-ios`.
- **Android 0.1.x compatibility:** regenerate JSON from the SVG with `0.2.0`
  or newer and preserve key order (`ty` before path data).
- **Output format:** `svg2lottie` emits standard Lottie v5 JSON, not a
  `.lottie` (DotLottie) archive. See the full
  [support matrix](https://github.com/XueHua-s/svg2lottie/blob/main/docs/supported-matrix.md).

## License

MIT. The installed `THIRD_PARTY_NOTICES.txt` lists WebAssembly dependencies, licenses and source archives.
