# Security Policy

## Supported Versions

The following versions of `svg2lottie` are currently supported with security updates:

| Version | Supported          |
| ------- | ------------------ |
| main    | :white_check_mark: |

## Reporting a Vulnerability

We take the security of `svg2lottie` seriously, especially given that SVG parsing and WebAssembly execution often process untrusted vector inputs.

If you discover a security vulnerability (such as parser panics/DoS, XXE/entity expansion issues, memory safety bugs, or malformed output vulnerabilities), please **do not** open a public GitHub Issue.

Instead, please report it privately through one of the following channels:

1. **GitHub Security Advisories** (Preferred): Use the [Private Vulnerability Reporting](https://github.com/XueHua-s/svg2lottie/security/advisories/new) feature in the repository.
2. **Email**: Send a detailed report to `xuehualjx@gmail.com` with the subject `[SECURITY] svg2lottie: <short description>`.

### What to Include

- Type of issue (e.g., infinite loop, panic, out-of-bounds read, CSS injection).
- Minimal reproducible SVG/CSS input or proof-of-concept.
- Affected crate/package (`svg2lottie-core`, `svg2lottie-wasm`, `svg2lottie-cli`, or `playground`).
- Environment details (Rust version, OS, Node.js/browser version).

### Response Timeline

- **Acknowledgement**: Within 48 hours of receipt.
- **Initial Assessment**: Within 5 business days.
- **Resolution & Disclosure**: We will coordinate with you on a fix and public advisory once a patch is ready.
