import type { CategoryCopy } from '../../specs';

export const icons_zh: CategoryCopy<'icons'> = {
  rocket: {
    name: '火箭升空',
    summary: '悬浮升空的火箭动画，单个循环内包含四次尾焰闪烁。',
    prompt: '修改 rocket.svg 用于引导页。将火箭垂直移动距离加倍，星星位置不动，保留每 2.4 秒四次火焰闪烁。',
  },
  bell: {
    name: '通知铃铛',
    summary: '通知铃铛绕支点衰减摆动并停稳，同时弹出红色提醒角标。',
    prompt: '将 bell.svg 的各次摆动角度减半，支点保持在 (64, 23)。只响一次，结束时铃铛竖直并保留红色角标。',
  },
  checkmark: {
    name: '绘制完成标记',
    summary: '按顺序通过描边偏移先绘制外圈，再以贝塞尔缓动画出勾选。',
    prompt: '将 checkmark.svg 改为用 500 毫秒画圆环，再用 300 毫秒画勾。让勾的延迟与画圆时长相同，最后保留两条描边。',
  },
  sync: {
    name: '同步刷新',
    summary: '双圆弧刷新箭头无缝连续 360 度旋转。',
    prompt: '将 sync.svg 改为 1.2 秒线性旋转，并把双弧改为天蓝色。保持旋转中心居中，验证 60 FPS 下为 72 帧循环。',
  },
  upload: {
    name: '云端上传',
    summary: '云朵轮廓内箭头循环上升并柔和淡出衔接。',
    prompt: '编辑 upload.svg，让上传箭头以 1.2 秒缓入缓出周期顺畅上升，云朵保持固定。验证 60 FPS 下为 72 帧循环。',
  },
  download: {
    name: '下载完成',
    summary: '箭头落入托盘后沿描边绘出进度线条并定格。',
    prompt: '在 download.svg 中，让箭头在 450 毫秒内落入托盘，随后用 350 毫秒画出托盘进度线。单次播放并保持完成状态。',
  },
  lock: {
    name: '安全上锁',
    summary: '挂锁锁梁下滑扣合，并伴随轻盈的机身弹性反馈。',
    prompt: '编辑 lock.svg，让锁梁用 400 毫秒闭合，随后锁体做 1.05 倍轻微回弹。单次播放并在末帧保持上锁状态。',
  },
  send: {
    name: '消息已发送',
    summary: '纸飞机斜向滑翔并绘出虚线尾迹，随后弹出勾选确认。',
    prompt: '调整 send.svg，让纸飞机用 500 毫秒滑翔并同步绘出尾迹，再弹出绿色确认勾。单次播放并定格在末帧。',
  },
  'mail-open': {
    name: '邮件已打开',
    summary: '信封展开，内页信纸缓缓升起并弹出提醒角标。',
    prompt: '在 mail-open.svg 中，让信纸用 500 毫秒上移 14 px，并在第 450 毫秒弹出提醒角标。单次播放并保持开启状态。',
  },
  'search-zoom': {
    name: '放大镜扫描',
    summary: '放大镜柔和巡航扫描，同时镜片内环呼吸脉冲。',
    prompt: '更新 search-zoom.svg 为 1.8 秒循环扫描，搭配柔和的靛蓝镜圈脉冲。保持图形不越界，验证 60 FPS 下为 108 帧。',
  },
  'calendar-check': {
    name: '日程已确认',
    summary: '日历卡片稳落到位后，内部按描边画出清晰勾选。',
    prompt: '将 calendar-check.svg 顶部栏改为珊瑚红，从第 400 毫秒起用 350 毫秒画出勾。单次播放并保持完成标记。',
  },
  'folder-open': {
    name: '打开文件夹',
    summary: '文件页从文件夹内微幅升起，前盖柔和落稳。',
    prompt: '编辑 folder-open.svg，让内页以缓出曲线在 450 毫秒内抬升 10 px。单次播放并在末帧保持展开状态。',
  },
  'clipboard-check': {
    name: '清单核对',
    summary: '剪贴板条目依次显现后按描边绘出完成勾选。',
    prompt: '在 clipboard-check.svg 中，将两条清单项间隔 120 毫秒显现，再用 350 毫秒画出勾选。单次播放并保持完成态。',
  },
  'trash-bin': {
    name: '删除回收',
    summary: '垃圾桶盖掀开后平滑合拢，桶身给出轻盈回弹反馈。',
    prompt: '调整 trash-bin.svg，让桶盖绕铰链掀起 22 度并在 700 毫秒内平滑闭合，桶身轻弹落稳。单次播放并保持闭合。',
  },
  'edit-pen': {
    name: '编辑签名',
    summary: '倾斜画笔自左向右滑动，同步绘出清晰横线。',
    prompt: '让 edit-pen.svg 的画笔用 650 毫秒沿底线滑行，并与 stroke-dashoffset 描边同步。单次播放并保留画笔与线条。',
  },
  'link-chain': {
    name: '链接扣合',
    summary: '左右圆角链环相向滑拢并咬合，中心闪现高光脉冲。',
    prompt: '编辑 link-chain.svg，让左右链环在 450 毫秒内向中靠拢并触发中心高光脉冲。单次播放并保持连接状态。',
  },
  'scissors-cut': {
    name: '剪刀裁剪',
    summary: '成对剪刀刃绕中心轴钉沿虚线往复开合剪裁。',
    prompt: '将 scissors-cut.svg 设为单程 1 秒的往复缓入缓出开合，轴心保持在螺钉处。验证 60 FPS 下为 120 帧循环。',
  },
  unlock: {
    name: '安全解锁',
    summary: '挂锁锁梁向上弹开并弹出绿色已解锁提示圆点。',
    prompt: '在 unlock.svg 中，让锁梁用 450 毫秒抬起 12 px，并在第 400 毫秒弹出祖母绿圆点。单次播放并保持解锁态。',
  },
  'eye-blink': {
    name: '眼睛眨动',
    summary: '可见性眼睛图标通过纵向缩放完成自然眨眼循环。',
    prompt: '编辑 eye-blink.svg，在 2 秒循环的大部分时间内保持睁眼，在中点干脆眨眼一次。保持纵向居中，验证 60 FPS 为 120 帧。',
  },
  'camera-shutter': {
    name: '相机快门',
    summary: '相机镜头光圈快速收缩回弹，并伴随顶部闪光火花。',
    prompt: '调整 camera-shutter.svg，让镜头环在 350 毫秒内完成快门收缩，顶部闪光在第 200 毫秒闪烁。单次播放并定格清晰相机。',
  },
  'printer-sheet': {
    name: '文档打印',
    summary: '极简打印机向下送出纸张，纸面文字线条柔和循环渐隐。',
    prompt: '将 printer-sheet.svg 改为每 1.6 秒缓入缓出送纸一次，机身保持不动。验证 60 FPS 下为 96 帧循环。',
  },
  'location-pin': {
    name: '地图定位',
    summary: '地图图钉轻盈上下悬浮，下方椭圆投影同步反向缩放。',
    prompt: '编辑 location-pin.svg，让图钉在 1.2 秒循环内上浮 8 px，地面阴影同步缩至 0.72 倍。验证 60 FPS 下为 72 帧。',
  },
  'code-brackets': {
    name: '代码括号',
    summary: '左右尖括号对称向外呼吸张合，中间斜杠轻微倾摆。',
    prompt: '更新 code-brackets.svg，让尖括号按单程 1 秒往复向外展开 6 px，斜杠改为紫罗兰色。验证 60 FPS 下为 120 帧循环。',
  },
  'terminal-cursor': {
    name: '终端光标',
    summary: '极简命令行窗口内光标柔和闪烁，提示符清晰醒目。',
    prompt: '将 terminal-cursor.svg 的光标设为 1 秒缓入缓出闪烁循环，提示符改为绿色。验证 60 FPS 下为 60 帧循环。',
  },
  'globe-meridian': {
    name: '全球网络',
    summary: '经纬线地球仪搭配环绕卫星点与轻柔脉冲节点。',
    prompt: '让 globe-meridian.svg 的卫星每 2 秒线性环绕地球中心一周，经纬线保持清晰。验证 60 FPS 下为 120 帧循环。',
  },
};
