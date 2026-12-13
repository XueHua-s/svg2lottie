# Native player regression

The [playback workflow](../../.github/workflows/mobile.yml) runs a private Expo
test app on disposable iOS and Android simulators. It uses the same published
compiler as the site. Expo dependencies have a separate lockfile so neither
the gallery nor the distributed library depends on React Native.

1. From the repository root, run `npm ci --ignore-scripts` and
   `npm exec -- playwright-core install chromium` on Node.js 24.
2. In `tests/mobile`, run `npm ci --ignore-scripts`, `node prepare.mts` and
   `npm run check`. The build writes JSON and SVG reference screenshots into
   the ignored assets directory. Run `npx expo export --platform ios --platform android`
   for a Metro-only check.
3. Run **Native Lottie playback** from GitHub Actions. Record the revision, OS,
   simulator, compiler, SDK and player versions with each result. Compare the
   logs and the PNG artifact with the files from step 2.

The app captures only its fixture view. A loopback receiver compares nine
native frames with Chromium rendering of the SVG at the same timestamps.
We normalize RGB error to the amount of ink on a white canvas, require less
than 8% per frame, and independently check motion from the first to peak frame.
The app also checks two visits to a one-shot player, a deliberately static
final frame under the app's reduced-motion policy, and motion after the OS
sends a running app to the background and back.

The simulations do not exercise physical device GPUs, OS accessibility settings
or a production navigation stack. The local receiver and simulator commands
belong only in this harness. Do not ship them with an app.
