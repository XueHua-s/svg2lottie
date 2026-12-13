# Public npm releases

The public npm package is `svg2lottie`. The public repository is [XueHua-s/svg2lottie](https://github.com/XueHua-s/svg2lottie).
Publishing the package exposes the JavaScript entry points, WebAssembly, declarations,
license, package metadata (including the repository URL) and [package README](../packages/svg2lottie/README.md).
It does not change GitHub visibility. Keep the workspace, app and playground npm manifests private.

## Release a version from main

The source of truth is `[workspace.package].version` in [Cargo.toml](../Cargo.toml).
The root npm manifest and the development workspace `svg2lottie-local` are never published.
For example, prepare a patch after `0.2.0`.

```sh
npm ci --include=dev --engine-strict --ignore-scripts
npm run version:set -- 0.2.1
npm run --silent version:crate
git diff -- Cargo.toml crates/wasm/Cargo.toml Cargo.lock
```

The helper updates the shared version, the WASM crate's dependency on the core
and both workspace entries in the lockfile. It checks Cargo metadata offline,
so start from a checkout with the [development prerequisites](../CONTRIBUTING.md#development-setup)
and cached Rust dependencies. Use `cargo fetch --locked` to populate an empty
cache. It creates no commit or Git tag. Update the changelog, run the full
preflight and package check, then review and merge the version change into
`main` when ready to publish.

| Version example | npm dist-tag | Install |
| --- | --- | --- |
| `0.1.0-alpha.1` | `alpha` | `npm install svg2lottie@alpha` |
| `0.1.0-beta.1` | `beta` | `npm install svg2lottie@beta` |
| `0.1.0-rc.1` | `rc` | `npm install svg2lottie@rc` |
| `0.2.0` | `latest` | `npm install svg2lottie` |

Each prerelease channel also accepts a bare suffix such as `-alpha`. Decreasing
versions, unknown channels and build metadata fail validation. The workflow requests
`latest` only for stable releases. npm [never reuses a name and version](https://docs.npmjs.com/cli/v11/commands/npm-publish/).

## GitHub Actions

[CI and npm release](../.github/workflows/npm.yml) runs the [Rust checks](../.github/workflows/ci.yml)
and the package job in parallel. Both must succeed before publishing. PRs,
manual verification runs and pushes without a version increase run checks only.
The release plan compares the manifest at the **previous push SHA** with the
current workspace version, including multi-commit pushes and merge commits.
Branch creation, force pushes, forks and tags cannot trigger publication.

For a qualifying push to `XueHua-s/svg2lottie` on `main`, the plan checks the
public registry for existing versions and newer channel targets. The build
records the SHA-256 and uploads only its tested tarball. A separate
publish job in the `npm-release` environment downloads the exact artifact by ID, checks its digest and
manifest and verifies the channel has not advanced. Only that job has
`id-token: write`. It runs without a source checkout, package installation,
rebuild or lifecycle scripts. After publishing it checks the public registry's
SHA-512 integrity and dist-tag.

If a network or concurrent release interrupted a run, inspect
`npm view svg2lottie@<version> dist.integrity` and `npm view svg2lottie dist-tags`.
Use **Re-run all jobs** on the original push to recompute the plan if needed.
The workflow skips a version already on npm. After a release, update the [website dependency](../app/README.md) in a separate change. Fix a broken release with a higher
version. An ordinary manual workflow run validates the current branch only.

## Pack and test without credentials

From the repository root use Node.js 24, npm, the [Rust toolchain](../rust-toolchain.toml)
and `wasm-pack` 0.13.1. On Linux use `install --with-deps chromium` when
system libraries are missing.

```sh
npm ci --include=dev --engine-strict --ignore-scripts --no-audit --no-fund
npm audit --include=dev --audit-level=high
npm exec -- playwright-core install chromium
./scripts/preflight.sh full
npm run pack:verify
```

The pack command builds the locked WASM library once, remaps local build paths,
checks the generated Node and browser declarations for equality and tests the
playground in Chromium. It checks the exact file list and npm's SHA-512
integrity, installs the actual tarball offline in an empty directory and
verifies Node ESM, TypeScript NodeNext and Bundler resolution and a Vite build
served under `/smoke/`. Successful verification writes one `.tgz` under
`packages/svg2lottie/dist/` and prints its SHA-256. For an independent project
install the resulting file with `npm install /absolute/path/to/svg2lottie-0.2.0.tgz`.

For Rust, `npm run test:crate` packages the current core source, unpacks it
outside the checkout, checks the license and runs its tests offline. Each run
uses an empty build directory and the local Cargo dependency cache.

## Verify real installs

The package job installs the checked archive again on Node.js 22 with
`./scripts/test-consumer.sh candidate`. The existing build and tarball tests
use Node.js 24. After a successful publish, two read-only jobs install by
exact version from the public registry in temporary directories on Node.js
22 and 24. Run `./scripts/test-consumer.sh registry 0.2.0` locally under each
major to repeat the checks. These tests exercise the API introduced in 0.2.0.
When a new version or its tarball is missing at a registry edge (`ETARGET`
or `E404`), the install check waits 20 seconds between attempts for up to
six minutes. Integrity and API failures stop the check. For a failed public
install, verify the version and archive, then rerun only the failed jobs.
A post-publication failure cannot roll back a release.

## Initial publication and trusted publishing

Only a maintainer with explicit release authorization should perform these
one-time remote operations. First verify the actual package, name, access,
version, license, file list and digest. Check the signed-in npm identity with
`npm whoami --registry=https://registry.npmjs.org/`. For the first public
alpha, publish the verified tarball from a clean directory using npm 2FA.

```sh
npm publish ./svg2lottie-0.1.0-alpha.tgz --registry=https://registry.npmjs.org/ \
  --access=public --tag=alpha --ignore-scripts --no-provenance
```

The first upload can take several minutes to appear. During bootstrap npm
may show a temporary `0.0.0-stage` placeholder or also assign `latest` to the
first alpha. Verify the published version, [dist-tags](https://docs.npmjs.com/cli/v11/commands/npm-dist-tag/),
registry integrity and anonymous install before enabling automated releases.
The workflow requires the initial package to exist. For `0.1.0-alpha` the
registry assigned both `alpha` and `latest` and rejected removal of `latest`.
Use `svg2lottie@alpha` to follow future alphas.

1. In GitHub, allow the `npm-release` environment to deploy from the `main`
   branch only. Restrict write access to release maintainers. Review branch
   protection and workflow changes carefully. A required environment reviewer
   would make the release wait for approval.
2. Configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/)
   for package `svg2lottie`, repository `XueHua-s/svg2lottie`, workflow filename
   `npm.yml`, environment `npm-release` and direct publication. Grant no
   separate dist-tag management permission. Never store a long-lived npm write
   token in GitHub. Verify the mapping in npm package settings.
3. The publish job uses a GitHub-hosted runner and Node.js 24 with npm 11.5.1
   or later. The workflow enables provenance when the source repository is
   public. A private GitHub repository can publish the public package with
   OIDC but cannot generate public provenance. A saved mapping alone cannot
   prove that token exchange will succeed on the next version.

This workflow never publishes to crates.io.
