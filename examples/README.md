# SVG and CSS animation examples

[Try the gallery](https://svg2lottie.pages.dev/examples/) · [中文动画库](https://svg2lottie.pages.dev/zh/examples/) · [React Native and Expo](react-native/) · [Agent skill](../skills/svg-to-lottie/SKILL.md)

Keep the SVG as the source. Edit it locally or in the converter. Use the JSON
as a build artifact. Each link below opens a different starting file.
[Request an example or share a player result](https://github.com/XueHua-s/svg2lottie/issues/new?template=feature_request.yml)
with your target screen, player version and a minimal shareable SVG.
All examples are covered by the repository's [MIT license](../LICENSE).

<!-- gallery:start -->

| Editable source | Preview and edit | Lottie JSON at 60 fps | Player mode |
| --- | --- | --- | --- |
| [Audio waveform](../fixtures/equalizer.svg) | [Edit](https://svg2lottie.pages.dev/#equalizer) · [音频波形](https://svg2lottie.pages.dev/zh/#equalizer) | [72 frames](https://svg2lottie.pages.dev/examples/equalizer.json) | Loop |
| [Payment success](../fixtures/payment.svg) | [Edit](https://svg2lottie.pages.dev/#payment) · [支付成功](https://svg2lottie.pages.dev/zh/#payment) | [49 frames](https://svg2lottie.pages.dev/examples/payment.json) | Once |
| [Like button](../fixtures/like.svg) | [Edit](https://svg2lottie.pages.dev/#like) · [点赞反馈](https://svg2lottie.pages.dev/zh/#like) | [43 frames](https://svg2lottie.pages.dev/examples/like.json) | Once |
| [Typing indicator](../fixtures/typing.svg) | [Edit](https://svg2lottie.pages.dev/#typing) · [正在输入](https://svg2lottie.pages.dev/zh/#typing) | [72 frames](https://svg2lottie.pages.dev/examples/typing.json) | Loop |
| [Rocket launch](../fixtures/rocket.svg) | [Edit](https://svg2lottie.pages.dev/#rocket) · [火箭升空](https://svg2lottie.pages.dev/zh/#rocket) | [144 frames](https://svg2lottie.pages.dev/examples/rocket.json) | Loop |
| [Notification bell](../fixtures/bell.svg) | [Edit](https://svg2lottie.pages.dev/#bell) · [通知铃铛](https://svg2lottie.pages.dev/zh/#bell) | [61 frames](https://svg2lottie.pages.dev/examples/bell.json) | Once |
| [Connection restored](../fixtures/reconnect.svg) | [Edit](https://svg2lottie.pages.dev/#reconnect) · [连接已恢复](https://svg2lottie.pages.dev/zh/#reconnect) | [61 frames](https://svg2lottie.pages.dev/examples/reconnect.json) | Once |
| [Loading spinner](../fixtures/spinner.svg) | [Edit](https://svg2lottie.pages.dev/#spinner) · [加载指示器](https://svg2lottie.pages.dev/zh/#spinner) | [84 frames](https://svg2lottie.pages.dev/examples/spinner.json) | Loop |
| [Draw a checkmark](../fixtures/checkmark.svg) | [Edit](https://svg2lottie.pages.dev/#checkmark) · [绘制完成标记](https://svg2lottie.pages.dev/zh/#checkmark) | [40 frames](https://svg2lottie.pages.dev/examples/checkmark.json) | Once |
| [Status pulse](../fixtures/pulse.svg) | [Edit](https://svg2lottie.pages.dev/#pulse) · [脉冲指示灯](https://svg2lottie.pages.dev/zh/#pulse) | [78 frames](https://svg2lottie.pages.dev/examples/pulse.json) | Loop |

<!-- gallery:end -->

The [catalog](https://svg2lottie.pages.dev/examples/catalog.json) exposes the
source, output, frame count, dimensions, playback flag and an editing prompt
in English and Chinese for each animation. One-shot animations include an
extra frame to hold the completed drawing. Set the player's loop flag explicitly.
The waveform is illustrative and uses no microphone input. Play the reconnection badge once, after network access actually returns. Trigger the payment
animation only after your app has received confirmation.

To add a sample, put an original, redistributable SVG in [fixtures](../fixtures/).
Register it in [sources](../app/src/gallery/sources.ts) and [the gallery](../app/src/gallery/catalog.ts).
Add semantic checks and representative frames to the [gallery tests](../scripts/test-gallery.ts).
Run `npm run build:app`, `npm run docs:examples` and `npm run test:app`. The website builds downloadable
JSON from the pinned npm package. Keep generated assets out of Git.
