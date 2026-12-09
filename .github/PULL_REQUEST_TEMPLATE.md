## Summary

<!-- Briefly describe the changes in this PR and link any related issues (e.g., Fixes #123). -->

## Type of Change

- [ ] `feat`: New feature or SVG/CSS/Lottie capability
- [ ] `fix`: Bug fix
- [ ] `docs`: Documentation updates
- [ ] `refactor`: Code refactoring without changing external behavior
- [ ] `perf`: Performance or WASM size optimization
- [ ] `test`: Adding or updating tests / fixtures
- [ ] `chore`: Build, CI, or dependency maintenance

## Testing & Verification Checklist

- [ ] `cargo fmt --all --check` passes
- [ ] `cargo clippy --workspace --all-targets --all-features -- -D warnings` passes
- [ ] `cargo test --workspace --all-features` passes
- [ ] `wasm-pack build` succeeds (if WASM bindings or core changed)
- [ ] Playground builds cleanly (if `playground/` changed)
- [ ] Added/updated unit tests or SVG-to-Lottie regression fixtures
- [ ] Updated `README.md`, `README.zh-CN.md`, or `docs/` if applicable

## Screenshots / Output Samples (Optional)

<!-- Attach before/after screenshots or sample Lottie output details if relevant. -->
