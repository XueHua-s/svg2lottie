import build from '../../../examples/react-native/build-pulse.mts?raw';
import component from '../../../examples/react-native/Pulse.tsx?raw';
import guide from '../../../examples/react-native/README.md?raw';
import pulse from '../../../fixtures/pulse.svg?raw';
import api from '../../../packages/svg2lottie/README.md?raw';
import { repo } from '../site';

export function GET() {
  const base = repo + '/blob/main/examples/react-native/';
  const text = [
    api.trim(),
    guide.trim().replace(/\]\(([^)]+)\)/g, (_, href: string) => '](' + new URL(href, base) + ')'),
    '## assets/pulse.svg',
    '```xml\n' + pulse.trim() + '\n```',
    '## build-pulse.mts',
    '```ts\n' + build.trim() + '\n```',
    '## Pulse.tsx',
    '```tsx\n' + component.trim() + '\n```',
  ].join('\n\n');
  return new Response(text + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
