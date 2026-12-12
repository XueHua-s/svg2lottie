---
name: svg2lottie-release-readiness
description: >-
  Diagnose svg2lottie preflight failures and verify local package or release
  candidates without publishing. Use for check, hook, WASM pack, clean-consumer,
  and release-workflow changes or before reporting readiness.
---

# Verify preflight and release readiness

**Prerequisites:** Work from the repository root with the [development toolchain](../../../CONTRIBUTING.md#development-setup). Read the [release guide](../../../docs/releasing.md) for the current package command, version source, supported entry points, and approval requirements. Neither preparation nor verification needs publishing credentials.

1. **Establish the revision and scope.** Inspect `git status --short`, note `git rev-parse --short HEAD` and relevant tool versions, and identify which manifests, scripts, lockfiles or generated outputs are involved. Do not change local Git settings, package access, or credentials to get a check to run.
2. **Run the source gate.** Use `npm run check:lines` to compile and run `node scripts/check-source-lines.mjs` when changing source structure and `./scripts/preflight.sh fast` for quick feedback. Use `./scripts/preflight.sh full` for CI-equivalent compiler/playground evidence. Read the first failing command and its exit code: distinguish a source/check failure from a missing tool, registry outage, or advisory database access. Do not weaken a check to turn a blocked result green.
3. **Validate the consumer artifact when packaging is in scope.** Install the root workspace dependencies and Chromium as directed in the release guide, then run `npm run pack:verify`. Verify that it tests the tarball, not a workspace import, and covers the documented entry points, WASM and type files, package file allowlist, version, and diagnostic path. Verify the checksum of the artifact under review; do not rebuild a different tarball or treat a successful playground build as package evidence.
4. **Separate readiness from publication.** Compare release-workflow conditions and artifact handoff with the guide. List prerequisites for the maintainer to confirm (release commit, package ownership, public visibility, deployment environment and trusted publisher), but do not create tags, publish, upload, dispatch, or update remote settings. Do not claim that a local check verified registry ownership, protection rules, hosted CI, or an actual release.

**Handoff:** Give the revision, commands, observed results, artifact filename and checksum when applicable, and any unverified maintainer or infrastructure prerequisites. Record output locally; never commit generated artifacts or logs containing sensitive information.
