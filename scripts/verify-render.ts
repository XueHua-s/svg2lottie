import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import type { Browser } from 'playwright-core';
import type { LottiePlayer, AnimationItem } from 'lottie-web';

// Only trusted repository fixtures go into this standalone rendering document.
// Freeze both clocks at the same frame, independent of player startup latency.
declare global {
  interface Window { lottie: LottiePlayer; player: AnimationItem }
}

export async function compareFrames(browser: Browser, name: string, svg: string, json: string, frames: number[]) {
  // Resize the screenshot via pixel density. Overriding an SVG's viewport
  // changes user units for documents without a viewBox.
  const { w, h, fr }: { w: number; h: number; fr: number } = JSON.parse(json);
  const page = await browser.newPage({ viewport: { width: 2 * w, height: h }, deviceScaleFactor: 2 });
  try {
    await page.setContent('<style>body{display:flex;margin:0}body>div{width:50vw;height:100vh}svg{display:block}</style>' +
      '<div id="source">' + svg + '</div><div id="result"></div>');
    await page.addScriptTag({ path: createRequire(import.meta.url).resolve('lottie-web/build/player/lottie_light.js') });
    await page.evaluate(data => {
      window.player = window.lottie.loadAnimation({
        container: document.querySelector('#result') as HTMLElement,
        renderer: 'svg', autoplay: false, loop: false, animationData: JSON.parse(data),
      });
    }, json);
    await page.waitForFunction(() => window.player.isLoaded, undefined, {timeout: 5_000});
    const differences: number[] = [];
    for (const frame of frames) {
      await page.evaluate(({ time, fps }) => {
        for (const animation of document.getAnimations()) {
          animation.pause();
          animation.currentTime = time * 1000 / fps;
        }
        window.player.goToAndStop(time, true);
      }, {time: frame, fps: fr});
      const image = await page.screenshot();
      // Normalize RGB error to the ink in the source, so even small shapes
      // cannot disappear behind the white background. Allow antialiasing.
      const difference = await page.evaluate(async encoded => {
        const bitmap = await createImageBitmap(await (await fetch('data:image/png;base64,' + encoded)).blob());
        const width = bitmap.width / 2;
        const height = bitmap.height;
        const ctx = new OffscreenCanvas(bitmap.width, height).getContext('2d');
        if (!ctx) throw new Error('2D context unavailable');
        ctx.drawImage(bitmap, 0, 0);
        const left = ctx.getImageData(0, 0, width, height).data;
        const right = ctx.getImageData(width, 0, width, height).data;
        let ink = 0;
        let delta = 0;
        left.forEach((channel, i) => {
          ink += 255 - channel;
          delta += Math.abs(channel - (right[i] ?? 0));
        });
        if (!ink) throw new Error('Source frame is empty');
        return delta / ink;
      }, image.toString('base64'));
      differences.push(difference);
    }
    console.log(name, 'relative pixel differences', differences.map(n => n.toFixed(4)));
    for (const [index, ratio] of differences.entries()) {
      assert.ok(ratio < 0.08, name + ' frame ' + frames[index] + ' differs by ' + ratio);
    }
  } finally {
    await page.close();
  }
}
