# svg2lottie

Convert SVG and supported CSS animations into Lottie v5 JSON with Rust and WebAssembly.
Use the same ESM API in Node.js and Vite. No runtime npm dependencies or CDN are required.

[Online converter](https://svg2lottie.pages.dev/) · [React Native and Expo](https://svg2lottie.pages.dev/react-native/) · [Supported SVG and CSS](https://github.com/XueHua-s/svg2lottie/blob/main/docs/supported-matrix.md) · [Source](https://github.com/XueHua-s/svg2lottie)

## Install

```sh
npm install svg2lottie
```

Use an ESM project with Node.js 22+ or a browser application built with Vite.
The package includes its WebAssembly binary and TypeScript declarations.

## Usage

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

## SVG to Lottie examples

The [animation gallery](https://svg2lottie.pages.dev/examples/) includes nine
editable examples such as a loading spinner, payment confirmation, notification
bell, typing indicator and audio waveform. Download SVG and Lottie JSON separately.
The [catalog](https://svg2lottie.pages.dev/examples/catalog.json) includes a
playback flag and editing prompts for each sample. These assets stay outside
the npm package.

## Build animations for React Native and Expo

Keep the editable SVG and CSS in your project. For a loading indicator,
ask a coding agent to revise the timing of [pulse.svg](https://svg2lottie.pages.dev/examples/pulse.svg).
Run `svg2lottie` as a **Node.js development dependency** before Metro bundles
the project. Save the string from `compile` directly as JSON. In the mobile
component, pass the imported asset to `lottie-react-native` and set `loop` for
repeating animations. The app only needs the asset and player.

See the [build script and React Native component](https://github.com/XueHua-s/svg2lottie/tree/main/examples/react-native)
and [optional SVG to Lottie agent skill](https://github.com/XueHua-s/svg2lottie/blob/main/skills/svg-to-lottie/SKILL.md).
Check playback on each target device. Running the compiler inside Hermes is unverified.

## License

MIT. The installed `THIRD_PARTY_NOTICES.txt` lists WebAssembly dependencies, licenses and source archives.
