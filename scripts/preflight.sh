#!/usr/bin/env bash
set -euo pipefail

usage() {
    cat <<'HELP'
Usage: scripts/preflight.sh [fast|rust|full] [--staged] (default: fast)
  fast  Install locked tools, check source limits, tool tests, Rust formatting and lint.
  rust  Also run Clippy, Rust tests, WASM target check, RustSec and isolated crate tests.
  full  Also audit npm dependencies, build WASM and the playground, type-check
        and run the WASM and Chromium tests. npm tarball checks are separate.
  --staged  Check source line limits against the Git index instead of the worktree.

Requires Git, Rust via rustup (see rust-toolchain.toml), Node.js
(see package.json) and npm. Rust mode needs cargo-audit. Full mode also needs wasm-pack and Chromium:
  cargo install wasm-pack --version 0.13.1 --locked
  cargo install cargo-audit --version 0.23.0 --locked --no-default-features
  npm ci --ignore-scripts && npm exec -- playwright-core install chromium

Git hooks are opt-in. If you have no existing hooks or core.hooksPath setting,
activate with: git config --local core.hooksPath .githooks
Otherwise, chain the repository hooks from your existing hooks instead.
HELP
}

if (( $# > 2 )) || { (( $# == 2 )) && [[ $2 != --staged ]]; }; then
    usage >&2
    exit 2
fi
mode=${1-fast}
case "$mode" in
    fast|rust|full) ;;
    -h|--help) usage; exit 0 ;;
    *) usage >&2; exit 2 ;;
esac

cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.."

require() {
    if ! command -v "$1" >/dev/null; then
        printf 'preflight: missing %s (see %s --help)\n' "$1" "$0" >&2
        exit 1
    fi
}

run() {
    printf '\npreflight: %s\n' "$*"
    "$@"
}

require git
require node
require cargo
require npm
if [[ $mode != fast ]]; then require cargo-audit; fi
if [[ $mode == full ]]; then require wasm-pack; fi

run npm ci --include=dev --engine-strict --ignore-scripts --no-audit --no-fund
run npm run test:tools
run node scripts/check-source-lines.mjs ${2:+"$2"}
run cargo fmt --all --check
run npm run lint

if [[ $mode != fast ]]; then
    run cargo clippy --locked --workspace --all-targets --all-features -- -D warnings
    run cargo test --locked --workspace --all-features
    run cargo check --locked --workspace --target wasm32-unknown-unknown
    # cargo-audit loads this policy from the working directory.
    if [[ ! -r .cargo/audit.toml ]]; then
        printf 'preflight: missing or unreadable .cargo/audit.toml\n' >&2
        exit 1
    fi
    run cargo audit --file Cargo.lock
    run npm run test:crate
fi

if [[ $mode == full ]]; then
    run npm audit --include=dev --audit-level=high
    run npm run verify:web
fi

printf '\npreflight: %s passed\n' "$mode"
