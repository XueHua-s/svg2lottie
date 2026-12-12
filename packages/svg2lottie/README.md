# svg2lottie

Compile an SVG string with supported embedded CSS animations to Lottie v5 JSON. This
alpha package does not render animations or support the full SVG and CSS specifications.
It has no runtime npm dependencies and does not fetch from a CDN.

`@xuehua-s/svg2lottie` is the intended restricted npm name, pending scope ownership
and first release. To test an unpublished build, install its verified tarball in a
separate consumer project:

```sh
npm install /absolute/path/to/xuehua-s-svg2lottie-0.1.0-alpha.tgz
```

After a restricted release, an npm user with read access can install by name:

```sh
npm install @xuehua-s/svg2lottie@alpha
```

## Usage

```js
import init, { compile } from '@xuehua-s/svg2lottie';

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

- **Node.js 22+ (ESM):** `init()` reads the installed sibling WASM file; the
  install and conversion do not need runtime downloads.
- **Browser with Vite:** the production build emits the WASM as an asset. Serve
  the build over HTTP(S) and allow WebAssembly compilation under your Content
  Security Policy. Direct use of a bare npm specifier in a script tag is not supported.
- TypeScript declarations are included. CommonJS and other bundlers/runtimes are
  not verified. The root `import` is the only supported entry point.
