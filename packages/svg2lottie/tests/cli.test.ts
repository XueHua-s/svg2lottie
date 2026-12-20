import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DEFAULT_FPS,
  HELP_TEXT,
  formatWarnings,
  parseCliArgs,
  runCli,
  type CliEnv,
} from '../src/cli-core.js';
import type { Compilation } from '../src/report.js';

interface HarnessOptions {
  version?: string;
  readVersionError?: Error;
  files?: Record<string, string>;
  stdin?: string;
  stdinError?: Error;
  writeError?: Error;
  initError?: Error;
  compile?: (svg: string, fps: number) => string;
  compileWithDiagnostics?: (svg: string, fps: number) => Compilation;
}

function createHarness(options: HarnessOptions = {}) {
  const files = new Map(Object.entries(options.files ?? {}));
  const written = new Map<string, string>();
  let stdout = '';
  let stderr = '';
  let initCalls = 0;
  let compileCalls = 0;
  let diagnosticCalls = 0;

  const env: CliEnv = {
    async readVersion() {
      if (options.readVersionError) throw options.readVersionError;
      return options.version ?? '0.2.0';
    },
    async init() {
      initCalls += 1;
      if (options.initError) throw options.initError;
    },
    compile(svg, fps) {
      compileCalls += 1;
      return options.compile ? options.compile(svg, fps) : JSON.stringify({ svg, fr: fps });
    },
    compileWithDiagnostics(svg, fps) {
      diagnosticCalls += 1;
      if (options.compileWithDiagnostics) return options.compileWithDiagnostics(svg, fps);
      return { json: JSON.stringify({ svg, fr: fps }), warnings: [], omittedWarnings: 0 };
    },
    async readFile(path) {
      const content = files.get(path);
      if (content === undefined) throw new Error(`ENOENT: ${path}`);
      return content;
    },
    async readStdin() {
      if (options.stdinError) throw options.stdinError;
      return options.stdin ?? '';
    },
    async writeFile(path, content) {
      if (options.writeError) throw options.writeError;
      written.set(path, content);
    },
    async writeStdout(text) {
      stdout += text;
    },
    async writeStderr(text) {
      stderr += text;
    },
  };

  return {
    env,
    written,
    get stdout() { return stdout; },
    get stderr() { return stderr; },
    get initCalls() { return initCalls; },
    get compileCalls() { return compileCalls; },
    get diagnosticCalls() { return diagnosticCalls; },
  };
}

test('parseCliArgs handles defaults, aliases, stdin, stdout dash and -- separator', () => {
  assert.deepEqual(parseCliArgs(['icon.svg']), {
    kind: 'compile', input: 'icon.svg', fps: DEFAULT_FPS, diagnostics: false, strict: false,
  });
  assert.deepEqual(parseCliArgs(['-', '-o', 'out.json', '--fps', '29.97', '--diagnostics', '--strict']), {
    kind: 'compile', input: '-', output: 'out.json', fps: 29.97, diagnostics: true, strict: true,
  });
  assert.deepEqual(parseCliArgs(['icon.svg', '--output', '-', '--fps=1e2']), {
    kind: 'compile', input: 'icon.svg', output: '-', fps: 100, diagnostics: false, strict: false,
  });
  assert.deepEqual(parseCliArgs(['--', '-leading.svg']), {
    kind: 'compile', input: '-leading.svg', fps: 60, diagnostics: false, strict: false,
  });
  assert.deepEqual(parseCliArgs(['--help']), { kind: 'help' });
  assert.deepEqual(parseCliArgs(['-h']), { kind: 'help' });
  assert.deepEqual(parseCliArgs(['--version']), { kind: 'version' });
  assert.deepEqual(parseCliArgs(['-v']), { kind: 'version' });
  assert.deepEqual(parseCliArgs(['--help', '--version']), { kind: 'help' });
});

test('parseCliArgs rejects missing/extra inputs, empty paths, invalid fps and unknown flags', () => {
  assert.throws(() => parseCliArgs([]), /Missing input file/);
  assert.throws(() => parseCliArgs(['a.svg', 'b.svg']), /Expected a single input path/);
  assert.throws(() => parseCliArgs(['']), /Input path must not be empty/);
  assert.throws(() => parseCliArgs(['a.svg', '-o', '']), /--output must not be empty/);
  assert.throws(() => parseCliArgs(['a.svg', '--unknown']), /Unknown option/);
  assert.throws(() => parseCliArgs(['a.svg', '-o']), /argument missing/);
  for (const bad of ['', '   ', '0', '-30', 'NaN', 'Infinity', '1e309', '60px', '0x10']) {
    assert.throws(() => parseCliArgs(['a.svg', `--fps=${bad}`]), /finite positive number/, bad);
  }
});

test('formatWarnings prints line/column diagnostics and singular/plural omitted counts', () => {
  assert.equal(formatWarnings([], 0), '');
  assert.equal(
    formatWarnings([{ code: 'skipped-element', element: 'text', line: 2, column: 3 }], 0),
    'warning[skipped-element]: <text> at line 2, column 3\n',
  );
  assert.equal(
    formatWarnings([{ code: 'skipped-element', element: 'use', line: 4, column: 1 }], 1),
    'warning[skipped-element]: <use> at line 4, column 1\nwarning[skipped-element]: 1 additional warning omitted\n',
  );
  assert.equal(
    formatWarnings([], 5),
    'warning[skipped-element]: 5 additional warnings omitted\n',
  );
});

test('runCli prints help and version without initializing WASM', async () => {
  const help = createHarness();
  assert.equal(await runCli(['--help'], help.env), 0);
  assert.equal(help.stdout, HELP_TEXT);
  assert.equal(help.stderr, '');
  assert.equal(help.initCalls, 0);

  const ver = createHarness({ version: '1.2.3' });
  assert.equal(await runCli(['--version'], ver.env), 0);
  assert.equal(ver.stdout, 'svg2lottie 1.2.3\n');
  assert.equal(ver.stderr, '');
  assert.equal(ver.initCalls, 0);

  const verFail = createHarness({ readVersionError: new Error('EACCES') });
  assert.equal(await runCli(['-v'], verFail.env), 1);
  assert.equal(verFail.stdout, '');
  assert.match(verFail.stderr, /failed to read package version: EACCES/);
});

test('runCli compiles file and stdin inputs to stdout or -o file using the fast path by default', async () => {
  const toStdout = createHarness({ files: { 'a.svg': '<svg/>' } });
  assert.equal(await runCli(['a.svg'], toStdout.env), 0);
  assert.equal(toStdout.stdout, '{"svg":"<svg/>","fr":60}');
  assert.equal(toStdout.stderr, '');
  assert.equal(toStdout.compileCalls, 1);
  assert.equal(toStdout.diagnosticCalls, 0);

  const toFile = createHarness({ files: { 'a.svg': '<svg/>' } });
  assert.equal(await runCli(['a.svg', '-o', 'out.json', '--fps', '30'], toFile.env), 0);
  assert.equal(toFile.stdout, '');
  assert.equal(toFile.stderr, '');
  assert.equal(toFile.written.get('out.json'), '{"svg":"<svg/>","fr":30}');

  const fromStdin = createHarness({ stdin: '<svg id="in"/>' });
  assert.equal(await runCli(['-', '-o', '-'], fromStdin.env), 0);
  assert.equal(fromStdin.stdout, '{"svg":"<svg id=\\"in\\"/>","fr":60}');
  assert.equal(fromStdin.stderr, '');
  assert.equal(fromStdin.written.size, 0);
});

test('runCli sends --diagnostics to stderr without polluting stdout JSON', async () => {
  const clean = createHarness({ files: { 'clean.svg': '<svg/>' } });
  assert.equal(await runCli(['clean.svg', '--diagnostics'], clean.env), 0);
  assert.equal(clean.stdout, '{"svg":"<svg/>","fr":60}');
  assert.equal(clean.stderr, '');
  assert.equal(clean.diagnosticCalls, 1);

  const mixed = createHarness({
    files: { 'mixed.svg': '<svg><text/></svg>' },
    compileWithDiagnostics: () => ({
      json: '{"v":"5.7.4","layers":[]}',
      warnings: [{ code: 'skipped-element', element: 'text', line: 1, column: 6 }],
      omittedWarnings: 2,
    }),
  });
  assert.equal(await runCli(['mixed.svg', '--diagnostics'], mixed.env), 0);
  assert.equal(mixed.stdout, '{"v":"5.7.4","layers":[]}');
  assert.equal(
    mixed.stderr,
    'warning[skipped-element]: <text> at line 1, column 6\nwarning[skipped-element]: 2 additional warnings omitted\n',
  );
});

test('runCli --strict fails without writing output when warnings exist, and passes when clean', async () => {
  const clean = createHarness({ files: { 'clean.svg': '<svg/>' } });
  assert.equal(await runCli(['clean.svg', '-o', 'ok.json', '--strict'], clean.env), 0);
  assert.equal(clean.written.get('ok.json'), '{"svg":"<svg/>","fr":60}');
  assert.equal(clean.stderr, '');

  const warned = createHarness({
    files: { 'mixed.svg': '<svg><text/></svg>' },
    compileWithDiagnostics: () => ({
      json: '{"v":"5.7.4"}',
      warnings: [{ code: 'skipped-element', element: 'text', line: 2, column: 3 }],
      omittedWarnings: 0,
    }),
  });
  assert.equal(await runCli(['mixed.svg', '-o', 'blocked.json', '--strict'], warned.env), 1);
  assert.equal(warned.stdout, '');
  assert.equal(warned.written.size, 0);
  assert.match(warned.stderr, /warning\[skipped-element\]: <text> at line 2, column 3/);
  assert.match(warned.stderr, /failed in --strict mode with 1 warning\n$/);

  const omittedOnly = createHarness({
    files: { 'many.svg': '<svg/>' },
    compileWithDiagnostics: () => ({ json: '{}', warnings: [], omittedWarnings: 3 }),
  });
  assert.equal(await runCli(['many.svg', '--strict'], omittedOnly.env), 1);
  assert.equal(omittedOnly.stdout, '');
  assert.match(omittedOnly.stderr, /3 additional warnings omitted/);
  assert.match(omittedOnly.stderr, /failed in --strict mode with 3 warnings\n$/);
});

test('runCli reports usage, I/O, init and compile errors to stderr with non-zero exit codes', async () => {
  const usage = createHarness();
  assert.equal(await runCli([], usage.env), 2);
  assert.equal(usage.stdout, '');
  assert.match(usage.stderr, /Missing input file/);
  assert.match(usage.stderr, /--help/);
  assert.equal(usage.initCalls, 0);

  const missingFile = createHarness();
  assert.equal(await runCli(['missing.svg'], missingFile.env), 1);
  assert.match(missingFile.stderr, /failed to read missing\.svg/);
  assert.equal(missingFile.initCalls, 0);

  const badStdin = createHarness({ stdinError: new Error('stream closed') });
  assert.equal(await runCli(['-'], badStdin.env), 1);
  assert.match(badStdin.stderr, /failed to read stdin: stream closed/);

  const compileFail = createHarness({
    files: { 'bad.svg': '<svg>' },
    compile: () => { throw new Error('invalid SVG: unexpected EOF'); },
  });
  assert.equal(await runCli(['bad.svg', '-o', 'out.json'], compileFail.env), 1);
  assert.equal(compileFail.stdout, '');
  assert.equal(compileFail.written.size, 0);
  assert.match(compileFail.stderr, /invalid SVG: unexpected EOF/);

  const writeFail = createHarness({
    files: { 'a.svg': '<svg/>' },
    writeError: new Error('EACCES: read-only'),
  });
  assert.equal(await runCli(['a.svg', '-o', 'out.json'], writeFail.env), 1);
  assert.match(writeFail.stderr, /failed to write out\.json: EACCES: read-only/);
});
