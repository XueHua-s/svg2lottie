import type { CategoryCopy } from '../../specs';

export const icons_en: CategoryCopy<'icons'> = {
  rocket: {
    name: 'Rocket launch',
    summary: 'Floating rocket with four pulsing flame cycles per loop.',
    prompt: 'Edit rocket.svg for an onboarding screen. Double the vertical hover distance, keep the stars fixed in place and preserve four flame pulses per 2.4 second loop.',
  },
  bell: {
    name: 'Notification bell',
    summary: 'Damped swinging notification bell with an incoming alert badge.',
    prompt: 'Reduce the swing angles in bell.svg by half while keeping the pivot fixed at (64, 23). Ring once, settle upright and keep the red notification badge visible.',
  },
  checkmark: {
    name: 'Draw a checkmark',
    summary: 'Sequential stroke reveal drawing the outer circle then the tick.',
    prompt: 'Change checkmark.svg to draw its ring over 500 ms, then reveal the tick over 300 ms. Match the delay to the ring duration and hold both strokes at the end.',
  },
  sync: {
    name: 'Sync arrows',
    summary: 'Dual circular refresh arrows rotating continuously in a seamless loop.',
    prompt: 'Make sync.svg spin in 1.2 seconds with linear easing and change the arcs to sky blue. Keep the rotation centered and verify a 72-frame loop at 60 fps.',
  },
  upload: {
    name: 'Cloud upload',
    summary: 'Cloud outline with an arrow rising repeatedly and fading cleanly.',
    prompt: 'Edit upload.svg so the upload arrow rises smoothly on a 1.2 second ease-in-out loop while the cloud stays anchored. Verify a 72-frame loop at 60 fps.',
  },
  download: {
    name: 'Download complete',
    summary: 'Arrow dropping into the tray followed by a stroke progress reveal.',
    prompt: 'In download.svg, drop the arrow over 450 ms, then draw the tray progress line over 350 ms. Play once with forwards fill and hold the completed state.',
  },
  lock: {
    name: 'Security lock',
    summary: 'Padlock shackle sliding down into place with a tactile settle bounce.',
    prompt: 'Edit lock.svg so the shackle closes over 400 ms followed by a subtle 1.05x body settle. Play once and hold the locked padlock on the final frame.',
  },
  send: {
    name: 'Message sent',
    summary: 'Paper plane gliding diagonally with a drawn trail and confirmation tick.',
    prompt: 'Adjust send.svg so the paper plane glides in 500 ms while the trail draws behind it, then pop the green confirmation tick. Play once and hold the final frame.',
  },
  'mail-open': {
    name: 'Mail opened',
    summary: 'Envelope opening as the inner letter rises with a fresh accent badge.',
    prompt: 'In mail-open.svg, raise the letter card 14 px over 500 ms and pop the accent badge at 450 ms. Play once and keep the opened envelope held.',
  },
  'search-zoom': {
    name: 'Search scan',
    summary: 'Magnifying glass gliding in a gentle scan while its inner ring pulses.',
    prompt: 'Update search-zoom.svg to scan on a 1.8 second loop with a soft indigo lens pulse. Keep the glass inside the viewBox and verify a 108-frame loop at 60 fps.',
  },
  'calendar-check': {
    name: 'Event scheduled',
    summary: 'Calendar card settling into view followed by a crisp drawn checkmark.',
    prompt: 'Change calendar-check.svg so the header bar uses coral red and the checkmark draws over 350 ms starting at 400 ms. Play once and hold the finished tick.',
  },
  'folder-open': {
    name: 'Folder open',
    summary: 'Document sheet rising out of the folder as the front flap settles.',
    prompt: 'Edit folder-open.svg to lift the inner sheet 10 px over 450 ms with ease-out timing. Play once with forwards fill and keep the open folder visible.',
  },
  'clipboard-check': {
    name: 'Task checked',
    summary: 'Clipboard card with list lines and a sequential checkmark stroke reveal.',
    prompt: 'In clipboard-check.svg, stagger the two list bars by 120 ms, then draw the checkmark over 350 ms. Play once and hold the completed checklist.',
  },
  'trash-bin': {
    name: 'Trash discard',
    summary: 'Trash lid tilting open and settling closed with a subtle bin bounce.',
    prompt: 'Adjust trash-bin.svg to tilt the lid 22 degrees around its hinge, close smoothly over 700 ms, and give the bin body a gentle settle. Play once and hold closed.',
  },
  'edit-pen': {
    name: 'Edit signature',
    summary: 'Angled pen gliding left to right while drawing a clean horizontal stroke.',
    prompt: 'Make edit-pen.svg glide across the line over 650 ms synchronized with the stroke-dashoffset reveal. Play once and hold both pen and drawn line at the end.',
  },
  'link-chain': {
    name: 'Link connected',
    summary: 'Two rounded chain capsules sliding together to interlock with a pulse.',
    prompt: 'Edit link-chain.svg so both chain links slide inward over 450 ms and trigger a quick center highlight pulse. Play once and hold the linked state.',
  },
  'scissors-cut': {
    name: 'Scissors snip',
    summary: 'Paired scissor blades pivoting open and closed along a dashed guide.',
    prompt: 'Set scissors-cut.svg to snip smoothly on a 1 second alternate ease-in-out cycle around the hinge screw. Verify a clean 120-frame loop at 60 fps.',
  },
  unlock: {
    name: 'Security unlock',
    summary: 'Padlock shackle lifting open with a green unlocked confirmation badge.',
    prompt: 'In unlock.svg, lift the shackle 12 px over 450 ms and pop the emerald status dot at 400 ms. Play once with forwards fill and hold the open lock.',
  },
  'eye-blink': {
    name: 'Visibility blink',
    summary: 'Eye icon blinking smoothly via vertical scale once per seamless cycle.',
    prompt: 'Edit eye-blink.svg so the eye stays open for most of a 2 second loop and blinks crisply at the midpoint. Keep the vertical center fixed and verify 120 frames at 60 fps.',
  },
  'camera-shutter': {
    name: 'Camera capture',
    summary: 'Camera lens contracting in a quick shutter snap with a top flash spark.',
    prompt: 'Adjust camera-shutter.svg to snap the lens ring over 350 ms and flash the top spark at 200 ms. Play once and hold the camera crisp on the final frame.',
  },
  'printer-sheet': {
    name: 'Print document',
    summary: 'Printer feeding a document sheet downward with fading text lines.',
    prompt: 'Change printer-sheet.svg to feed one sheet every 1.6 seconds with smooth ease-in-out motion. Keep the printer body stationary and verify a 96-frame loop at 60 fps.',
  },
  'location-pin': {
    name: 'Map pin hover',
    summary: 'Location pin floating vertically while its elliptical shadow scales inversely.',
    prompt: 'Edit location-pin.svg to hover 8 px upward on a 1.2 second loop while the ground shadow narrows to 0.72 scale. Verify a 72-frame loop at 60 fps.',
  },
  'code-brackets': {
    name: 'Code brackets',
    summary: 'Angle brackets breathing symmetrically outward while the center slash tilts.',
    prompt: 'Update code-brackets.svg so the angle brackets expand 6 px outward on a 1 second alternate cycle and tint the slash violet. Verify a 120-frame loop at 60 fps.',
  },
  'terminal-cursor': {
    name: 'Terminal cursor',
    summary: 'Minimal command prompt window with a smoothly pulsing cursor bar.',
    prompt: 'Set terminal-cursor.svg to blink on a 1 second ease-in-out loop with a green prompt chevron. Verify a smooth 60-frame cycle at 60 fps.',
  },
  'globe-meridian': {
    name: 'Global network',
    summary: 'Wireframe globe with orbiting satellite dot and softly pulsing nodes.',
    prompt: 'Make globe-meridian.svg orbit the satellite around the globe center every 2 seconds with linear rotation. Keep all meridians crisp and verify 120 frames at 60 fps.',
  },
};
