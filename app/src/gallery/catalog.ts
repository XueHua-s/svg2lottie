import type { ExampleId } from './sources';

type Localized = { en: string; zh: string };

interface Example {
  id: ExampleId;
  loop: boolean;
  name: Localized;
  summary: Localized;
  features: readonly string[];
  prompt: Localized;
}

export const examples = [
  {
    id: 'equalizer', loop: true,
    name: { en: 'Audio waveform', zh: '音频波形' },
    summary: {
      en: 'Eleven vertical bars pulsing with staggered negative delays.',
      zh: '十一根音柱错峰伸缩律动，使用负延迟实现无缝循环。',
    },
    features: ['transform: scale', 'negative animation-delay', 'ease-in-out'],
    prompt: {
      en: 'Edit equalizer.svg so the eleven bars pulse twice as slowly. Double the duration and each negative delay. Keep the vertical centers fixed and verify a 144-frame loop at 60 fps.',
      zh: '将 equalizer.svg 的十一根音柱放慢一倍。把动画时长和每个负延迟都乘以二，保持垂直中心不动，验证 60 FPS 下的循环为 144 帧。',
    },
  },
  {
    id: 'payment', loop: false,
    name: { en: 'Payment success', zh: '支付成功' },
    summary: {
      en: 'Card lift, popping confirmation badge and drawn checkmark.',
      zh: '卡片上移后弹出绿色徽章，并按描边路径画出完成勾选。',
    },
    features: ['transform: translate', 'transform: scale', 'opacity', 'stroke-dashoffset'],
    prompt: {
      en: 'In payment.svg, change the card to indigo and keep the badge green. Draw the check over 400 ms starting at 500 ms. Play once and hold the complete check.',
      zh: '将 payment.svg 的卡片改为靛蓝色，保留绿色徽章。从第 500 毫秒开始，用 400 毫秒画出勾。只播放一次，最后保留完整的勾。',
    },
  },
  {
    id: 'like', loop: false,
    name: { en: 'Like button', zh: '点赞反馈' },
    summary: {
      en: 'Bouncing heart with radiating spark burst that holds active state.',
      zh: '心形弹性放大并伴随星芒扩散淡出，最终保持点赞状态。',
    },
    features: ['transform: scale', 'opacity', 'animation-fill-mode: forwards'],
    prompt: {
      en: 'Adapt like.svg for a quieter tap response. Reduce the peak scale to 1.06 and shorten both tracks to 500 ms. Keep the heart visible after the sparks fade.',
      zh: '把 like.svg 改成更轻柔的点击反馈。最大缩放改为 1.06，两段动画时长都改为 500 毫秒，星芒消退后保留心形。',
    },
  },
  {
    id: 'typing', loop: true,
    name: { en: 'Typing indicator', zh: '正在输入' },
    summary: {
      en: 'Three staggered chat dots rising and fading in a seamless loop.',
      zh: '聊天气泡内三枚圆点错峰起伏并渐变透明度，循环播放。',
    },
    features: ['transform: translate', 'opacity', 'negative animation-delay'],
    prompt: {
      en: 'Edit typing.svg for a dark chat bubble. Use three mint dots and reverse their delay order so the wave travels right to left. Preserve the 1.2 second cycle.',
      zh: '把 typing.svg 的气泡改为深色，圆点改为薄荷绿。反转三个点的延迟顺序，让波动从右向左传递，保留 1.2 秒的循环。',
    },
  },
  {
    id: 'rocket', loop: true,
    name: { en: 'Rocket launch', zh: '火箭升空' },
    summary: {
      en: 'Floating rocket with four pulsing flame cycles per loop.',
      zh: '悬浮升空的火箭动画，单个循环内包含四次尾焰闪烁。',
    },
    features: ['transform: translate', 'opacity', 'multi-track loop'],
    prompt: {
      en: 'Edit rocket.svg for an onboarding screen. Double the vertical hover distance, keep the stars fixed in place and preserve four flame pulses per 2.4 second loop.',
      zh: '修改 rocket.svg 用于引导页。将火箭垂直移动距离加倍，星星位置不动，保留每 2.4 秒四次火焰闪烁。',
    },
  },
  {
    id: 'bell', loop: false,
    name: { en: 'Notification bell', zh: '通知铃铛' },
    summary: {
      en: 'Damped swinging notification bell with an incoming alert badge.',
      zh: '通知铃铛绕支点衰减摆动并停稳，同时弹出红色提醒角标。',
    },
    features: ['transform: rotate', 'transform: scale', 'opacity'],
    prompt: {
      en: 'Reduce the swing angles in bell.svg by half while keeping the pivot fixed at (64, 23). Ring once, settle upright and keep the red notification badge visible.',
      zh: '将 bell.svg 的各次摆动角度减半，支点保持在 (64, 23)。只响一次，结束时铃铛竖直并保留红色角标。',
    },
  },
  {
    id: 'reconnect', loop: false,
    name: { en: 'Connection restored', zh: '连接已恢复' },
    summary: {
      en: 'Three staggered signal arcs followed by a checkmark confirmation badge.',
      zh: '三条信号弧线依次点亮，随后弹出绿色勾选确认徽章。',
    },
    features: ['opacity', 'transform: scale', 'animation-delay'],
    prompt: {
      en: 'In reconnect.svg, delay the confirmation badge from 700 ms to 900 ms. Keep the three signal arcs staggered and check that the checkmark holds on the last of 73 frames at 60 fps.',
      zh: '把 reconnect.svg 中确认徽章的延迟从 700 毫秒改为 900 毫秒。保持三条信号弧线的错峰顺序，确认 60 FPS 下共 73 帧，末帧保留勾选标记。',
    },
  },
  {
    id: 'spinner', loop: true,
    name: { en: 'Loading spinner', zh: '加载指示器' },
    summary: {
      en: 'Continuous rotating ring with traveling rounded stroke arc.',
      zh: '持续旋转的加载圆环，搭配圆角描边弧线往复扫动。',
    },
    features: ['transform: rotate', 'stroke-dashoffset', 'linear + ease-in-out'],
    prompt: {
      en: 'Make spinner.svg use a 1 second cycle for both rotation and stroke travel. Keep the rounded ends and check that the loop has no jump at frame 60.',
      zh: '将 spinner.svg 的旋转和描边移动周期同时改为 1 秒。保留圆形端点，按 60 FPS 检查循环衔接是否平滑。',
    },
  },
  {
    id: 'checkmark', loop: false,
    name: { en: 'Draw a checkmark', zh: '绘制完成标记' },
    summary: {
      en: 'Sequential stroke reveal drawing the outer circle then the tick.',
      zh: '按顺序通过描边偏移先绘制外圈，再以贝塞尔缓动画出勾选。',
    },
    features: ['stroke-dashoffset', 'cubic-bezier', 'animation-delay'],
    prompt: {
      en: 'Change checkmark.svg to draw its ring over 500 ms, then reveal the tick over 300 ms. Match the delay to the ring duration and hold both strokes at the end.',
      zh: '将 checkmark.svg 改为用 500 毫秒画圆环，再用 300 毫秒画勾。让勾的延迟与画圆时长相同，最后保留两条描边。',
    },
  },
  {
    id: 'pulse', loop: true,
    name: { en: 'Status pulse', zh: '脉冲指示灯' },
    summary: {
      en: 'Centered status dot alternating scale and opacity for live indicators.',
      zh: '围绕中心交替缩放并变化透明度的状态脉冲指示灯。',
    },
    features: ['transform: scale', 'opacity', 'transform-box: fill-box', 'alternate'],
    prompt: {
      en: 'Slow pulse.svg to 900 ms per direction. Preserve the center and opacity range. Compile at 60 fps and check for a 108-frame loop.',
      zh: '把 pulse.svg 放慢到单程 900 毫秒，保持圆心和透明度范围不变。按 60 FPS 编译并检查完整循环是否为 108 帧。',
    },
  },
] as const satisfies readonly Example[];
