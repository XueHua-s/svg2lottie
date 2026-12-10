# Restricted npm releases

The npm package wraps the same Rust-to-WASM compiler used by the playground. It
provides one ESM entry point for Node.js 22+ and Vite browser builds, with TypeScript
declarations. See [consumer usage](../packages/svg2lottie/README.md).

The intended package is **`@xuehua-s/svg2lottie` on npmjs.org with `restricted`
access**; the current Cargo workspace version is `0.1.0-alpha`. The name is
provisional until the maintainer confirms ownership of the npm scope, the plan
for private packages, and package availability or existing private access. An
unauthenticated registry `404` cannot distinguish an unpublished package from a
restricted package you cannot see. No public or unscoped publishing is configured.
Only the current `alpha` release channel is wired; a channel change requires review.

## Pack and test without credentials

From the repository root, with Node.js 22+, npm, the Rust tools in
[`rust-toolchain.toml`](../rust-toolchain.toml), and `wasm-pack` 0.13.1:

```sh
npm --prefix packages/svg2lottie/smoke ci --ignore-scripts --no-audit --no-fund
npm --prefix packages/svg2lottie/smoke audit --include=dev --audit-level=high
npm --prefix packages/svg2lottie/smoke exec -- playwright-core install chromium
node packages/svg2lottie/pack.mjs
```

On Linux, use `playwright-core install --with-deps chromium` if its OS libraries
aren't installed. These development dependencies are not in the release tarball.
The pack command builds locked release WASM, derives the version from Cargo
metadata, and emits **one verified `.tgz`** under `packages/svg2lottie/dist/` (Git
ignored), with its SHA-256 printed. It checks the exact file list and npm's SHA-512
integrity, installs the tarball offline in an empty consumer project, and runs
Node ESM, TypeScript NodeNext and Bundler resolution, and a Vite production build
in headless Chromium. The tests cover all three golden fixtures and invalid SVG
and frame rate. Only the JS entry points/glue, WASM binary, declarations, manifest,
README, and license ship; no source, fixtures, playground, or lifecycle scripts.
The [npm workflow](../.github/workflows/npm.yml) audits the smoke dependency tree
before downloading Chromium and fails on high or critical advisories. It runs
these checks on PRs and main pushes with read-only repository access, without
uploading a release artifact or using publish credentials. [Dependabot](../.github/dependabot.yml)
checks the smoke lockfile weekly alongside the playground's lockfile.

## Prepare a reviewed release

1. Update the workspace version and changelog as needed and merge through the
   normal review process. Require the CI and npm package checks for the release
   commit. Protect the private repository's default branch and matching `v*`
   release tags against unreviewed changes, tag moves, and deletion.
2. An authorized maintainer tags that exact commit `v<version>`, then manually
   runs **npm package** from the default branch with the full commit SHA. Tags
   alone cannot publish. With **publish unchecked** (the default), the workflow
   only packages and tests. It checks the Cargo version and existing tag and
   uploads one verified tarball; the run summary records its filename and SHA-256.
3. Independently review that run, the tag, the commit, and the tarball digest
   before either publishing path below. If the intended npm namespace differs,
   review the manifest, smoke imports, package README, and workflow together
   before preparing a release. Keep GitHub and the npm package private.

## Bootstrap with maintainer 2FA

Use this path for the first version, or when trusted automation is unavailable.
Confirm npm scope ownership, private package billing/permissions, and the
package's restricted visibility if it already exists. Download the tarball from
that exact successful run and compare its SHA-256 to the summary, e.g. with
`shasum -a 256 ./xuehua-s-svg2lottie-0.1.0-alpha.tgz`. After approval, the
maintainer can publish those same bytes from a clean directory while signed in
with 2FA. For `0.1.0-alpha`:

```sh
npm publish ./xuehua-s-svg2lottie-0.1.0-alpha.tgz --registry=https://registry.npmjs.org/ \
  --access=restricted --tag=alpha --ignore-scripts --no-provenance
```

Do not use `npm stage publish` to bootstrap: the npm [private package guide](https://docs.npmjs.com/creating-and-publishing-private-packages/)
warns that staging a new name creates a public placeholder. Never switch a
package or repository to public to make a publishing path work.

## Opt in to protected automation after bootstrap

1. Create the `npm-release` GitHub environment restricted to the protected
   default branch (no tag deployments). Require independent reviewers, prevent
   self-review, and disable bypass. GitHub's [environment rules](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)
   document plan restrictions: required reviewers for **private** repositories
   are unavailable on GitHub Free, Pro or Team. If the plan does not support
   independent environment review, use the maintainer 2FA path instead.
2. In the **existing restricted** npm package's settings, configure [trusted
   publishing](https://docs.npmjs.com/trusted-publishers/) for GitHub owner
   `XueHua-s`, repository `svg2lottie`, workflow `npm.yml`, environment
   `npm-release`, with direct `npm publish` allowed. Do not grant dist-tag
   management or store any npm write token in GitHub. npm documents trusted
   publishing from private repositories and talks separately about private
   package permissions; first publication using this combination is not assumed.
   Automatic npm provenance requires **both** public repository and public npm
   package and is deliberately disabled here. SHA-256 is not provenance.
3. Only after confirming both sets of protections, set the GitHub repository
   Actions variable `NPM_TRUSTED_PUBLISHING` to `enabled`. For an automated
   release, follow the prepare steps with **publish checked**, then separately
   approve the `npm-release` deployment. A manual dispatch is not approval.
   Keep the tag and default-branch tip at that commit; after independent
   approval the job rechecks both refs and repository privacy. It downloads
   only the same run's artifact by ID, compares the digest, and rejects an npm
   name visible to an unauthenticated registry request. It publishes with OIDC
   and explicit restricted access, without checking out source, rebuilding, or
   running package scripts. No automated registry write has been tested here.

After either path, check the version, dist-tag, restricted visibility, and
`dist.integrity` with an npm account authorized to read the package. If a check
fails, stop and investigate. Start a fresh manual dispatch rather than reusing
an approval from another attempt. Versions cannot be reused after npm accepts
them. For a broken version, prefer a reviewed correction at a new version and,
if appropriate, deprecate the bad one; do not move its release tag.
