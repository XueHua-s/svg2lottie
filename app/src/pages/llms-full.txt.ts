import build from '../../../examples/react-native/build-pulse.mts?raw';
import component from '../../../examples/react-native/Pulse.tsx?raw';
import guide from '../../../examples/react-native/README.md?raw';
import pulse from '../../../fixtures/pulse.svg?raw';
import api from '../../../packages/svg2lottie/README.md?raw';
import { landingContent } from '../landing-content';
import { repo } from '../site';
import { examples } from '../gallery/catalog';

export function GET() {
  const base = repo + '/blob/main/examples/react-native/';
  const landing = landingContent.en;
  const comparisonRows = landing.rows.map(
    row => `| ${row.topic} | ${row.svg2lottie} | ${row.rawJson} | ${row.afterEffects} |`,
  );
  const text = [
    api.trim(),
    '## CLI status (upcoming post-0.2.0)',
    [
      'Published npm `0.2.0` provides the Node.js 22+ and Vite ESM API (`compile`, `compileWithDiagnostics`).',
      'A zero-dependency CLI is implemented on `main` for the next npm release:',
      '',
      '```sh',
      'svg2lottie <input.svg|-> [-o|--output <output.json>] [--fps <number>] [--diagnostics] [--strict] [-h|--help] [-v|--version]',
      '```',
      '',
      'Diagnostics print to `stderr` so `stdout` stays pure Lottie JSON. Exit codes: `0` success, `1` compile/IO/strict-warning failure, `2` CLI usage error.',
    ].join('\n'),
    '## ' + landing.comparisonHeading,
    landing.comparisonLead,
    [
      `| ${landing.columns.join(' | ')} |`,
      '| --- | --- | --- | --- |',
      ...comparisonRows,
    ].join('\n'),
    '## ' + landing.workflowHeading,
    landing.workflowLead,
    landing.steps.map(step => `- **${step.title}**: ${step.body}`).join('\n'),
    '## ' + landing.faqHeading,
    ...landing.faq.map(item => `### ${item.q}\n\n${item.a}`),
    '## Editable SVG and Lottie examples',
    'Use the [JSON catalog](https://svg2lottie.pages.dev/examples/catalog.json) for files, dimensions, frame counts and bilingual prompts.',
    ...examples.map(item => '### [' + item.name.en + '](https://svg2lottie.pages.dev/examples/#' +
      item.id + ')\n\n' + (item.loop ? 'Loop playback. ' : 'Play once. ') + item.prompt.en),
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
