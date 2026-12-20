# svg2lottie roadmap · 发展计划

[Online converter](https://svg2lottie.pages.dev/) · [中文在线转换](https://svg2lottie.pages.dev/zh/) · [README](../README.md) · [简体中文 README](../README.zh-CN.md) · [Support matrix](supported-matrix.md) · [Mobile playback](mobile-playback.md)

Make SVG and embedded CSS a practical source format for Lottie assets that a
developer or a coding agent can revise. The shortest proof is an editable
source, a reproducible build and a preview in the intended player.

让开发者和编程助手用 SVG 与内嵌 CSS 维护动画，交付可复现的 Lottie 文件。
从一个能编辑、能构建、能在目标播放器中验证的应用场景出发。

## 1. Publish reusable examples · 发布可复用示例

**v0.1.1** · [Gallery](https://svg2lottie.pages.dev/examples/) · [中文动画库](https://svg2lottie.pages.dev/zh/examples/) · [Agent skill](../skills/svg-to-lottie/SKILL.md)

- Ship nine SVG and JSON pairs with localized edit prompts, a direct link to
  the editor and explicit loop settings. Include loading, payment confirmation,
  reactions, chat, notifications, audio and onboarding.
- Compare the source and Lottie renders at 35 gallery frame positions, in
  addition to the local playground tests. Verify an edited animation through
  the Node.js API and bundle sample JSON for Android and iOS with Expo.
- Verify the npm tarball outside the repository, publish via trusted publishing,
  then pin the converter to the public version. Verify production downloads
  and the machine-readable catalog after deployment.

验收以九组源文件与输出一一对应为准。检查网页回放、修改提示词、下载、
重新编译、移动端打包及公开 npm 安装。原生设备播放效果单独验收。

## 2. Verify mobile playback · 验证移动端播放

**v0.2.0** · [Player matrix](mobile-playback.md) · [Reproduce the checks](../tests/mobile/) · [CI runs](https://github.com/XueHua-s/svg2lottie/actions/workflows/mobile.yml)

Render pulse, payment and equalizer in Expo Go. Compare nine frames per
platform with the SVG at the same times. Exercise remounts, the app's static
motion policy and a trip to the background. An Android loading failure led
to a regression test for shape field order. Rebuild JSON produced by 0.1.x.

Keep simulator results separate from physical devices. The next validation
needs a device model, OS, player version, source revision and a recording
with the system motion setting both enabled and disabled.

用 Expo Go 验证三组动画、重播、静态展示和前后台切换。Android 加载失败
已转成字段顺序回归用例。请重新生成 0.1.x 导出的 JSON。真机 GPU 和系统
“减少动态效果”开关仍需分别验证，提交结果时请附设备、版本、源码和录屏。

## 3. Improve authoring feedback · 改进创作反馈

**v0.2.0** · [API](../README.md#api) · [Support matrix](supported-matrix.md) · [Package checks](releasing.md#verify-real-installs)

Call `compileWithDiagnostics` or `compile_svg_with_diagnostics` when
partial output matters. Report the first 32 skipped scene subtrees, their
source positions and the number of further omissions. Keep fatal errors
and the existing string API. Check both candidate archives and published
versions on Node.js 22 and 24.

可选诊断会列出被跳过的元素及源码位置，最多展示 32 条并统计其余数量。
原有字符串接口仍可用。空警告不能排除不支持的样式或播放器差异。
后续按可复现的输入补充诊断，每项都需验证有无警告两种调用的输出一致。

## 4. Grow from demonstrated use · 按真实需求扩展示例

**v0.2.0** · [Connection restored](https://svg2lottie.pages.dev/#reconnect) · [中文示例](https://svg2lottie.pages.dev/zh/#reconnect) · [Request an example](https://github.com/XueHua-s/svg2lottie/issues/new?template=feature_request.yml)

On 13 December 2026 there were no open user issues to rank use cases.
The [npm download count](https://api.npmjs.org/downloads/point/2026-12-06:2026-12-12/svg2lottie)
does not identify apps or frameworks. We chose a short connection-restored
cue as an experiment for app status screens. Change the badge delay from 700 ms to 900 ms to
extend it from 61 to 73 frames at 60 fps. Play once. All ten examples include
editable SVG, JSON, localized edit prompts and visual checks.

After each release, a maintainer with repository traffic access can run
`npm run review:adoption` locally with an authenticated GitHub CLI. Review
open issues, npm downloads for the last seven complete days and aggregate referral
sources. Keep traffic data private. Prefer an example that resolves a
reproducible user request. Verify permission to share the SVG, test the edit
and visible frames, then run `npm run build:app`, `npm run docs:examples`
and `npm run test:app`. Check the deployed catalog, agent instructions and
downloads after the website update.

首次复核时暂无公开用户问题，下载量也无法说明具体框架的使用情况。
本次选用“网络恢复”验证应用状态反馈场景。修改徽章延迟可将 61 帧延长至
73 帧，适合单次播放。每次发布后在本地复核问题、下载和来源，优先选择
有真实反馈且可以公开复现的场景。新增示例需注明授权、播放方式和可核对
的修改结果，并完成画面对比和线上下载验证。搜索排名、训练收录和模型推荐
均由外部平台决定。
