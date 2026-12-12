## Summary

<!-- Describe the problem, the change, and the user-visible effect. Link a related issue when applicable. -->

## Scope and compatibility

- Affected component(s): core, WASM binding, npm distribution, playground, docs, or CI.
- Compatibility impact: <!-- State any change to input support, output, diagnostics, package API, or setup. -->
- Reproduction: <!-- For conversion changes: minimal safe SVG/CSS or regression test, FPS, runtime, expected and observed output. Remove secrets and unauthorized assets. -->

## Review checklist

- [ ] The change keeps behavior at the owning boundary, explains any added interface complexity and meets the 300-physical-line limit for production source.
- [ ] Behavior changes have regression tests for output and relevant diagnostics; any exceptions are explained below.
- [ ] Applicable READMEs (EN/ZH), support matrix, architecture, and changelog are up to date.
- [ ] No unrelated lockfile updates, generated artifacts, credentials, or claims that publication, registry availability, or remote settings were verified without evidence.

## Verification

<!-- List exact commands, results, and any skipped/blocked checks with reasons. Fast is not equivalent to full. Use the release guide for the separate pack/clean-consumer check. -->

| Check | Result or reason not run |
| --- | --- |
| `./scripts/preflight.sh full` | |
| Focused regression, visual check, or other relevant tests | |
| `npm run pack:verify` (for package/release changes, no publishing) | |

## Output or screenshots (optional)

<!-- Include small output examples or a visual side-by-side with the browser/player version. Do not upload private data. -->
