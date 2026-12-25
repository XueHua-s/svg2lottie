import type { CategoryCopy } from '../../specs';

export const loaders_zh: CategoryCopy<'loaders'> = {
  spinner: {
    name: '加载指示器',
    summary: '持续旋转的加载圆环，搭配圆角描边弧线往复扫动。',
    prompt: '将 spinner.svg 的旋转和描边移动周期同时改为 1 秒。保留圆形端点，按 60 FPS 检查循环衔接是否平滑。',
  },
  orbit: {
    name: '双轨加载',
    summary: '同心轨道圆环搭配卫星圆点持续顺畅旋转。',
    prompt: '将 orbit.svg 改为 1.5 秒线性循环，并把卫星圆点改为青绿色。保持双轨居中，验证 60 FPS 下为 90 帧无缝循环。',
  },
  hourglass: {
    name: '翻转沙漏',
    summary: '沙漏框架平滑翻转 180 度，同时上下沙柱交替流落与回填。',
    prompt: '将 hourglass.svg 放慢至 2 秒循环，并把沙粒改为暖琥珀色。保持 180 度旋转中心不动，验证 60 FPS 下为 120 帧循环。',
  },
  'dots-wave': {
    name: '三点波浪',
    summary: '三枚横向圆点通过负延迟错峰弹跳，形成连续波浪。',
    prompt: '编辑 dots-wave.svg，将三枚圆点的弹跳高度提高 20%，周期设为 1.2 秒。保持负延迟均匀分布，验证 60 FPS 下为 72 帧循环。',
  },
  'ring-chase': {
    name: '双环追逐',
    summary: '内外同心弧线以 1 倍与 2 倍谐波速度同步追逐旋转。',
    prompt: '修改 ring-chase.svg，让外弧每 1.6 秒旋转一圈、内弧旋转两圈。验证 60 FPS 下为 96 帧无缝循环。',
  },
  pendulum: {
    name: '牛顿摆',
    summary: '三球钟摆围绕顶部支点左右平滑摆动。',
    prompt: '将 pendulum.svg 的摆动幅度缩小三分之一，顶部支点保持固定。使用 1.2 秒往复缓入缓出周期，验证 60 FPS 下共 144 帧。',
  },
  ripple: {
    name: '同心水波',
    summary: '两道同心圆环由中心圆点向外扩散并错峰淡出。',
    prompt: '调整 ripple.svg 为 1.5 秒扩散周期，第二道圆环设置 -0.75 秒延迟。保持中心圆点清晰，验证 60 FPS 下为 90 帧循环。',
  },
  'grid-pulse': {
    name: '九宫格脉冲',
    summary: '3×3 圆角方格沿对角线方向错峰缩放与渐变透明度。',
    prompt: '将 grid-pulse.svg 改为紫罗兰色调，并让对角波浪按 1.2 秒循环。保持每个方格中心不变，验证 60 FPS 下为 72 帧循环。',
  },
  'infinity-loop': {
    name: '跑道流光',
    summary: '圆角胶囊跑道上一段圆头描边持续顺滑巡航。',
    prompt: '编辑 infinity-loop.svg，让发光线段按 1.5 秒线性缓动绕跑道一周。保留圆角端点，验证 60 FPS 下为 90 帧循环。',
  },
  'clock-sweep': {
    name: '指针扫动',
    summary: '极简时钟表盘搭配持续旋转的分针与时针点缀。',
    prompt: '将 clock-sweep.svg 的分针改为每 1.5 秒旋转一圈，保持表盘圆心固定。验证 60 FPS 下为 90 帧循环。',
  },
  'bars-scale': {
    name: '对称律动条',
    summary: '五根竖直圆角加载条由中间向两侧对称伸缩。',
    prompt: '将 bars-scale.svg 改为 1 秒循环的祖母绿音条。保持以中轴为对称的错峰延迟，验证 60 FPS 下为 60 帧循环。',
  },
  'cube-shift': {
    name: '方块轮换',
    summary: '2×2 四枚圆角方块按节奏依次缩放并轻盈位移。',
    prompt: '编辑 cube-shift.svg，缩短方块位移距离并采用 1.6 秒循环。保持四个圆角一致，验证 60 FPS 下为 96 帧循环。',
  },
  'compass-spin': {
    name: '指南针摆动',
    summary: '罗盘圆环内菱形指针围绕中心支点平滑往复摇摆。',
    prompt: '将 compass-spin.svg 调整为绕表盘中心在 -35 度至 +35 度间平滑往复摆动，单程 1 秒。验证 60 FPS 下为 120 帧循环。',
  },
  'dna-helix': {
    name: '双螺旋交错',
    summary: '四组相对圆点竖向交错穿梭，并以缩放和透明度表现景深。',
    prompt: '将 dna-helix.svg 改为青色与靛蓝双链，周期设为 1.6 秒。保留错峰相位差，验证 60 FPS 下为 96 帧循环。',
  },
  metronome: {
    name: '节拍器',
    summary: '节拍器机身搭配配重摆杆左右均匀打拍。',
    prompt: '将 metronome.svg 设为 120 BPM，使用单程 500 毫秒的往复缓入缓出摆动。验证 60 FPS 下左右完整往返为 60 帧。',
  },
  windmill: {
    name: '风车加载',
    summary: '四叶几何风车围绕中心轴点顺畅 360 度旋转。',
    prompt: '编辑 windmill.svg 改为逆时针方向、1.2 秒线性旋转循环。保持中心轴点静止，验证 60 FPS 下为 72 帧循环。',
  },
  'typing-dots-circle': {
    name: '环形追逐点',
    summary: '八枚圆点沿圆周排列，通过负延迟追逐明暗与大小。',
    prompt: '将 typing-dots-circle.svg 改为石板蓝圆点，周期 1.2 秒并均匀设置负延迟。验证 60 FPS 下为 72 帧无缝循环。',
  },
  'flip-card': {
    name: '卡片翻转',
    summary: '圆角卡片沿中心轴水平翻转，内部徽章同步呼吸脉冲。',
    prompt: '调整 flip-card.svg，使用基于中心的 scaleX 在 1.5 秒内完成流畅翻转。中点保留描边可见，验证 60 FPS 下为 90 帧。',
  },
  'progress-fill': {
    name: '进度条填满',
    summary: '横向圆角进度轨道从左至右平滑填满并弹出完成圆点。',
    prompt: '编辑 progress-fill.svg，让进度条用 900 毫秒填满并在第 850 毫秒弹出完成圆点。单次播放并保持填满状态。',
  },
  'skeleton-shimmer': {
    name: '骨架屏微光',
    summary: '含头像与三行文本占位条的卡片错峰闪烁透明度。',
    prompt: '把 skeleton-shimmer.svg 适配为深色背景，使用低饱和灰蓝条并按 1.5 秒循环。保留错峰微光，验证 60 FPS 下为 90 帧。',
  },
  eclipse: {
    name: '日蚀环绕',
    summary: '弯月弧线平稳环绕微微脉动的太阳核心圆点。',
    prompt: '将 eclipse.svg 改为金色核心搭配靛蓝弯月，环绕周期设为 2 秒。保持两者同心，验证 60 FPS 下为 120 帧循环。',
  },
  'gears-turn': {
    name: '咬合齿轮',
    summary: '两枚啮合齿轮以相反方向同步平稳旋转。',
    prompt: '更新 gears-turn.svg，使两枚齿轮每 2 秒各自完成一圈反向线性旋转。保持各自轴心固定，验证 60 FPS 下为 120 帧。',
  },
  'step-loader': {
    name: '步骤进度',
    summary: '三个步骤节点与连接线从左到右依次点亮并保持完成态。',
    prompt: '在 step-loader.svg 中让三个节点间隔 300 毫秒依次点亮，每段连线用 250 毫秒绘出。单次播放并在末帧保持全部激活。',
  },
  'gauge-sweep': {
    name: '仪表盘扫针',
    summary: '半圆仪表弧内指针由左侧扫向目标刻度并稳住。',
    prompt: '编辑 gauge-sweep.svg，让指针用 800 毫秒缓出从 -75 度扫至 +60 度。只播放一次并在末帧保持目标读数。',
  },
  'bullseye-load': {
    name: '同心靶加载',
    summary: '三道同心靶环依次绘制显现，随后中心靶心弹跳点亮。',
    prompt: '调整 bullseye-load.svg，使外、中、内三环间隔 150 毫秒依次显现，随后弹出靶心圆点。单次播放并保留完整靶环。',
  },
};
