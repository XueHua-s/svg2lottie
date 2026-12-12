/// <reference types="node" />
import { readFile, writeFile } from 'node:fs/promises';
import init, { compile } from 'svg2lottie';

const svg = await readFile('assets/pulse.svg', 'utf8');
await init();
const json = compile(svg, 60);
const { layers, fr, op } = JSON.parse(json);
if (!Array.isArray(layers) || !layers.some(layer =>
  layer.ty === 4 && layer.ks?.o?.a === 1 && layer.ks?.s?.a === 1
)) {
  throw new Error('Expected a shape with animated opacity and scale');
}
await writeFile('assets/pulse.json', json);
console.log('Wrote assets/pulse.json', op, 'frames at', fr, 'fps');
