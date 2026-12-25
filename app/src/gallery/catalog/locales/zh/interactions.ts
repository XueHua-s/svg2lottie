import type { CategoryCopy } from '../../specs';

export const interactions_zh: CategoryCopy<'interactions'> = {
  payment: {
    name: '支付成功',
    summary: '卡片上移后弹出绿色徽章，并按描边路径画出完成勾选。',
    prompt: '将 payment.svg 的卡片改为靛蓝色，保留绿色徽章。从第 500 毫秒开始，用 400 毫秒画出勾。只播放一次，最后保留完整的勾。',
  },
  like: {
    name: '点赞反馈',
    summary: '心形弹性放大并伴随星芒扩散淡出，最终保持点赞状态。',
    prompt: '把 like.svg 改成更轻柔的点击反馈。最大缩放改为 1.06，两段动画时长都改为 500 毫秒，星芒消退后保留心形。',
  },
  typing: {
    name: '正在输入',
    summary: '聊天气泡内三枚圆点错峰起伏并渐变透明度，循环播放。',
    prompt: '把 typing.svg 的气泡改为深色，圆点改为薄荷绿。反转三个点的延迟顺序，让波动从右向左传递，保留 1.2 秒的循环。',
  },
  sparkles: {
    name: 'AI 星光',
    summary: '三颗四角星通过负延迟错峰闪烁缩放，呈现灵动光彩。',
    prompt: '将 sparkles.svg 改为暖金色与紫罗兰配色，闪烁周期设为 1.5 秒。保持负延迟错峰，验证 60 FPS 下为 90 帧循环。',
  },
  bookmark: {
    name: '收藏书签',
    summary: '书签缎带弹性放大定格，顶部星标清脆弹出。',
    prompt: '编辑 bookmark.svg，把书签改为琥珀色，450 毫秒内弹性放大至 1.12 倍并弹出顶部星标。单次播放并保持已收藏状态。',
  },
  toggle: {
    name: '开关切换',
    summary: '胶囊开关圆钮从左滑至右侧，随后绘出确认勾选。',
    prompt: '在 toggle.svg 中，让圆钮用 350 毫秒以平滑贝塞尔曲线滑至右侧，再用 250 毫秒画出勾选。单次播放并保持开启态。',
  },
  trophy: {
    name: '解锁奖杯',
    summary: '成就奖杯弹跳登场，伴随庆祝星光与底座描边绘出。',
    prompt: '调整 trophy.svg，使奖杯在 500 毫秒内缩放落位，星光在 550 毫秒达到峰值，底座线条完整绘出。单次播放并保留奖杯。',
  },
  'thumbs-up': {
    name: '竖起大拇指',
    summary: '点赞徽章先微仰蓄力再弹性放大，三枚庆祝圆点随之浮现。',
    prompt: '编辑 thumbs-up.svg，先向后微倾 -10 度，再在 550 毫秒内放大至 1.1 倍并显现三枚圆点。单次播放并保持最终态。',
  },
  'star-rating': {
    name: '星标评分',
    summary: '金色五角星弹性跃出，四周五道星芒同步绽放淡出。',
    prompt: '修改 star-rating.svg，让五角星在 500 毫秒内由 0.5 倍弹至 1.12 倍再回落到 1.0 倍，星芒随后淡出。单次播放并保留星标。',
  },
  'copy-success': {
    name: '复制成功',
    summary: '前景文档卡片向右上方轻移，并按描边画出绿色勾选。',
    prompt: '在 copy-success.svg 中，让前景页在 350 毫秒内向右上移动 4 px，第 300 毫秒起用 300 毫秒画绿勾。单次播放并保持。',
  },
  'share-nodes': {
    name: '分享节点',
    summary: '两条连线由左侧中心节点向外绘出并弹出两个目标节点。',
    prompt: '编辑 share-nodes.svg，用 400 毫秒绘出两条分支连线，并在第 350 毫秒弹出右侧双节点。单次播放并保持连通结构。',
  },
  'filter-sliders': {
    name: '筛选滑块',
    summary: '三条横向筛选轨道上的圆钮依次滑至目标位置并定格。',
    prompt: '更新 filter-sliders.svg，让三枚圆钮间隔 80 毫秒起步并在 600 毫秒内滑至目标位。单次播放并保持调校结果。',
  },
  'menu-close': {
    name: '菜单转关闭',
    summary: '上下两条菜单线向中心靠拢旋转 45 度化作关闭叉号，中线淡出。',
    prompt: '调整 menu-close.svg，让上下横条在 400 毫秒内交汇旋转成叉号，中条在 200 毫秒内淡出。单次播放并保持关闭图标。',
  },
  'plus-expand': {
    name: '展开加号',
    summary: '圆形悬浮加号旋转 90 度，外围装饰环同步舒展扩张。',
    prompt: '在 plus-expand.svg 中，让加号用 450 毫秒旋转 90 度，外圈柔和扩张。单次播放并保持清晰按钮形态。',
  },
  'cart-add': {
    name: '加入购物车',
    summary: '购物车轻快前滑落稳，包裹落入篮中并弹出数量角标。',
    prompt: '编辑 cart-add.svg，使包裹在第 400 毫秒落入车内，右上角标弹至 1.15 倍后回稳到 1.0 倍。单次播放并保持装满状态。',
  },
  'gift-unbox': {
    name: '拆开礼盒',
    summary: '礼盒盖向上掀开并微倾，三枚彩色礼花圆点顺势升起。',
    prompt: '修改 gift-unbox.svg，让盒盖用 550 毫秒抬升 10 px 并倾斜 8 度，三枚圆点随之升起。单次播放并保持开启态。',
  },
  'confetti-pop': {
    name: '礼花绽放',
    summary: '中心庆祝徽章弹性放大，周围八枚彩纸同步向外飞散。',
    prompt: '调整 confetti-pop.svg，让中心徽章用 450 毫秒落位，并将八枚彩纸扩散范围扩大 20%。单次播放并保持欢庆定格。',
  },
  'clap-applause': {
    name: '鼓掌互动',
    summary: '圆形互动徽章轻快双击脉冲，顶部三道欢呼射线随之点亮。',
    prompt: '在 clap-applause.svg 中，让徽章在 650 毫秒内完成两次脉冲并点亮顶部三条射线。单次播放并保持激活徽章。',
  },
  'crown-vip': {
    name: 'VIP 皇冠',
    summary: '金色皇冠平缓落至底座横条，顶部三颗宝石依次弹出。',
    prompt: '编辑 crown-vip.svg，让皇冠用 450 毫秒落稳，三颗宝石间隔 100 毫秒依次弹出。单次播放并保持完整金色皇冠。',
  },
  'slider-adjust': {
    name: '滑块调节',
    summary: '横向滑轨上的滑块与数值气泡左右往复平滑滑动。',
    prompt: '将 slider-adjust.svg 设为单程 1.2 秒往复缓入缓出滑动，保持滑块与气泡对齐。验证 60 FPS 下为 144 帧循环。',
  },
  'checkbox-tick': {
    name: '复选框勾选',
    summary: '圆角复选框轻弹缩放，随后绘出干净利落的勾选线条。',
    prompt: '将 checkbox-tick.svg 改为祖母绿方框，300 毫秒弹性缩放后用 280 毫秒画出白勾。单次播放并保持选中状态。',
  },
  'radio-select': {
    name: '单选框选中',
    summary: '单选外环轻微脉冲，内部实心圆点弹性放大到位。',
    prompt: '编辑 radio-select.svg，让内圆用 350 毫秒从 0.2 倍弹至 1.0 倍并伴随外环轻脉。单次播放并保持选中态。',
  },
  'dropdown-open': {
    name: '下拉展开',
    summary: '选择框箭头旋转 180 度，三行菜单面板随之滑落展开。',
    prompt: '在 dropdown-open.svg 中，让箭头用 300 毫秒翻转，三行菜单项间隔 80 毫秒依次滑入。单次播放并保持展开菜单。',
  },
  'swipe-gesture': {
    name: '滑动手势',
    summary: '触控圆点沿横向轨道顺滑划过，身后伴随渐隐拖尾条。',
    prompt: '更新 swipe-gesture.svg，按 1.5 秒缓入缓出周期从左向右滑动。保持触点垂直居中，验证 60 FPS 下为 90 帧循环。',
  },
  'mic-record': {
    name: '语音录制',
    summary: '麦克风图标外围两道同心声波环往复扩散，指示实时录音。',
    prompt: '将 mic-record.svg 的录音波环改为珊瑚红，按单程 1 秒往复脉冲。保持麦克风居中，验证 60 FPS 下为 120 帧循环。',
  },
};
