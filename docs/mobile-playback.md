# Native playback checks · 移动端播放验证

## Regenerate older Android assets · 重新生成旧版资源

The [Expo Go run with 0.1.1](https://github.com/XueHua-s/svg2lottie/actions/runs/49089579902/job/151002803784)
reached Android 15 and stopped inside `setComposition` while loading the pulse.
The old emitter sorted object keys. In a shape item that puts `ks` before `ty`.
The [Android content parser](https://github.com/airbnb/lottie-android/blob/v6.7.1/lottie/src/main/java/com/airbnb/lottie/parser/ContentModelParser.java)
consumes fields while searching for the type and cannot revisit the skipped path
data. The emitter now writes the discriminator first, including in groups, fills,
strokes, transforms and Trim Paths. Preserve this order through the asset pipeline.
Recompile the SVG and replace previously generated JSON. A package update alone
cannot change a file already bundled with an app.

在 Android 15 模拟器上，0.1.1 生成的脉冲动画导致原生播放器加载失败。
修复后形状对象先写出类型字段 `ty`。请重新编译原始 SVG 并替换应用内旧 JSON，
避免对形状对象按属性名排序。更新依赖不会自动修改已有动画文件。

## Scope · 验收范围

The [Expo test](../tests/mobile/) compiles the three fixtures at 60 fps,
then compares nine player captures to the original SVGs in Chromium. Each
frame must stay below 8% relative RGB difference on a white background.

| Source | Frame indices | What to inspect |
| --- | --- | --- |
| [Pulse](../fixtures/pulse.svg) | 0, 39, 77 | Scale and opacity at the loop boundary |
| [Payment](../fixtures/payment.svg) | 0, 27, 48 | Badge precomposition and final check |
| [Equalizer](../fixtures/equalizer.svg) | 0, 18, 71 | Staggered scale and loop continuity |

Also check two completions across unmount and remount, the app’s static
reduced-motion state and motion after a real background/foreground transition.
The [workflow](../.github/workflows/mobile.yml) records its commit and versions.
On physical devices, record the model, OS, renderer, Expo SDK, player version,
asset revision, screen recording and system accessibility setting separately.
