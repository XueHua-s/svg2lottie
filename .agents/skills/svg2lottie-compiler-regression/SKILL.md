---
name: svg2lottie-compiler-regression
description: >-
  Reproduce and verify svg2lottie conversion defects and semantic changes. Use
  when changing or reviewing SVG/CSS parsing, time projection, geometry, Lottie
  emission, diagnostics, or the Rust/WASM compiler boundary.
---

# Verify a compiler regression

**Prerequisites:** Run from the repository root with the [development toolchain](../../../CONTRIBUTING.md#development-setup). Use [the support matrix](../../../docs/supported-matrix.md) to decide if the input is supported, partial, or rejected.

1. **Reduce the input.** Preserve the smallest SVG/CSS and FPS that trigger the behavior. Record what should be accepted, skipped, or returned as a typed error. For timing, state the relevant frame, value, and why the frame is expected; a rendered screenshot alone cannot establish them.
2. **Place one test where the knowledge lives.** Use a module test for a parser, timing, or encoding invariant and a core integration test for an observable compiler contract. Assert stable JSON fields/values, order only when meaningful, and numeric tolerances only where rounding requires them. Keep reusable cross-runtime examples in `fixtures/`; prefer inline SVG for a tiny single-test input. When adding supported behavior, also assert the nearest unsupported or invalid case where applicable.
3. **Prove the test can detect the defect.** Run `cargo test --locked -p svg2lottie-core <test_name>` on the unfixed version and confirm that the new assertion fails for the intended reason (not a compilation/setup failure), then rerun after the fix. Compare in an isolated copy if the fix already exists; do not revert or remove other work to show the failing case.
4. **Verify callers.** Run `cargo test --locked --workspace --all-features` and `./scripts/preflight.sh full`. For JS-facing behavior, verify that the WASM wrapper returns the expected JSON or throws the diagnostic as appropriate. `npm run test:wasm` checks structure and key values. After `npm run build`, `npm run test:browser` checks the four bundled examples in Chromium. If visuals changed, use the [playground](../../../README.md#playground) with the input and record browser/version and what was actually observed, or report visual verification as not run.
5. **Keep the contract synchronized.** Update the support matrix and other user-facing docs when behavior changed. A pure split or refactor must preserve existing fixture behavior and error semantics.

**Handoff:** Give the input/test location, expected versus observed result, red-to-green evidence (or why it was unavailable), checks with actual outcomes, and remaining gaps. Do not claim SVG renderer parity from one fixture.
