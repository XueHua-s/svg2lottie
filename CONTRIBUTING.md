# Contributing to svg2lottie

Check the [support matrix](docs/supported-matrix.md) before proposing a new conversion capability. See the [maintenance policy](docs/maintenance.md) for triage, the [Code of Conduct](CODE_OF_CONDUCT.md) for community standards, and the [Security Policy](SECURITY.md) for private reports.

## Development setup

Install Git, [rustup](https://rustup.rs/), and Node.js with npm. CI uses Node.js 24. Astro requires at least Node.js 22.23.4 for development. The [root manifest](package.json) lists development versions. The packaged Node entry requires Node.js 22+. Rustup reads [rust-toolchain.toml](rust-toolchain.toml) for Rust, rustfmt, Clippy and the WASM target. Use a checkout that preserves symlinks so Cargo can see the shared SVG fixtures.

Use npm from the root. One lockfile covers the library workspace, playground and public website. `./scripts/preflight.sh fast` installs locked dependencies, compiles and runs the line checker, runs the tool and loader tests, checks Rust formatting, and lints all TypeScript. For the playground or full verification, install the following tools.

```sh
cargo install wasm-pack --version 0.13.1 --locked
cargo install cargo-audit --version 0.23.0 --locked --no-default-features
npm ci --include=dev --engine-strict --ignore-scripts
npm exec -- playwright-core install chromium
```

For the [public converter](app/README.md), `npm run dev:app` uses the published npm package with no local Rust build. For compiler development use `npm run dev`. It builds the WASM and TypeScript library before starting Vite. The Rust audit requires cargo-audit. The browser and package checks need Chromium. On Linux, use `playwright-core install --with-deps chromium` if the system libraries are missing.

| Root command | Checks |
| --- | --- |
| `npm run check` | Fast preflight |
| `./scripts/preflight.sh rust` | Fast checks, Clippy, workspace tests, wasm32 target, RustSec, and tests from an unpacked core crate |
| `npm run build:app` and `npm run test:app` | Type-check and build the static site, then test import, playback and downloads in Chromium |
| `npm run verify:web` | Build the library, playground and static site, check TypeScript, then test WASM and Chromium rendering |
| `npm test` or `./scripts/preflight.sh full` | Rust preflight, npm audit and web verification |
| `npm run pack:verify` | Fresh web verification and the [independent tarball test](docs/releasing.md#pack-and-test-without-credentials) |

CI shares the web build across browser and package verification. Merging a package version increase into `main` triggers [public npm publication](docs/releasing.md#release-a-version-from-main) after both checks pass. Reserve version changes for approved releases. Run both full and pack checks for changes to packaging or releases. Install dependencies before invoking standalone npm scripts. Run `npm run build:lib` before `npm run typecheck` to generate WASM declarations.

Git hooks are opt-in. If you have no existing hooks or `core.hooksPath`, enable the [checked-in hooks](.githooks/) with `git config --local core.hooksPath .githooks`. Otherwise chain them from your hooks instead of overriding existing settings. Pre-commit checks staged whitespace, checks the production line cap against the index, and runs fast preflight; the commit-message hook checks Conventional Commit subjects. Neither replaces the full CI check.

Do not commit generated checker JavaScript, `pkg/`, `node_modules/`, `dist/`, WASM, or tarballs. The [playground instructions](README.md#playground) describe the preview and export controls.

## Changes and tests

- Open a focused change against `main`. Keep it at the [owning boundary](docs/architecture.md) and preserve unrelated work. Use a [Conventional Commit](https://www.conventionalcommits.org/en/v1.0.0/) such as `fix(parser): handle inherited stroke opacity`.
- Production source must fit within 300 physical lines, including blank and comment lines. Run `npm run check:lines` to compile and run the gate. Use `node scripts/check-source-lines.mjs` to rerun it. Split by coherent responsibility, not line count; do not move source under test or generated paths to bypass the gate.
- Cover behavior changes with a minimal SVG/CSS regression in the owning module or `crates/core/tests/`, including expected output and relevant error/unsupported behavior. Use `fixtures/` for shared examples; do not include private inputs. For a behavior-preserving restructure, keep the existing tests and fixtures passing.
- Update both READMEs when public usage or setup changes, the support matrix for conversion changes, architecture when responsibilities move, and the [changelog](CHANGELOG.md) for user-visible changes. Do not claim browser equivalence, registry publication, or a package target without evidence.

## Pull requests

Use the [PR template](.github/PULL_REQUEST_TEMPLATE.md). Explain what changed, why, and the compatibility impact. Link the issue where applicable and include a minimal safe reproduction with FPS, runtime, and expected behavior for conversion changes. Record the actual checks you ran and call out checks that failed, were blocked, or were not run. For rendering changes, include a captured comparison and environment when available; structural smoke tests are not proof of matching visuals.

Maintainers review scope, correctness, documentation and actual check results before deciding to merge. These expectations do not imply a particular branch-protection setting or automated approval. Do not request credentials, push a release tag, publish a package, or change remote visibility in a code PR. See [agent working rules](AGENTS.md) for scope and verification boundaries.
