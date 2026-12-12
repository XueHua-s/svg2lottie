import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const resolve = createRequire(import.meta.url).resolve;

function notice(pkg: string, file = 'LICENSE') {
  const paths = resolve.paths(pkg) ?? [];
  const path = paths.map(root => join(root, pkg, file)).find(candidate => existsSync(candidate));
  if (!path) throw new Error('Missing license for ' + pkg);
  return pkg + '\n' + readFileSync(path, 'utf8');
}

export function GET() {
  const text = [
    ...['svg2lottie', 'astro', '@astrojs/react', 'react', 'react-dom', 'scheduler',
      'lucide-react', '@fontsource-variable/plus-jakarta-sans'].map(pkg => notice(pkg)),
    notice('lottie-web', 'LICENSE.md'),
    notice('svg2lottie', 'THIRD_PARTY_NOTICES.txt'),
  ].join('\n\n');
  return new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
