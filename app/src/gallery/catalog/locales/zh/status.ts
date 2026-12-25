import type { CategoryCopy } from '../../specs';

export const status_zh: CategoryCopy<'status'> = {
  equalizer: {
    name: '音频波形',
    summary: '十一根音柱错峰伸缩律动，使用负延迟实现无缝循环。',
    prompt: '将 equalizer.svg 的十一根音柱放慢一倍。把动画时长和每个负延迟都乘以二，保持垂直中心不动，验证 60 FPS 下的循环为 144 帧。',
  },
  reconnect: {
    name: '连接已恢复',
    summary: '三条信号弧线依次点亮，随后弹出绿色勾选确认徽章。',
    prompt: '把 reconnect.svg 中确认徽章的延迟从 700 毫秒改为 900 毫秒。保持三条信号弧线的错峰顺序，确认 60 FPS 下共 73 帧，末帧保留勾选标记。',
  },
  pulse: {
    name: '脉冲指示灯',
    summary: '围绕中心交替缩放并变化透明度的状态脉冲指示灯。',
    prompt: '把 pulse.svg 放慢到单程 900 毫秒，保持圆心和透明度范围不变。按 60 FPS 编译并检查完整循环是否为 108 帧。',
  },
  radar: {
    name: '雷达扫描',
    summary: '雷达扇面持续旋转扫描，搭配错峰闪烁的目标光点。',
    prompt: '编辑 radar.svg，改为每 2 秒顺时针扫描一周并采用祖母绿目标点。保持扫描圆心居中，验证 60 FPS 下为 120 帧循环。',
  },
  charging: {
    name: '电池充电',
    summary: '电池框架内电量格依次充盈，闪电图标持续柔和脉动。',
    prompt: '更新 charging.svg，让电量格按 1.5 秒循环依次点亮，同时闪电柔和脉冲。保持外框静止，验证 60 FPS 下为 90 帧。',
  },
  alert: {
    name: '警告提醒',
    summary: '圆角警告三角衰减抖动后稳住，内部感叹号按描边绘出。',
    prompt: '将 alert.svg 的抖动幅度减小三分之一，并用 300 毫秒绘出感叹号竖线。单次播放并保持端正的警告图标。',
  },
  'heart-beat': {
    name: '心跳监测',
    summary: '健康心形图标以干脆的双拍心律周期性缩放跳动。',
    prompt: '调整 heart-beat.svg 为 1.2 秒双拍心律循环并采用玫瑰红填充。保持缩放居中，验证 60 FPS 下为 72 帧循环。',
  },
  'shield-check': {
    name: '安全已校验',
    summary: '安全盾牌沿外轮廓完成描边绘制，随后居中绘出校验勾选。',
    prompt: '在 shield-check.svg 中，用 550 毫秒绘出盾牌外框，从第 500 毫秒起用 300 毫秒绘出勾选。单次播放并保留全部描边。',
  },
  'cloud-done': {
    name: '云端已同步',
    summary: '云朵轮廓轻柔落稳，绿色徽章弹出并绘出完成勾选。',
    prompt: '编辑 cloud-done.svg，让云朵在 350 毫秒落稳、徽章在 350 毫秒弹出、勾选在 300 毫秒内绘出。单次播放并保持同步态。',
  },
  'wifi-scan': {
    name: 'Wi-Fi 搜索',
    summary: '三道同心无线信号弧自下而上依次点亮并循环扫描。',
    prompt: '让 wifi-scan.svg 的三条信号弧通过均匀负延迟按 1.2 秒循环依次点亮。验证 60 FPS 下为 72 帧无缝循环。',
  },
  'server-ping': {
    name: '服务器心跳',
    summary: '双层机架服务器配备错峰闪烁状态灯与数据条脉冲。',
    prompt: '编辑 server-ping.svg，将状态灯设为 1.2 秒循环并改为青色激活指示。保持机架外壳固定，验证 60 FPS 下为 72 帧。',
  },
  'cpu-active': {
    name: '处理器运行',
    summary: '芯片内核稳定呼吸发光，外围八枚引脚成对交替闪烁。',
    prompt: '更新 cpu-active.svg，让芯片内核与交替引脚组按单程 1 秒往复脉冲。验证 60 FPS 下为 120 帧循环。',
  },
  'database-sync': {
    name: '数据库同步',
    summary: '三层圆柱数据库节点上的状态灯自上而下依次脉动。',
    prompt: '调整 database-sync.svg，使三枚状态灯通过均匀负延迟按 1.5 秒级联脉动。验证 60 FPS 下为 90 帧循环。',
  },
  'git-merge': {
    name: 'Git 合并',
    summary: '特性分支曲线汇入主干，顶部合并节点弹出绿色确认。',
    prompt: '在 git-merge.svg 中，用 500 毫秒绘出分支曲线，并在第 480 毫秒弹出绿色合并提交节点。单次播放并保持合并状态。',
  },
  'build-pass': {
    name: '构建通过',
    summary: 'CI 流水线阶段自左向右依次填满，终点弹出绿色通过徽章。',
    prompt: '编辑 build-pass.svg，让流水线在 650 毫秒内填充完毕并弹出绿色勾选徽章。单次播放并在末帧保持通过状态。',
  },
  'error-cross': {
    name: '错误提示',
    summary: '红色错误圆章横向衰减抖动，内部两道叉号笔画依次绘出。',
    prompt: '修改 error-cross.svg，将横向抖动幅度减半，并让两道叉号间隔 120 毫秒绘出。单次播放并保持完整错误图标。',
  },
  'info-badge': {
    name: '信息提示',
    summary: '蓝色圆形信息徽章缩放显现，竖杠绘出后顶部圆点弹出。',
    prompt: '在 info-badge.svg 中，用 350 毫秒缩放蓝色圆章、250 毫秒绘出字母竖杠并弹出顶圆点。单次播放并保持信息图标。',
  },
  'sun-rays': {
    name: '晴朗阳光',
    summary: '暖色太阳核心搭配八道外围光线 360 度平稳旋转。',
    prompt: '将 sun-rays.svg 放慢至 2.4 秒线性绕中心旋转，太阳核心保持稳定。验证 60 FPS 下为 144 帧无缝循环。',
  },
  'moon-stars': {
    name: '夜间模式',
    summary: '弯月轻柔左右摇曳，身旁两颗四角星错峰闪烁。',
    prompt: '编辑 moon-stars.svg，让弯月按单程 1.2 秒往复摇摆正负 5 度，两颗星错相闪烁。验证 60 FPS 下为 144 帧循环。',
  },
  'rain-cloud': {
    name: '阵雨天气',
    summary: '柔和云朵下方三道斜向雨滴通过负延迟错峰下落淡出。',
    prompt: '修改 rain-cloud.svg，让三道雨滴通过错峰负延迟在 1.2 秒内循环下落。云朵保持静止，验证 60 FPS 下为 72 帧。',
  },
  'flame-hot': {
    name: '热门火焰',
    summary: '内外双层火焰围绕底部支点自然拉伸摇曳。',
    prompt: '调整 flame-hot.svg，以底部为中心按单程 600 毫秒往复缓入缓出摇曳。验证 60 FPS 下为 72 帧循环。',
  },
  'bluetooth-pair': {
    name: '蓝牙已配对',
    summary: '中心蓝牙徽章落稳后，左右两侧配对电波弧依次点亮。',
    prompt: '在 bluetooth-pair.svg 中，待徽章落稳后让内外配对弧间隔 180 毫秒点亮。单次播放并保持所有弧线常亮。',
  },
  'gps-lock': {
    name: '定位已锁定',
    summary: '外围准星环旋转 90 度并向中心坐标点收缩锁定。',
    prompt: '编辑 gps-lock.svg，让准星环用 550 毫秒缓出绕中心旋转并收缩锁定。单次播放并保持定位锁定状态。',
  },
  'volume-wave': {
    name: '声音播放',
    summary: '左侧扬声器向外发射三道弧形声波并错峰循环律动。',
    prompt: '更新 volume-wave.svg，让三道声波弧通过均匀负延迟按 1.2 秒循环向外脉动。验证 60 FPS 下为 72 帧循环。',
  },
  'live-beacon': {
    name: '直播信号',
    summary: '广播发射塔向左右交替发射成对无线电波弧。',
    prompt: '调整 live-beacon.svg，将双侧电波改为绯红色并按单程 1 秒往复脉冲。保持中轴塔身清晰，验证 60 FPS 下为 120 帧。',
  },
};
