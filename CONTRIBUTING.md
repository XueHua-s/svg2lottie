# Contributing to svg2lottie

Check the [support matrix](docs/supported-matrix.md) before proposing a new conversion capability. See the [maintenance policy](docs/maintenance.md) for triage, the [Code of Conduct](CODE_OF_CONDUCT.md) for community standards, and the [Security Policy](SECURITY.md) for private reports.

## Development setup

Install Git, [rustup](https://rustup.rs/), and Node.js with npm. Follow the Node version range in [`playground/package.json`](playground/package.json); compiler CI uses Node.js 22. Rustup reads [`rust-toolchain.toml`](rust-toolchain.toml) for Rust, `rustfmt`, Clippy, and `wasm32-unknown-unknown`.

From the repository root, run `./scripts/preflight.sh fast` for the line cap, Rust formatting and playground lint. For full compiler verification install the pinned tools and use the same command as [compiler CI](.github/workflows/ci.yml):

```sh
cargo install wasm-pack --version 0.13.1 --locked
cargo install cargo-audit --version 0.23.0 --locked --no-default-features
./scripts/preflight.sh full
```

Full mode adds Clippy, tests, the WASM target and web build, playground typecheck/build, dependency audits, and WASM smoke. Use `./scripts/preflight.sh --help` for details. Package work must also pass the no-publish pack and clean-consumer checks in the [release guide](docs/releasing.md); the Vite app is not the npm package.

Git hooks are opt-in. If you have no existing hooks or `core.hooksPath`, enable the [checked-in hooks](.githooks/) with `git config --local core.hooksPath .githooks`. Otherwise chain them from your hooks instead of overriding existing settings. Pre-commit checks staged whitespace, checks the production line cap against the index, and runs fast preflight; the commit-message hook checks Conventional Commit subjects. Neither replaces the full CI check.

After full preflight, start the playground with `npm --prefix playground run dev`. For a direct build and launch see the [playground instructions](README.md#playground). Do not commit generated `pkg/`, `node_modules/`, `dist/`, WASM, or tarball output.

## Changes and tests

- Open a focused change against `main`. Keep it at the [owning boundary](docs/architecture.md) and preserve unrelated work. Use a [Conventional Commit](https://www.conventionalcommits.org/en/v1.0.0/) such as `fix(parser): handle inherited stroke opacity`.
- Production source must fit within 300 physical lines, including blank and comment lines. Run `node scripts/check-source-lines.mjs` before handing off. Split by coherent responsibility, not line count; do not move source under test or generated paths to bypass the gate.
- Cover behavior changes with a minimal SVG/CSS regression in the owning module or `crates/core/tests/`, including expected output and relevant error/unsupported behavior. Use `fixtures/` for shared examples; do not include private inputs. For a behavior-preserving restructure, keep the existing tests and fixtures passing.
- Update both READMEs when public usage or setup changes, the support matrix for conversion changes, architecture when responsibilities move, and the [changelog](CHANGELOG.md) for user-visible changes. Do not claim browser equivalence, registry publication, or a package target without evidence.

## Pull requests

Use the [PR template](.github/PULL_REQUEST_TEMPLATE.md). Explain what changed, why, and the compatibility impact. Link the issue where applicable and include a minimal safe reproduction with FPS, runtime, and expected behavior for conversion changes. Record the actual checks you ran and call out checks that failed, were blocked, or were not run. For rendering changes, include a captured comparison and environment when available; structural smoke tests are not proof of matching visuals.

Maintainers review scope, correctness, documentation and actual check results before deciding to merge. These expectations do not imply a particular branch-protection setting or automated approval. Do not request credentials, push a release tag, publish a package, or change remote visibility in a code PR. See [agent working rules](AGENTS.md) for scope and verification boundaries.
