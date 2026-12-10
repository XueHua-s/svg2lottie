# Security Policy

`svg2lottie` is an alpha Rust/WASM library. It parses SVG/XML and selected embedded CSS and may be used on untrusted input. Treat the compiler and generated animation as untrusted-input processing software; do not infer a security guarantee from the browser-independent design, a successful conversion, or the current release status.

## Supported versions

There is no stable release or published compiler package yet. This project has no formal supported-version schedule; security fixes are assessed for the current alpha codebase and, when applicable, the latest release.

## Reporting a vulnerability

Please do not publish details of a suspected vulnerability in a public issue or discussion before maintainers have had a chance to assess it.

Preferred: submit a private report through [GitHub Security Advisories](https://github.com/XueHua-s/svg2lottie/security/advisories/new), if private vulnerability reporting is available for this repository. If it is unavailable, email `xuehualjx@gmail.com` with a concise subject such as `[SECURITY] svg2lottie`; do not include unrelated personal or confidential data. Do not send confidential vulnerability details to the general issue tracker.

Include, when safe to share:

- A concise description of impact and affected component (`svg2lottie-core`, `svg2lottie-wasm`, or the playground).
- A minimal SVG/CSS input or proof of concept, with secrets and unrelated data removed.
- The affected commit/version and reproduction steps.
- Relevant Rust, OS, Node.js, and browser/runtime versions.

## Response and disclosure

The maintainers will make a reasonable effort to acknowledge and investigate reports, but no response or resolution deadline is guaranteed. Please coordinate public disclosure with maintainers after the issue has been assessed and a fix or mitigation is available. Do not include exploit details in a public pull request until coordinated disclosure is agreed.
