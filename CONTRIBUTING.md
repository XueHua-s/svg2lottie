# Contributing to svg2lottie

Thanks for your interest in contributing. This project is an alpha Rust/WASM library with a small private Vite playground; please check the [support matrix](docs/supported-matrix.md) before proposing behavior or relying on a conversion feature. This repository does not currently provide a CLI or a published `svg2lottie` npm package. See the [Code of Conduct](CODE_OF_CONDUCT.md) and [Security Policy](SECURITY.md) before participating or reporting a vulnerability.

## Development setup

Install a current stable Rust toolchain with `rustfmt`, `clippy`, and the `wasm32-unknown-unknown` target using [rustup](https://rustup.rs/). The project uses the Rust 2021 edition. To build the WASM package and playground, also install Node.js and npm, then install `wasm-pack` using its [official installation instructions](https://rustwasm.github.io/wasm-pack/installer/).

The core and WASM crates are workspace members. The npm project is only the private playground (`playground/package.json` has `"private": true`); it is not an installable/published compiler package.

From the repository root, run the same checks used by CI:

```sh
cargo fmt --all --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo test --workspace --all-features
cargo check --workspace --target wasm32-unknown-unknown
wasm-pack build crates/wasm --target web --release --out-dir ../../playground/src/pkg
npm --prefix playground ci
npm --prefix playground run build
node scripts/smoke-wasm.mjs
```

The generated `playground/src/pkg/` output is ignored by Git. The smoke script requires the WASM package from the preceding build. To run the Vite playground after those steps:

```sh
npm --prefix playground run dev
```

Open the local URL printed by Vite. Do not commit generated `pkg/`, `node_modules/`, or `dist/` output.

## Changes and tests

- Keep changes focused and use a descriptive branch name if you work in a branch (for example, `fix/css-cascade` or `docs/support-matrix`). Use the repository's normal review workflow; this guide does not imply a particular branch-protection setting.
- For parser/compiler changes, add or adjust unit tests and representative SVG fixtures under the repository-root `fixtures/` directory. Integration tests live in `crates/core/tests/`.
- Check both successful output and unsupported/invalid inputs where relevant. Keep feature claims aligned with implementation and update the support matrix when the supported behavior changes.
- For WASM or playground changes, run the corresponding package build, npm build, and smoke checks from the command list above.
- Avoid unrelated formatting, generated files, dependency updates, and changes to `Cargo.lock`/`package-lock.json` unless required by the contribution.

## Pull requests

1. Open a focused pull request against the repository's target branch using the [pull request template](.github/PULL_REQUEST_TEMPLATE.md). Describe the problem, implementation, compatibility impact, and tests run; link related issues where applicable.
2. Include a minimal SVG/CSS reproduction or expected output details for conversion changes. Do not include secrets, personal data, or third-party assets you are not permitted to share.
3. Update the English and Chinese READMEs, architecture, or support matrix when public behavior or documented setup changes.
4. Respond to review feedback and update the PR description when the scope or verification changes. Merge approval and CI status are handled by the repository maintainers.

Commit messages using [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) are preferred (for example, `fix(parser): handle inherited stroke opacity` or `docs: clarify alpha package boundaries`).
