## Summary

<!-- Describe the problem, the implementation, and the user-visible effect. Link related issues with `Fixes #123` when applicable. -->

## Type of change

- [ ] `feat`: New SVG/CSS/Lottie capability
- [ ] `fix`: Bug fix
- [ ] `docs`: Documentation update
- [ ] `refactor`: Internal refactor without intended behavior change
- [ ] `perf`: Performance or WASM-size improvement
- [ ] `test`: Tests or fixtures
- [ ] `chore`: Build, CI, or dependency maintenance

## Scope and compatibility

- Affected component(s): `svg2lottie-core`, `svg2lottie-wasm`, playground, docs, or CI: <!-- fill in -->
- [ ] I checked the [support matrix](../docs/supported-matrix.md) and updated it if supported behavior changed.
- [ ] I did not claim a CLI, published npm package, `.lottie` packager, or other component that is not present.
- [ ] I avoided unrelated generated files and dependency lockfile changes.

## Verification

- [ ] `cargo fmt --all --check`
- [ ] `cargo clippy --workspace --all-targets --all-features -- -D warnings`
- [ ] `cargo test --workspace --all-features`
- [ ] `cargo check --workspace --target wasm32-unknown-unknown`
- [ ] `wasm-pack build crates/wasm --target web --release --out-dir ../../playground/src/pkg` (when WASM bindings or core behavior is affected)
- [ ] `npm --prefix playground ci` and `npm --prefix playground run build` (when playground or generated WASM behavior is affected)
- [ ] `node scripts/smoke-wasm.mjs` (when the generated package is available)

Describe any checks not run and why:

## Output or screenshots (optional)

<!-- Include reduced JSON/output samples or screenshots when they make the change easier to review. Remove secrets and proprietary input. -->
