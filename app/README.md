# Online SVG to Lottie converter

[English](https://svg2lottie.pages.dev/) · [简体中文](https://svg2lottie.pages.dev/zh/)

Astro generates both localized pages at build time. React hydrates the editor,
preview, timeline and export controls. The browser runs the public `svg2lottie`
package in a dedicated worker. The app sends no SVG or JSON to a server.
It loads the compiler, WASM, player and font from the same origin. Input
stays in the active page, so download before refreshing or changing language.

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
