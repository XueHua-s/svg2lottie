# svg2lottie native Lottie playback checks · 移动端播放验证

[React Native & Expo guide](https://svg2lottie.pages.dev/react-native/) · [中文教程](https://svg2lottie.pages.dev/zh/react-native/) · [Example project](../examples/react-native/README.md) · [Support matrix](supported-matrix.md) · [README](../README.md)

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

## Playback matrix · 播放兼容矩阵

The pre-release checks below used the fixed Rust emitter at the linked
revisions, Expo SDK 58 (expo 58.1.3), React Native 0.88.2 and
`lottie-react-native` 7.5.2. iOS captures are converted from Display P3 to sRGB with ColorSync before comparison. Each percentage is the maximum relative RGB
difference from the SVG among nine corresponding frames. These checks cover
only the fixtures and versions listed here.

| Environment | Compiler | Max error | Result |
| --- | --- | ---: | --- |
| Pixel 6 profile, Android 15 (API 35), Expo Go 58.0.7 | `22be444` | 2.60% | [Passed](https://github.com/XueHua-s/svg2lottie/actions/runs/49092984907/job/151013493893) |
| iPhone SE (3rd generation), iOS 26.2, Expo Go 58.0.9 | `22be444` | 3.63% | [Passed](https://github.com/XueHua-s/svg2lottie/actions/runs/49092984907/job/151013493600) |
| Physical Android and iOS devices, OS accessibility preferences, production navigation | — | — | Untested |

Each platform recorded 17 captures. Both replayed the payment animation
on remount, held the reduced-motion frame and resumed a moving pulse after
the OS returned to the app. The [earlier iOS check](https://github.com/XueHua-s/svg2lottie/actions/runs/49091522007/job/151008910566)
timed out during a cold launch of Settings. The test now waits for the
background and active states before comparing four frames after the return.

For the published package, [native playback runs](https://github.com/XueHua-s/svg2lottie/actions/workflows/mobile.yml)
on website version updates check the npm output against the checked-out core
and render the npm files. The logs identify the input as `rendering npm` or
`rendering checkout`.

两台模拟器各记录 17 张截图。均通过九个关键帧对照、两次挂载播放、
应用静态展示与前后台恢复测试。iOS 原图经色彩管理转换到 sRGB 后再与
浏览器参考图比较。网站更新依赖时会用实际 npm 包导出的动画复测。
真机 GPU、系统无障碍开关及正式应用导航栈仍需单独验证。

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
