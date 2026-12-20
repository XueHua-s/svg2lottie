import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { writeFile } from 'node:fs/promises';

export default defineConfig({
  site: 'https://svg2lottie.pages.dev',
  output: 'static',
  trailingSlash: 'always',
  integrations: [react(), {
    name: 'indexnow-verification',
    hooks: {
      // Keep the proof file out of source control, route listings and the client bundle.
      'astro:build:done': async ({ dir }) => {
        const key = process.env.INDEXNOW_KEY;
        if (key === undefined) return;
        if (!/^[a-f0-9]{32}$/.test(key)) throw new Error('Expected a 32-digit hexadecimal IndexNow key');
        await writeFile(new URL(key + '.txt', dir), key, { flag: 'wx' });
      },
    },
  }],
  devToolbar: { enabled: false },
});
