# Contributing to svg2lottie

Thanks for your interest in contributing. This project is an alpha Rust/WASM library with a small private Vite playground; please check the [support matrix](docs/supported-matrix.md) before proposing behavior or relying on a conversion feature. This repository does not currently provide a CLI or a published `svg2lottie` npm package. See the [Code of Conduct](CODE_OF_CONDUCT.md) and [Security Policy](SECURITY.md) before participating or reporting a vulnerability.

## Development setup

Install [rustup](https://rustup.rs/) and a Node.js version allowed by [`playground/package.json`](playground/package.json), with npm. Rustup uses [`rust-toolchain.toml`](rust-toolchain.toml) to select the pinned Rust version, `rustfmt`, Clippy, and the `wasm32-unknown-unknown` target. CI uses Node.js 22.

Install the pinned WASM builder and Rust dependency auditor for the full check:

```sh
cargo install wasm-pack --version 0.13.1 --locked
cargo install cargo-audit --version 0.23.0 --locked --no-default-features
```

The core and WASM crates are workspace members. The npm project is only the private playground (`playground/package.json` has `"private": true`); it is not an installable/published compiler package.

From the repository root, run `./scripts/preflight.sh fast` for Rust formatting and playground linting, or run the same full check as CI:

```sh
./scripts/preflight.sh full
```

Full mode also runs Clippy, Rust tests, the WASM target check, Rust and npm dependency audits, the release WASM package build, playground type checking and build, and the WASM smoke test. Use `./scripts/preflight.sh --help` for details, including opt-in Git hooks.

The generated `playground/src/pkg/` output is ignored by Git. To run the Vite playground after the full check:

```sh
npm --prefix playground run dev
```

Open the local URL printed by Vite. Do not commit generated `pkg/`, `node_modules/`, or `dist/` output.

## Changes and tests

- Keep changes focused and use a descriptive branch name if you work in a branch (for example, `fix/css-cascade` or `docs/support-matrix`). Use the repository's normal review workflow; this guide does not imply a particular branch-protection setting.
- For parser/compiler changes, add or adjust unit tests and representative SVG fixtures under the repository-root `fixtures/` directory. Integration tests live in `crates/core/tests/`.
- Check both successful output and unsupported/invalid inputs where relevant. Keep feature claims aligned with implementation and update the support matrix when the supported behavior changes.
- For WASM or playground changes, run the full preflight so the playground builds and the smoke test runs against the generated WASM package.
- Avoid unrelated formatting, generated files, dependency updates, and changes to `Cargo.lock`/`package-lock.json` unless required by the contribution.

## Pull requests

1. Open a focused pull request against the repository's target branch using the [pull request template](.github/PULL_REQUEST_TEMPLATE.md). Describe the problem, implementation, compatibility impact, and tests run; link related issues where applicable.
2. Include a minimal SVG/CSS reproduction or expected output details for conversion changes. Do not include secrets, personal data, or third-party assets you are not permitted to share.
3. Update the English and Chinese READMEs, architecture, or support matrix when public behavior or documented setup changes.
4. Respond to review feedback and update the PR description when the scope or verification changes. Merge approval and CI status are handled by the repository maintainers.

Commit messages using [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) are preferred (for example, `fix(parser): handle inherited stroke opacity` or `docs: clarify alpha package boundaries`).
