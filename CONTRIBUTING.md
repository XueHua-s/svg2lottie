# Contributing to svg2lottie

First off, thank you for considering contributing to `svg2lottie`! Modern, high-performance tooling thrives when supported by a vibrant, passionate community.

Please take a moment to review this document to ensure a smooth and pleasant collaboration process. All contributors and participants are expected to adhere to our [Code of Conduct](CODE_OF_CONDUCT.md).

---

## 🛠️ Prerequisites & Local Development Environment

To build, test, and contribute to `svg2lottie`, please make sure your local environment has the following tools installed:

1. **Rust Toolchain**:
   - Install via [rustup](https://rustup.rs/):
     ```bash
     curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
     ```
   - Target Rust stable (version `1.78+` recommended).
   - Rust components:
     ```bash
     rustup component add rustfmt clippy
     rustup target add wasm32-unknown-unknown
     ```
2. **wasm-pack**:
   - For compiling Rust crates to WebAssembly:
     ```bash
     cargo install wasm-pack
     ```
3. **Node.js & Package Manager**:
   - Node.js `v20+` LTS.
   - We recommend [pnpm](https://pnpm.io/) (`corepack enable pnpm` or `npm install -g pnpm`).

---

## 🌿 Branching Strategy

We follow a structured Git branching workflow:

- **`main`**: Production-ready branch. Always keep it stable and deployable. Direct pushes to `main` are restricted.
- **Feature Branches**: Branch off from `main` with naming pattern:
  - `feat/<feature-name>` (e.g., `feat/css-transform-matrix`)
  - `fix/<bug-description>` (e.g., `fix/radial-gradient-parser`)
  - `docs/<doc-topic>` (e.g., `docs/update-pipeline-diagram`)
  - `refactor/<module>` (e.g., `refactor/kurbo-path-reducer`)
- **Release Branches**: `release/vX.Y.Z` for preparing tagged production releases.

---

## ✍️ Conventional Commits Specification

We strictly follow the [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/) specification. All commit messages must follow this structure:

```text
<type>(<optional scope>): <description>

[optional body]

[optional footer(s)]
```

### Allowed Types

| Type | Purpose | Example |
| :--- | :--- | :--- |
| `feat` | A new feature or capability | `feat(parser): add support for svg stroke-dashoffset animation` |
| `fix` | A bug fix | `fix(lottie): correct keyframe bezier tangent inversion` |
| `docs` | Documentation only changes | `docs: add compiler architecture pipeline documentation` |
| `style` | Code style changes (formatting, missing semicolons, etc.) | `style: apply cargo fmt across workspace` |
| `refactor` | Code refactoring without changing observable behavior | `refactor(math): simplify cubic bezier root solver` |
| `perf` | Performance improvement | `perf(wasm): reduce binary footprint with lto and opt-level` |
| `test` | Adding or correcting tests | `test(e2e): add golden test for smil motion path` |
| `chore` | Maintenance, dependencies, CI configuration | `chore(ci): enable caching for cargo dependencies` |

### Breaking Changes
Mark breaking changes by adding an exclamation mark `!` before the colon or by including `BREAKING CHANGE:` in the footer:
```text
feat(core)!: migrate IR from float64 to kurbo BezPath representation
```

---

## 🧪 Development & Quality Assurance Workflow

Before submitting a Pull Request, run the following verification pipeline locally:

```bash
# 1. Format code
cargo fmt --all --check

# 2. Run Clippy linter with strict warning checks
cargo clippy --workspace --all-targets --all-features -- -D warnings

# 3. Execute all unit and integration tests
cargo test --workspace --all-features

# 4. Build WASM package
wasm-pack build crates/svg2lottie-wasm --target web

# 5. Lint & check playground (if modified)
pnpm --filter playground lint
pnpm --filter playground build
```

---

## 🚀 Pull Request Checklist

1. **Fork & Branch**: Create a descriptive feature or fix branch from `main`.
2. **Atomic Commits**: Ensure commits are logical and conform to Conventional Commits.
3. **Tests**: Add unit tests or visual regression test fixtures under `tests/fixtures/` for any new parser or compiler feature.
4. **Documentation**: Update `README.md`, `README.zh-CN.md`, or relevant files in `docs/` if modifying public APIs or behavior.
5. **PR Description**: Fill out all sections in the [Pull Request Template](.github/PULL_REQUEST_TEMPLATE.md).
6. **Pass CI**: Ensure all GitHub Actions checks are green.
