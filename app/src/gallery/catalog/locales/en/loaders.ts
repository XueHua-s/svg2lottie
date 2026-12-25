import type { CategoryCopy } from '../../specs';

export const loaders_en: CategoryCopy<'loaders'> = {
  spinner: {
    name: 'Loading spinner',
    summary: 'Continuous rotating ring with traveling rounded stroke arc.',
    prompt: 'Make spinner.svg use a 1 second cycle for both rotation and stroke travel. Keep the rounded ends and check that the loop has no jump at frame 60.',
  },
  orbit: {
    name: 'Orbital loader',
    summary: 'Concentric orbital rings with a satellite dot gliding in continuous rotation.',
    prompt: 'Update orbit.svg to run on a 1.5 second linear loop and change the satellite dot to teal. Keep both orbital rings centered and verify a seamless 90-frame loop at 60 fps.',
  },
  hourglass: {
    name: 'Flipping hourglass',
    summary: 'Hourglass frame flipping 180 degrees as sand chambers drain and refill.',
    prompt: 'Slow hourglass.svg to a 2 second loop and tint the sand warm amber. Keep the 180-degree rotation centered and verify a clean 120-frame cycle at 60 fps.',
  },
  'dots-wave': {
    name: 'Dots wave',
    summary: 'Three horizontal dots bouncing in a staggered wave with negative delays.',
    prompt: 'Edit dots-wave.svg so the three dots bounce 20 percent higher on a 1.2 second cycle. Keep the negative animation delays evenly spaced and verify a 72-frame loop at 60 fps.',
  },
  'ring-chase': {
    name: 'Ring chase',
    summary: 'Dual concentric arc strokes spinning at 1x and 2x harmonic speeds.',
    prompt: 'Change ring-chase.svg so the outer arc completes one turn every 1.6 seconds and the inner arc completes two turns. Verify a 96-frame loop at 60 fps with no seam.',
  },
  pendulum: {
    name: 'Pendulum cradle',
    summary: 'Three-ball pendulum swinging smoothly left and right around its top pivot.',
    prompt: 'Narrow the swing angle in pendulum.svg by one third while keeping the top pivot fixed. Use a 1.2 second alternate ease-in-out cycle and verify 144 frames at 60 fps.',
  },
  ripple: {
    name: 'Concentric ripple',
    summary: 'Two expanding rings radiating outward from a center dot with staggered fade.',
    prompt: 'Adjust ripple.svg to expand on a 1.5 second cycle with a -0.75 second offset on the second ring. Keep the center dot crisp and verify a 90-frame loop at 60 fps.',
  },
  'grid-pulse': {
    name: 'Grid pulse',
    summary: '3x3 rounded square grid pulsing scale and opacity in a diagonal wave.',
    prompt: 'Retint grid-pulse.svg to violet and run the diagonal wave on a 1.2 second loop. Preserve each tile center and verify a 72-frame loop at 60 fps.',
  },
  'infinity-loop': {
    name: 'Pill track loop',
    summary: 'Rounded stadium track with a smooth continuous stroke segment traveling around.',
    prompt: 'Edit infinity-loop.svg so the glowing pill segment completes one lap every 1.5 seconds with linear easing. Keep rounded caps and verify a 90-frame loop at 60 fps.',
  },
  'clock-sweep': {
    name: 'Clock sweep',
    summary: 'Minimal clock dial with a continuously sweeping minute hand and hour accent.',
    prompt: 'Make clock-sweep.svg complete one full minute-hand revolution in 1.5 seconds while keeping the dial center fixed. Verify a 90-frame loop at 60 fps.',
  },
  'bars-scale': {
    name: 'Symmetric bars',
    summary: 'Five vertical rounded bars scaling symmetrically outward from the center.',
    prompt: 'Change bars-scale.svg to a 1 second loop with emerald bars. Keep the staggered delays mirrored around the middle bar and verify a 60-frame loop at 60 fps.',
  },
  'cube-shift': {
    name: 'Cube shift',
    summary: 'Four 2x2 rounded tiles scaling and shifting rhythmically in sequence.',
    prompt: 'Edit cube-shift.svg to tighten the tile travel distance and run on a 1.6 second loop. Keep all four rounded corners uniform and verify a 96-frame cycle at 60 fps.',
  },
  'compass-spin': {
    name: 'Compass needle',
    summary: 'Compass ring with a diamond needle oscillating smoothly around center.',
    prompt: 'Adjust compass-spin.svg to rock smoothly between -35 and +35 degrees around the dial center on a 1 second alternate cycle. Verify a 120-frame loop at 60 fps.',
  },
  'dna-helix': {
    name: 'DNA helix',
    summary: 'Four paired opposing dots crossing vertically with depth scale and opacity.',
    prompt: 'Update dna-helix.svg to use cyan and indigo strands on a 1.6 second loop. Preserve the staggered phase offsets and verify a 96-frame loop at 60 fps.',
  },
  metronome: {
    name: 'Metronome tick',
    summary: 'Metronome body with a weighted arm ticking evenly from side to side.',
    prompt: 'Set metronome.svg to tick at 120 BPM using a 500 ms alternate ease-in-out sweep around the lower pivot. Verify a 60-frame full left-right-left loop at 60 fps.',
  },
  windmill: {
    name: 'Pinwheel loader',
    summary: 'Four-blade geometric pinwheel spinning smoothly around its center hub.',
    prompt: 'Edit windmill.svg to spin counterclockwise on a 1.2 second linear loop. Keep the hub dot stationary and verify a 72-frame loop at 60 fps.',
  },
  'typing-dots-circle': {
    name: 'Circular dot ring',
    summary: 'Eight dots arranged on a circle chasing opacity and scale around the ring.',
    prompt: 'Change typing-dots-circle.svg to use slate blue dots on a 1.2 second loop with evenly spaced negative delays. Verify a seamless 72-frame cycle at 60 fps.',
  },
  'flip-card': {
    name: 'Flipping card',
    summary: 'Rounded card flipping horizontally around its center axis with a pulsing badge.',
    prompt: 'Adjust flip-card.svg to flip cleanly in 1.5 seconds using scaleX around the card center. Keep the stroke visible at the midpoint and verify 90 frames at 60 fps.',
  },
  'progress-fill': {
    name: 'Progress bar fill',
    summary: 'Horizontal rounded track filling left to right and popping a completion dot.',
    prompt: 'Edit progress-fill.svg so the bar fills over 900 ms and the completion dot pops at 850 ms. Play once with forwards fill and hold the completed bar.',
  },
  'skeleton-shimmer': {
    name: 'Skeleton shimmer',
    summary: 'UI card placeholder with avatar circle and text lines pulsing staggered opacity.',
    prompt: 'Adapt skeleton-shimmer.svg for a dark surface using muted slate bars on a 1.5 second loop. Keep the staggered shimmer wave and verify 90 frames at 60 fps.',
  },
  eclipse: {
    name: 'Solar eclipse',
    summary: 'Crescent arc orbiting smoothly around a gently pulsing solar core.',
    prompt: 'Change eclipse.svg to a golden core with an indigo crescent orbiting on a 2 second loop. Keep both shapes centered and verify a 120-frame loop at 60 fps.',
  },
  'gears-turn': {
    name: 'Meshed gears',
    summary: 'Two interlocking cogwheels counter-rotating smoothly in sync.',
    prompt: 'Update gears-turn.svg so both gears complete one full counter-rotation every 2 seconds with linear easing. Keep each pivot centered and verify 120 frames at 60 fps.',
  },
  'step-loader': {
    name: 'Step progress',
    summary: 'Three stepper nodes and connecting tracks lighting up sequentially left to right.',
    prompt: 'In step-loader.svg, light each of the three steps 300 ms apart and draw each connector over 250 ms. Play once and hold all three nodes active at the end.',
  },
  'gauge-sweep': {
    name: 'Gauge sweep',
    summary: 'Semicircular meter arc with a needle sweeping up and settling at target.',
    prompt: 'Edit gauge-sweep.svg so the needle sweeps from -75 degrees to +60 degrees over 800 ms with a smooth ease-out curve. Play once and hold the final reading.',
  },
  'bullseye-load': {
    name: 'Target bullseye',
    summary: 'Three concentric rings drawing in sequence before the center dot pops.',
    prompt: 'Adjust bullseye-load.svg to reveal the outer, middle, and inner rings 150 ms apart, then pop the center dot. Play once and hold all rings visible.',
  },
};
