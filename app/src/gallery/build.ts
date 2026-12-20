import init, { compile } from 'svg2lottie';
import { hasGeometry, type Composition } from '../../../shared/geometry';
import { sources } from './sources';
import { examples } from './catalog';

// Only the trusted repository fixtures are compiled during static generation.
async function buildGallery() {
  await init();
  const ids = new Set<string>();
  return examples.map(({ id, ...details }) => {
    if (ids.has(id) || !/^[a-z][a-z0-9-]*$/.test(id)) throw new Error('Invalid example ID ' + id);
    ids.add(id);
    const source = sources[id];
    const json = compile(source, 60);
    const animation: Composition & { w: number; h: number; ip: number; op: number; fr: number } = JSON.parse(json);
    if (!hasGeometry(animation) || animation.fr !== 60 || !(animation.op > animation.ip)) {
      throw new Error('Invalid example output for ' + id);
    }
    const frames = animation.op - animation.ip;
    const info = {
      id, ...details, width: animation.w, height: animation.h,
      fps: animation.fr, frames,
      durationSeconds: Number((frames / animation.fr).toFixed(3)),
      svg: '/examples/' + id + '.svg', json: '/examples/' + id + '.json',
      editZh: '/zh/#' + id, galleryUrl: '/examples/#' + id,
    };
    return { info, source, json };
  });
}

export const gallery = buildGallery();
