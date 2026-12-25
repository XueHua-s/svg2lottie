import type { CategoryCopy } from '../../specs';

export const status_en: CategoryCopy<'status'> = {
  equalizer: {
    name: 'Audio waveform',
    summary: 'Eleven vertical bars pulsing with staggered negative delays.',
    prompt: 'Edit equalizer.svg so the eleven bars pulse twice as slowly. Double the duration and each negative delay. Keep the vertical centers fixed and verify a 144-frame loop at 60 fps.',
  },
  reconnect: {
    name: 'Connection restored',
    summary: 'Three staggered signal arcs followed by a checkmark confirmation badge.',
    prompt: 'In reconnect.svg, delay the confirmation badge from 700 ms to 900 ms. Keep the three signal arcs staggered and check that the checkmark holds on the last of 73 frames at 60 fps.',
  },
  pulse: {
    name: 'Status pulse',
    summary: 'Centered status dot alternating scale and opacity for live indicators.',
    prompt: 'Slow pulse.svg to 900 ms per direction. Preserve the center and opacity range. Compile at 60 fps and check for a 108-frame loop.',
  },
  radar: {
    name: 'Radar sweep',
    summary: 'Rotating radar scanner sweep accompanied by staggered pulsing blips.',
    prompt: 'Edit radar.svg to complete one clockwise sweep every 2 seconds with emerald target blips. Keep the sweep centered and verify a 120-frame loop at 60 fps.',
  },
  charging: {
    name: 'Battery charging',
    summary: 'Battery frame with sequentially filling bars and a pulsing lightning bolt.',
    prompt: 'Update charging.svg so the power bars step through a 1.5 second loop while the bolt pulses smoothly. Keep the battery outline static and verify 90 frames at 60 fps.',
  },
  alert: {
    name: 'Warning alert',
    summary: 'Warning triangle settling from a damped shake with a drawn exclamation mark.',
    prompt: 'Reduce the shake amplitude in alert.svg by one third and draw the exclamation stroke over 300 ms. Play once and hold the upright warning icon.',
  },
  'heart-beat': {
    name: 'Heartbeat monitor',
    summary: 'Health heart icon beating with a crisp double-pulse rhythm per cycle.',
    prompt: 'Adjust heart-beat.svg to run on a 1.2 second double-beat cycle with a rose red fill. Keep the scale centered and verify a 72-frame loop at 60 fps.',
  },
  'shield-check': {
    name: 'Security verified',
    summary: 'Shield outline drawing around its perimeter followed by a centered checkmark.',
    prompt: 'In shield-check.svg, draw the shield outline over 550 ms and reveal the checkmark over 300 ms starting at 500 ms. Play once and hold both strokes.',
  },
  'cloud-done': {
    name: 'Cloud synced',
    summary: 'Cloud outline settling gently while a green badge pops and draws its tick.',
    prompt: 'Edit cloud-done.svg so the cloud settles in 350 ms, the badge pops at 350 ms, and the tick draws over 300 ms. Play once and hold the synced state.',
  },
  'wifi-scan': {
    name: 'Wi-Fi scanning',
    summary: 'Three concentric signal arcs illuminating upward in a repeating scan wave.',
    prompt: 'Make wifi-scan.svg light the three signal arcs sequentially on a 1.2 second loop with staggered negative delays. Verify a seamless 72-frame loop at 60 fps.',
  },
  'server-ping': {
    name: 'Server heartbeat',
    summary: 'Stacked server rack units with staggered blinking LEDs and activity bars.',
    prompt: 'Edit server-ping.svg to run the status LEDs on a 1.2 second loop and tint the active indicators cyan. Keep both rack frames fixed and verify 72 frames at 60 fps.',
  },
  'cpu-active': {
    name: 'CPU processing',
    summary: 'Microchip core pulsing steadily while surrounding pin ticks shimmer in pairs.',
    prompt: 'Update cpu-active.svg so the inner die and alternating pin groups pulse on a 1 second alternate cycle. Verify a clean 120-frame loop at 60 fps.',
  },
  'database-sync': {
    name: 'Database sync',
    summary: 'Three stacked cylinder tiers with status dots pulsing sequentially top to bottom.',
    prompt: 'Adjust database-sync.svg to cascade the three status dots on a 1.5 second loop with evenly spaced negative delays. Verify a 90-frame loop at 60 fps.',
  },
  'git-merge': {
    name: 'Git merge',
    summary: 'Feature branch curve drawing into the main trunk as the merge node pops green.',
    prompt: 'In git-merge.svg, draw the feature curve over 500 ms and pop the green merge commit node at 480 ms. Play once with forwards fill and hold the merged graph.',
  },
  'build-pass': {
    name: 'CI build passed',
    summary: 'Pipeline stages filling left to right and ending in a green pass badge.',
    prompt: 'Edit build-pass.svg so the pipeline fills over 650 ms before popping the green check badge. Play once and hold the passing status on the final frame.',
  },
  'error-cross': {
    name: 'Error alert',
    summary: 'Red alert circle performing a damped horizontal shake as two cross strokes draw.',
    prompt: 'Modify error-cross.svg to halve the horizontal shake offset and draw the two cross strokes 120 ms apart. Play once and hold the complete error icon.',
  },
  'info-badge': {
    name: 'Info notice',
    summary: 'Blue circular badge scaling in while the letter stem draws and top dot pops.',
    prompt: 'In info-badge.svg, scale the blue circle over 350 ms, draw the stem over 250 ms, and pop the top dot cleanly. Play once and hold the info icon.',
  },
  'sun-rays': {
    name: 'Sunny weather',
    summary: 'Warm sun core with eight surrounding ray bars rotating smoothly 360 degrees.',
    prompt: 'Slow sun-rays.svg to a 2.4 second linear rotation around the sun center. Keep the core steady and verify a seamless 144-frame loop at 60 fps.',
  },
  'moon-stars': {
    name: 'Night mode',
    summary: 'Crescent moon gently rocking alongside two staggered twinkling stars.',
    prompt: 'Edit moon-stars.svg so the moon rocks plus or minus 5 degrees on a 1.2 second alternate loop while both stars twinkle out of phase. Verify 144 frames at 60 fps.',
  },
  'rain-cloud': {
    name: 'Rain shower',
    summary: 'Soft cloud above three slanted raindrops falling and fading in a staggered loop.',
    prompt: 'Change rain-cloud.svg so the three raindrops fall over a 1.2 second loop with staggered negative delays. Keep the cloud static and verify 72 frames at 60 fps.',
  },
  'flame-hot': {
    name: 'Trending flame',
    summary: 'Layered outer and inner flames pulsing naturally around their lower pivot.',
    prompt: 'Adjust flame-hot.svg to flicker smoothly on a 600 ms alternate ease-in-out cycle anchored at the base. Verify a 72-frame loop at 60 fps.',
  },
  'bluetooth-pair': {
    name: 'Bluetooth paired',
    summary: 'Center Bluetooth badge settling as left and right pairing arcs light up.',
    prompt: 'In bluetooth-pair.svg, light the inner and outer pairing arcs 180 ms apart after the badge settles. Play once with forwards fill and hold all arcs lit.',
  },
  'gps-lock': {
    name: 'GPS locked',
    summary: 'Outer reticle ring rotating 90 degrees and contracting cleanly onto the center dot.',
    prompt: 'Edit gps-lock.svg to rotate and contract the reticle over 550 ms with ease-out timing around center. Play once and hold the locked target.',
  },
  'volume-wave': {
    name: 'Sound active',
    summary: 'Speaker icon emitting three curved audio wave arcs in a staggered loop.',
    prompt: 'Update volume-wave.svg so the three sound arcs pulse outward on a 1.2 second loop with evenly staggered negative delays. Verify a 72-frame loop at 60 fps.',
  },
  'live-beacon': {
    name: 'Live broadcast',
    summary: 'Broadcast mast emitting alternating left and right radio wave arcs.',
    prompt: 'Adjust live-beacon.svg to pulse its dual radio waves on a 1 second alternate loop in crimson red. Keep the central mast crisp and verify 120 frames at 60 fps.',
  },
};
