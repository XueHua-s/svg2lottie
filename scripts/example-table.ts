import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

interface Asset {
  id: string;
  category: string;
  name: { en: string; zh: string };
  frames: number;
  json: string;
  loop: boolean;
  edit: string;
}

const path = 'examples/README.md';
const start = '<!-- gallery:start -->';
const end = '<!-- gallery:end -->';

/** Update just the generated rows. Keep playback instructions and attribution authored. */
async function table() {
  const original = await readFile(path, 'utf8');
  assert.equal(original.split(start).length, 2);
  assert.equal(original.split(end).length, 2);
  assert.ok(original.indexOf(start) < original.indexOf(end));
  const { examples }: { examples: Asset[] } = JSON.parse(await readFile('app/dist/examples/catalog.json', 'utf8'));
  assert.ok(examples.length);
  const rows = examples.map(({ id, category, name, frames, json, loop, edit }) => {
    const zhTarget = new URL(edit);
    zhTarget.pathname = '/zh/';
    return `| [${name.en}](../fixtures/${id}.svg) | ${category} | [Edit](${edit}) · [${name.zh}](${zhTarget}) | [${frames} frames](${json}) | ${loop ? 'Loop' : 'Once'} |`;
  });
  const current = [
    original.slice(0, original.indexOf(start) + start.length), '',
    '| Editable source | Category | Preview and edit | Lottie JSON at 60 fps | Player mode |',
    '| --- | --- | --- | --- | --- |', ...rows, '', original.slice(original.indexOf(end)),
  ].join('\n');
  return { original, current };
}

export async function verifyExampleTable() {
  const { original, current } = await table();
  assert.equal(original, current, 'Gallery changed. Run npm run docs:examples after building the app.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await writeFile(path, (await table()).current);
}
