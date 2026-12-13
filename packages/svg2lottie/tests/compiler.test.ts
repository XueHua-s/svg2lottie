import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createCompiler } from '../src/compiler.js';

test('compile requires a completed init and concurrent callers share one load', async () => {
  let loads = 0;
  const compiler = createCompiler(async () => { loads++; }, (svg, fps) => JSON.stringify([svg, fps]),
    () => JSON.stringify({ json: '{}', warnings: [], omittedWarnings: 0 }));
  assert.throws(() => compiler.compile('', 60), /await init/);
  assert.throws(() => compiler.compileWithDiagnostics('', 60), /await init/);
  const first = compiler.init();
  assert.equal(compiler.init(), first);
  assert.throws(() => compiler.compile('', 60), /await init/);
  await Promise.all([first, compiler.init()]);
  await compiler.init();
  assert.equal(loads, 1);
  assert.deepEqual(compiler.compileWithDiagnostics('<svg/>', 30), { json: '{}', warnings: [], omittedWarnings: 0 });
  assert.deepEqual(JSON.parse(compiler.compile('<svg/>', 29.97)), ['<svg/>', 29.97]);
});

test('loading failures are shared, retryable and distinct from compiler errors', async () => {
  let attempts = 0;
  const compiler = createCompiler(async () => {
    if (++attempts === 1) throw new Error('load failed');
  }, () => { throw new Error('invalid SVG'); }, () => { throw new Error('invalid SVG'); });
  await Promise.all([assert.rejects(compiler.init(), /load failed/), assert.rejects(compiler.init(), /load failed/)]);
  assert.throws(() => compiler.compile('', 60), /await init/);
  await compiler.init();
  assert.throws(() => compiler.compile('', 60), /invalid SVG/);
  await compiler.init();
  assert.throws(() => compiler.compileWithDiagnostics('', 60), /invalid SVG/);
  assert.equal(attempts, 2);
});
