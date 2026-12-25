import type { LandingCopy } from '../types';

export const enLanding: LandingCopy = {
  comparisonHeading: 'Why SVG + CSS keyframes instead of hand-editing Lottie JSON?',
  comparisonLead: 'Keep vector animations in readable SVG files that developers and AI coding agents can edit cleanly, then compile deterministic Lottie v5 JSON locally with Rust and WebAssembly.',
  columns: ['Criterion', 'svg2lottie (SVG + CSS)', 'Raw Lottie JSON', 'After Effects + Bodymovin'],
  rows: [
    {
      topic: 'AI coding agent edits',
      svg2lottie: 'Reliable: agents edit clean SVG shapes and CSS @keyframes, then recompile deterministically.',
      rawJson: 'Fragile: nested numeric keyframe arrays and Bezier tangents are easy to hallucinate or corrupt.',
      afterEffects: 'Binary .aep project files cannot be edited directly by text-based coding agents.',
    },
    {
      topic: 'Git diffs & reviews',
      svg2lottie: 'Tiny, readable diffs (for example changing 650ms to 900ms in CSS).',
      rawJson: 'Large numeric JSON diffs that are difficult to review or adjust by hand.',
      afterEffects: 'Opaque project files plus regenerated JSON exports.',
    },
    {
      topic: 'Build & privacy',
      svg2lottie: 'Local Rust + WebAssembly in Node.js 22+ or browser Web Worker. No server upload.',
      rawJson: 'No compiler, but every timing edit requires manual frame and easing math.',
      afterEffects: 'Requires desktop Creative Cloud licensing and a manual plugin export step.',
    },
    {
      topic: 'Target players',
      svg2lottie: 'Standard Lottie v5 JSON for lottie-web, lottie-react-native, Expo, lottie-android, and lottie-ios (no WASM in app bundles).',
      rawJson: 'Standard Lottie JSON when manually authored to match each player.',
      afterEffects: 'Broad Lottie feature set including advanced motion outside CSS animations.',
    },
    {
      topic: 'Best fit',
      svg2lottie: 'Spinners, checkmarks, status pulses, icons, and UI micro-interactions in the documented subset.',
      rawJson: 'One-off fixes when original source files are unavailable.',
      afterEffects: 'Complex character rigs, path morphs, masks, gradients, and video-grade scenes.',
    },
  ],
  workflowHeading: 'Built for AI coding agent animation workflows',
  workflowLead: 'Pair Claude, Codex, Cursor, or any coding agent with editable SVG + CSS sources instead of asking models to write raw Lottie JSON from scratch.',
  steps: [
    {
      title: '1. Edit SVG & CSS @keyframes',
      body: 'Keep shapes, colors, durations, delays, and cubic-bezier curves in an ordinary .svg file with an embedded <style> block.',
    },
    {
      title: '2. Compile deterministically',
      body: 'Run svg2lottie locally in this browser converter, via npx svg2lottie in the terminal (0.3.0+), or through the Node.js 22+ and Vite ESM API.',
    },
    {
      title: '3. Ship static Lottie JSON',
      body: 'Pass the generated JSON straight to lottie-web, lottie-react-native, lottie-android, or lottie-ios. Mobile builds bundle plain JSON with zero WebAssembly at runtime.',
    },
  ],
  skillLabel: 'Optional agent skill',
  readSkill: 'Read SKILL.md',
  supportMatrix: 'Support matrix',
  faqHeading: 'Frequently asked questions',
  faq: [
    {
      q: 'How does svg2lottie convert CSS @keyframes to Lottie JSON?',
      a: 'svg2lottie compiles a documented subset of SVG geometry and embedded CSS @keyframes in Rust (compiled to WebAssembly). It resolves styles and transforms into a scene timeline, projects transform, opacity, and stroke-dashoffset tracks at your chosen FPS, and emits compact Lottie v5 JSON locally.',
    },
    {
      q: 'Why should AI coding agents edit SVG + CSS instead of raw Lottie JSON?',
      a: 'Raw Lottie JSON encodes paths, keyframes, and easing handles as dense nested numeric objects where LLMs often hallucinate invalid timing, tangents, or shape field order. Authoring readable SVG and CSS @keyframes keeps changes small and reviewable while svg2lottie produces exact Lottie keyframes.',
    },
    {
      q: 'How do I use svg2lottie with React Native and Expo?',
      a: 'Install svg2lottie as a Node.js 22+ devDependency, compile your SVG files to Lottie JSON before Metro bundles the app, and load the static JSON with lottie-react-native. WebAssembly never runs inside the mobile app. When upgrading from 0.1.x, recompile with 0.2.0 or newer and preserve field order for Android playback.',
    },
    {
      q: 'Is there a command-line interface (CLI)?',
      a: 'Yes. svg2lottie (0.3.0 and newer) ships a zero-dependency Node.js 22+ CLI alongside the Node.js and Vite ESM API. Run npx svg2lottie <input.svg|-> [-o output.json] [--fps 60] [--diagnostics] [--strict] to compile files or stdin to Lottie JSON, with skipped-element warnings printed to stderr.',
    },
    {
      q: 'What SVG and CSS features are supported or skipped?',
      a: 'Paths, basic shapes (rect, circle, ellipse, line, polyline, polygon), solid fills and strokes, transforms, opacity, and stroke-dashoffset keyframes are supported. Text, <use> references, gradients, filters, masks, SMIL, and path morphing are not converted. Use compileWithDiagnostics(svg, fps) to list up to 32 skipped scene elements with 1-based line and column numbers.',
    },
    {
      q: 'Why does a CSS infinite animation produce a finite frame count?',
      a: 'Lottie JSON compositions require finite start and end frames (ip and op), so svg2lottie projects infinite CSS animations onto one bounded preview cycle (capped at 120,000 frames and 20,000 projected keys per track). Enable loop in lottie-web, lottie-react-native, lottie-android, or lottie-ios to repeat playback.',
    },
    {
      q: 'Does svg2lottie export .lottie (DotLottie) archives?',
      a: 'No. svg2lottie emits compact Lottie v5 JSON strings only. There is no .lottie/DotLottie archive packager or browser DOM renderer in this repository; wrap the emitted JSON separately if a workflow requires DotLottie packaging.',
    },
    {
      q: 'Are my SVG files uploaded to a server?',
      a: 'No. The online converter runs the Rust + WebAssembly compiler locally inside a browser Web Worker under a strict same-origin Content Security Policy (1 MiB input, 8 MiB preview, 15 s timeout). Your SVG source and generated Lottie JSON stay on your device.',
    },
  ],
};
