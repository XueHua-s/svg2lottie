import type { CategoryCopy } from '../../specs';

export const interactions_en: CategoryCopy<'interactions'> = {
  payment: {
    name: 'Payment success',
    summary: 'Card lift, popping confirmation badge and drawn checkmark.',
    prompt: 'In payment.svg, change the card to indigo and keep the badge green. Draw the check over 400 ms starting at 500 ms. Play once and hold the complete check.',
  },
  like: {
    name: 'Like button',
    summary: 'Bouncing heart with radiating spark burst that holds active state.',
    prompt: 'Adapt like.svg for a quieter tap response. Reduce the peak scale to 1.06 and shorten both tracks to 500 ms. Keep the heart visible after the sparks fade.',
  },
  typing: {
    name: 'Typing indicator',
    summary: 'Three staggered chat dots rising and fading in a seamless loop.',
    prompt: 'Edit typing.svg for a dark chat bubble. Use three mint dots and reverse their delay order so the wave travels right to left. Preserve the 1.2 second cycle.',
  },
  sparkles: {
    name: 'AI sparkles',
    summary: 'Three four-point stars twinkling with staggered negative delays.',
    prompt: 'Recolor sparkles.svg to warm gold and violet and run the twinkle cycle over 1.5 seconds. Keep the negative delays staggered and verify a 90-frame loop at 60 fps.',
  },
  bookmark: {
    name: 'Bookmark saved',
    summary: 'Ribbon snapping into active state with an elastic bounce and star pop.',
    prompt: 'Edit bookmark.svg to use an amber ribbon, bounce to 1.12x scale over 450 ms, and pop the top star cleanly. Play once and hold the saved bookmark.',
  },
  toggle: {
    name: 'Toggle switch',
    summary: 'Pill switch knob gliding left to right followed by a drawn checkmark.',
    prompt: 'In toggle.svg, slide the knob across over 350 ms with a smooth cubic-bezier curve, then draw the checkmark over 250 ms. Play once and hold the active switch.',
  },
  trophy: {
    name: 'Trophy unlocked',
    summary: 'Achievement cup popping in with celebratory sparkles and base stroke draw.',
    prompt: 'Adjust trophy.svg so the cup scales in over 500 ms, the sparkles peak at 550 ms, and the pedestal line draws cleanly. Play once and hold the unlocked trophy.',
  },
  'thumbs-up': {
    name: 'Thumbs up',
    summary: 'Approval badge tilting back before popping forward with three accent dots.',
    prompt: 'Edit thumbs-up.svg to tilt -10 degrees then pop to 1.1x scale over 550 ms while the three dots appear. Play once with forwards fill and hold the settled badge.',
  },
  'star-rating': {
    name: 'Star favorite',
    summary: 'Golden five-point star springing into view with five radiating sparks.',
    prompt: 'Change star-rating.svg so the star springs from 0.5x to 1.12x to 1.0x over 500 ms while the sparks fade out cleanly. Play once and keep the star visible.',
  },
  'copy-success': {
    name: 'Copied to clipboard',
    summary: 'Front sheet shifting slightly up-right as a green checkmark draws in.',
    prompt: 'In copy-success.svg, shift the front page 4 px up-right over 350 ms and draw the green checkmark over 300 ms starting at 300 ms. Play once and hold.',
  },
  'share-nodes': {
    name: 'Share nodes',
    summary: 'Two connector lines drawing outward from a hub to popping target nodes.',
    prompt: 'Edit share-nodes.svg to draw both branches over 400 ms and pop the two outer nodes at 350 ms. Play once with forwards fill and hold the connected graph.',
  },
  'filter-sliders': {
    name: 'Filter sliders',
    summary: 'Three horizontal control tracks whose knobs glide into tuned positions.',
    prompt: 'Update filter-sliders.svg so all three knobs finish gliding in 600 ms with staggered 80 ms delays. Play once and hold the tuned filter state.',
  },
  'menu-close': {
    name: 'Menu to close',
    summary: 'Hamburger bars collapsing and rotating 45 degrees into a crisp close cross.',
    prompt: 'Adjust menu-close.svg so the top and bottom bars cross in 400 ms while the center bar fades out over 200 ms. Play once and hold the close icon.',
  },
  'plus-expand': {
    name: 'Expand action',
    summary: 'Floating plus button rotating 90 degrees with an expanding outer accent ring.',
    prompt: 'In plus-expand.svg, rotate the plus mark 90 degrees over 450 ms and expand the accent ring softly around center. Play once and hold the crisp button.',
  },
  'cart-add': {
    name: 'Added to cart',
    summary: 'Shopping cart rolling forward as a parcel drops in and the count badge pops.',
    prompt: 'Edit cart-add.svg so the parcel lands at 400 ms and the top-right badge pops to 1.15x then settles at 1.0x. Play once and hold the filled cart.',
  },
  'gift-unbox': {
    name: 'Gift unbox',
    summary: 'Gift lid lifting and tilting open while three celebration dots float upward.',
    prompt: 'Modify gift-unbox.svg to lift the lid 10 px with an 8-degree tilt over 550 ms while the three dots rise cleanly. Play once and hold the open gift.',
  },
  'confetti-pop': {
    name: 'Confetti burst',
    summary: 'Center celebration medallion scaling in as eight confetti pieces burst outward.',
    prompt: 'Adapt confetti-pop.svg to settle the center badge over 450 ms and spread the eight confetti pieces 20 percent wider. Play once and hold the festive state.',
  },
  'clap-applause': {
    name: 'Applause reaction',
    summary: 'Reaction badge double-pulsing with three celebratory rays fanning above.',
    prompt: 'In clap-applause.svg, make the badge pulse twice within 650 ms and reveal the three top rays cleanly. Play once with forwards fill and hold the active badge.',
  },
  'crown-vip': {
    name: 'VIP crown',
    summary: 'Golden crown dropping onto its base bar as three tip jewels pop in order.',
    prompt: 'Edit crown-vip.svg so the crown settles over 450 ms and the three jewels pop 100 ms apart. Play once and hold the complete golden crown.',
  },
  'slider-adjust': {
    name: 'Range slider',
    summary: 'Active slider thumb and value bubble gliding back and forth along a rail.',
    prompt: 'Set slider-adjust.svg to glide across the track on a 1.2 second alternate ease-in-out cycle. Keep the thumb and bubble aligned and verify 144 frames at 60 fps.',
  },
  'checkbox-tick': {
    name: 'Checkbox checked',
    summary: 'Rounded checkbox popping with subtle bounce followed by a drawn tick.',
    prompt: 'Change checkbox-tick.svg to use an emerald box, bounce over 300 ms, and draw the white checkmark over 280 ms. Play once and hold the checked state.',
  },
  'radio-select': {
    name: 'Radio selected',
    summary: 'Outer radio ring pulsing subtly as the inner dot springs into place.',
    prompt: 'Edit radio-select.svg so the inner dot scales from 0.2x to 1.0x over 350 ms with a gentle ring pulse. Play once and hold the selected radio button.',
  },
  'dropdown-open': {
    name: 'Dropdown open',
    summary: 'Select chevron rotating 180 degrees while a three-row menu panel slides open.',
    prompt: 'In dropdown-open.svg, rotate the chevron over 300 ms and stagger the three menu rows by 80 ms each. Play once with forwards fill and hold the open menu.',
  },
  'swipe-gesture': {
    name: 'Swipe hint',
    summary: 'Touch indicator gliding smoothly across a track with a fading motion trail.',
    prompt: 'Update swipe-gesture.svg to sweep left to right on a 1.5 second ease-in-out loop. Keep the touch dot centered vertically and verify 90 frames at 60 fps.',
  },
  'mic-record': {
    name: 'Voice recording',
    summary: 'Microphone icon surrounded by two concentric pulse rings indicating live capture.',
    prompt: 'Change mic-record.svg to pulse its recording rings in coral red on a 1 second alternate loop. Keep the microphone centered and verify 120 frames at 60 fps.',
  },
};
