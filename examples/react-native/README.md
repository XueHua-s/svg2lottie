# Animated SVG to Lottie for React Native and Expo

A status dot scales and fades over 650 ms, then reverses. Keep the editable
SVG and embedded CSS in version control. Compile it in Node.js before Metro
bundles the app. Only the JSON and the player belong in the mobile bundle.

**Android migration** · Rebuild 0.1.x assets from the SVG with 0.2.0 or later.
Avoid sorting the JSON keys. The player reads the shape type before its data.
See [native playback results](../../docs/mobile-playback.md).

[Interactive converter](https://svg2lottie.pages.dev/#pulse) · [Guide](https://svg2lottie.pages.dev/react-native/) · [中文教程](https://svg2lottie.pages.dev/zh/react-native/)

## Run in an existing Expo project

1. Copy [build-pulse.mts](build-pulse.mts) and [Pulse.tsx](Pulse.tsx) to the
   project root. Save [pulse.svg](../../fixtures/pulse.svg) as `assets/pulse.svg`.
2. Use Node.js 22+ compatible with your SDK. Run these commands from the project root.

   ```sh
   npm install --save-dev svg2lottie tsx @types/node@22
   npx expo install lottie-react-native
   npx tsx build-pulse.mts
   ```

3. Import `Pulse` and render `<Pulse />` in a screen. The component reads
   `assets/pulse.json` through a static JSON import. Use a TypeScript config
   with `resolveJsonModule` enabled. For React Native without Expo, follow the
   [player's native installation instructions](https://github.com/lottie-react-native/lottie-react-native#installation)
   for your React Native version instead of the Expo install command.
4. Preview a full loop on each target device. At 60 fps, the 64 × 64 dot
   starts at 70% scale and 40% opacity, peaks at frame 39 and completes
   one cycle in 78 frames. The player repeats this finite composition.

## Edit the source with a coding agent

Ask for a change such as “Slow the pulse to 900 ms per direction. Preserve
the center, dimensions and opacity range.” Edit the SVG and rerun the build.
The new cycle should span 108 frames. Run the build before bundling and stop
on errors so a stale JSON file cannot ship. The example checks for the two
tracks specific to this pulse. Adapt those assertions for a different design.

See the [SVG and CSS support matrix](../../docs/supported-matrix.md) and the
[optional agent skill](../../skills/svg-to-lottie/SKILL.md). A browser preview
does not establish native rendering parity. The compiler runs outside Metro
and Hermes in this workflow.
