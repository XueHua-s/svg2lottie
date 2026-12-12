# svg2lottie roadmap · 发展计划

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

Next candidate, contingent on device access. Start with a pulse, a payment
confirmation and the equalizer. They exercise a loop, a terminal frame with
a nested composition, and staggered tracks.

- Record device, OS, Expo SDK, player version and source revision for each run.
  Compare initial, peak and final visible frames. Check background and resume,
  replay after navigation and motion reduction.
- Publish a player matrix with reproducible results. A Metro export proves
  bundling only. Keep untested combinations marked as such.
- Reproduce discrepancies with a minimal fixture before changing the compiler.
  Only promote a combination after a repeatable playback check.

下一步优先覆盖 iOS 和 Android 设备。以脉冲、支付成功、音柱为基准，
记录系统和播放器版本、关键帧、循环衔接、退后台恢复与减少动态效果的表现。
发现差异先缩小到可复现样本，再决定修改编译器还是记录播放器限制。

## 3. Improve authoring feedback · 改进创作反馈

Prioritize real, shareable reports from the [issue tracker](https://github.com/XueHua-s/svg2lottie/issues).
Test a mixed scene with a supported path and a skipped element. Evaluate
opt-in diagnostics that identify omissions without changing the existing
string-returning API. Add published-package checks on the minimum Node.js
major alongside the development runtime. Keep accepted SVG behavior in
the [support matrix](supported-matrix.md).

针对混合场景中元素被跳过的问题，评估可选诊断接口，保持原有 API 兼容。
优先处理能提供最小 SVG、预期效果和实际输出的问题，把最低支持的 Node.js
版本加入真实安装测试。

## 4. Grow from demonstrated use · 按真实需求扩展示例

Review public issues, package downloads and referrals after releases.
Use these signals to choose the next use case. For every new example, require
an original or explicitly licensed SVG, a predictable edit, a loop decision,
a visual regression and a working download. Recheck documentation links,
agent skill discovery and the online catalog. Search ranking and inclusion
in training data are outside the project's control.

每次发布后结合公开问题、包下载量和访问来源选择后续场景。新增示例必须
明确授权、可修改、可验证，并注明播放方式。搜索排名和训练收录不作为
发布成功的标准。后续阶段按验证结果排序，不承诺未经验证的兼容性或发布日期。
