# svg2lottie online SVG to Lottie converter

[English](https://svg2lottie.pages.dev/) · [简体中文](https://svg2lottie.pages.dev/zh/) · [Gallery](https://svg2lottie.pages.dev/examples/) · [React Native guide](https://svg2lottie.pages.dev/react-native/) · [Root README](../README.md)

Astro generates the localized converter and [React Native guide](https://svg2lottie.pages.dev/react-native/) at build time. React hydrates the editor,
preview, timeline and export controls. The browser runs the public `svg2lottie`
package in a dedicated worker. The app sends no SVG or JSON to a server.
It loads the compiler, WASM, player and font from the same origin. Input
stays in the active page, so download before refreshing or changing language.

The [page catalog](src/site.ts) drives the bilingual sitemap (`hreflang`),
localized links and canonical URLs. [landing-content.ts](src/landing-content.ts)
supplies the comparison table, AI workflow copy, and FAQ shared across the
landing page, `FAQPage` structured data, and [llms-full.txt](src/pages/llms-full.txt.ts).
A top-level 404 page keeps missing routes from returning the converter.
[llms.txt](public/llms.txt) points to the docs and sample assets. The build
assembles [llms-full.txt](src/pages/llms-full.txt.ts) from the package README,
landing FAQ/comparison, mobile example and SVG fixture. It also compiles that
fixture to static JSON. Use [#pulse](https://svg2lottie.pages.dev/#pulse) to
open it directly in the editor.

The [gallery](https://svg2lottie.pages.dev/examples/) offers editable animations and a
[JSON catalog](https://svg2lottie.pages.dev/examples/catalog.json). Source files, downloads and
prompts are available in static HTML. The player pauses offscreen loops and
honors reduced motion. One-shot animations start on their finished frame.
See the [example guide](../examples/) for how to add a fixture and verify it.

## Development

Run from the repository root with Node.js 24 and npm.

```sh
npm ci --include=dev --engine-strict --ignore-scripts
npm run dev:app
```

```sh
npm exec -- playwright-core install chromium
npm run build:app
npm run test:app
```

The site limits input to 1 MiB, output to 8 MiB and worker time to 15 seconds.
These limits belong to the website. See the [compiler support matrix](../docs/supported-matrix.md)
for conversion behavior. The preview player receives only generated JSON.
Untrusted SVG stays in a text field and escaped React text nodes.

To test changes to the compiler itself, use `npm run dev` for the local
[playground](../README.md#playground). After a public release, update the
site in a follow-up commit with `npm install --workspace app --save-exact svg2lottie@latest`.
Review the lockfile and run the production site tests. This keeps builds
reproducible and avoids fetching a package before it has been published.

## Cloudflare Pages

The `svg2lottie` project uses the repository root, production branch `main`,
Node.js 24 and `SKIP_DEPENDENCY_INSTALL=true`. The build command is
`npm ci --ignore-scripts --include=dev --no-audit --no-fund && npm run build:app`.
Only `app/dist` is served. The [response headers](public/_headers) restrict
external requests. Preview deployments are disabled. No Cloudflare or npm
credentials are needed to build the site.

After a deployment, test the public site with
`CONVERTER_ORIGIN=https://svg2lottie.pages.dev npm run test:app`.

### Search discovery

The production Pages environment can provide `INDEXNOW_KEY`, a dedicated
32-character lowercase hexadecimal value. At the end of the static build,
Astro writes the public ownership proof required by [IndexNow](https://www.indexnow.org/documentation).
The filename and contents use this value. Never reuse a password or service
credential. Keep the value out of Git and logs. To rotate it, change the
production variable and rebuild.

The build makes no submissions. After checking the production deployment,
maintainers can notify IndexNow of changed canonical URLs on this host.
An accepted notification does not establish indexing or model training.
