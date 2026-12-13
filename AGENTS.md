# Working on svg2lottie

`svg2lottie` compiles a documented subset of SVG and embedded CSS animation into Lottie JSON. It is not a browser SVG renderer, a CLI, or a DotLottie packager. Treat the [support matrix](docs/supported-matrix.md) as the input/output contract and the [architecture guide](docs/architecture.md) as the ownership map.

## Own the change at the right boundary

| Area | Owns | Does not own |
| --- | --- | --- |
| `crates/core/src/parser/` | SVG/XML, CSS cascade and keyframes, input diagnostics, scene IR construction | Lottie property encodings or output frame projection |
| `crates/core/src/ir.rs` and `geometry.rs` | Typed scene and track contracts; path geometry and measurements, respectively | Browser globals, package I/O, or CSS cascade |
| `crates/core/src/timeline/` | Composition horizon, track projection and easing in frame coordinates | XML/CSS syntax or Lottie JSON |
| `crates/core/src/lottie/` | Lottie layer, shape, property and dash encodings | Input parsing or a second timeline resolver |
| `crates/wasm/`, `packages/`, `playground/`, `app/` | JS binding, distribution, local playground, and the public Astro/React converter respectively | A second conversion implementation or browser state in the core |
| `scripts/`, `.githooks/`, `.github/workflows/` | Reusable local gates, opt-in hooks, and CI/release orchestration | Product rules or release authorization |

- Inspect `git status --short` and the relevant tests first. Preserve other contributors' changes; take only your assigned files in parallel work and coordinate shared contracts before editing across boundaries.
- Keep each change atomic: one observable behavior or maintenance concern, with its test and documentation. Keep each module deep: one kind of knowledge, a smaller interface than implementation, and an explicit contract. Keep internals private by default. Do not split by arbitrary line ranges, introduce forwarding wrappers just to meet the limit, or duplicate rules across modules.
- Production source files must not exceed **300 physical lines**, including comments, blank lines, and an unterminated final line. Build and run the checker with `npm run check:lines` and rerun it with `node scripts/check-source-lines.mjs`. Preflight covers tracked and non-ignored untracked Rust, JS/TS (including declarations), CSS/HTML/Astro, supported script extensions, and extensionless files in `scripts/` or `.githooks/`. The checker exempts dedicated Rust test paths and its own test. Ignored, untracked build and dependency outputs are not checked. Never move production logic into an exempt path or add an exclusion to avoid a refactor.
- Do not land stubs, placeholder exports, suppressed or skipped checks, fake examples, or silent fallback behavior in place of implementation. Prefer existing typed errors to panics on invalid input. Preserve native and JS entry points and compatibility unless the change explicitly includes a documented break.

## Prove the change

- Changes to compile behavior need a minimal, shareable regression test in the owning module or `crates/core/tests/`. Assert semantic output and relevant failure paths, not just successful serialization. Shared examples used by several consumers belong in `fixtures/`. Never include proprietary SVGs or secrets.
- Run targeted tests while iterating, then `./scripts/preflight.sh fast`. Run `./scripts/preflight.sh full` before handing off code or workflow changes; see [development setup](CONTRIBUTING.md#development-setup). When packaging or release behavior is in scope, also run the no-publish pack and clean-consumer verification from the [release guide](docs/releasing.md). Fast mode does not stand in for full mode or the package check.
- Update both root READMEs if setup, usage or public promises change, the support matrix when accepted/ignored/rejected behavior changes, the architecture guide when ownership changes, and the changelog for user-visible changes. Use the [PR checklist](.github/PULL_REQUEST_TEMPLATE.md). Report commands, observed results, and anything blocked or not run separately.
- Review `git diff --check` and the staged content. Do not commit generated WASM/JS, `.tgz` files, build output, dependencies, credentials, or unrelated lockfile changes. If committing as part of the task, use a focused Conventional Commit, e.g. `fix(timeline): preserve terminal opacity`.
- Local work does not authorize pushing, tagging releases, dispatching workflows, publishing packages, uploading private artifacts, changing repository/registry settings, or handling release credentials. These are explicit maintainer actions; do not perform them as routine implementation or verification steps.

## Change the package version only on explicit request

- Keep `[workspace.package].version` in [Cargo.toml](Cargo.toml) unchanged unless the user explicitly asks to update the package version. A request to implement features, commit, push, deploy or publish does not by itself authorize a version bump. Record pending user-visible changes under `[Unreleased]` in [CHANGELOG.md](CHANGELOG.md).
- When the user requests a version update, follow any target version or increment they specify. If they delegate the choice, use semantic versioning and explain the change. Follow the [release guide](docs/releasing.md) to keep the manifests and lockfile in sync.
- A version increase pushed to `main` can trigger automatic npm publication. Before pushing, check the release plan against the previous remote `main` commit. For work without a version change, verify `publish=false`.

## Load the relevant skill

| Trigger | Skill |
| --- | --- |
| Design, split, or review an API or module | [software-design-philosophy](.agents/skills/software-design-philosophy/SKILL.md) |
| Change or review SVG/CSS acceptance, timing, geometry, Lottie output, or a compiler bug | [svg2lottie-compiler-regression](.agents/skills/svg2lottie-compiler-regression/SKILL.md) |
| Diagnose a preflight failure or review CI gates, packaging, or release preparation | [svg2lottie-release-readiness](.agents/skills/svg2lottie-release-readiness/SKILL.md) |
| Before reporting completion or claiming a check passed | [verification-before-completion](.agents/skills/verification-before-completion/SKILL.md) |

Skills are task-specific guidance, not permission to change scope or perform remote actions. For red/green verification after a fix exists, compare against an isolated unfixed copy; never revert the working checkout or modify files during a read-only review. See the [skill review and provenance notes](.agents/skills/README.md) before adding or updating one.
