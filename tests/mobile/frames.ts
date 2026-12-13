/** Frame indices, including the last visible frame before each exclusive out point. */
export const samples = {
  pulse: [0, 39, 77],
  payment: [0, 27, 48],
  equalizer: [0, 18, 71],
} as const;

export type Sample = keyof typeof samples;
export const ids = Object.keys(samples) as Sample[];
