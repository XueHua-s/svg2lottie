import { execFileSync } from 'node:child_process';
import { constants, closeSync, fstatSync, openSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const LIMIT = 300;
const ROOT = fileURLToPath(new URL('../', import.meta.url));
const SOURCE = /\.(?:rs|[cm]?[jt]s|[jt]sx|css|html|astro|sh|bash|zsh|fish|py|rb|pl|cmd|bat|ps1)$/i;
const EXTENSIONLESS_SCRIPT = /^(?:scripts|\.githooks)\/(?:[^/]+\/)*[^/.]+$/;
const RUST_INTEGRATION_TEST = /^crates\/[^/]+\/tests\/.*\.rs$/s;
// Explicit unit-test modules rather than excluding production files by basename.
const UNIT_TESTS = new Set([
  'crates/core/src/lottie/tests.rs',
  'crates/core/src/parser/tests.rs',
  'crates/core/src/timeline/tests.rs',
  'scripts/check-source-lines.test.mts',
]);

function isSource(path: string) {
  return (SOURCE.test(path) || EXTENSIONLESS_SCRIPT.test(path))
    && !RUST_INTEGRATION_TEST.test(path) && !UNIT_TESTS.has(path);
}

function git(...args: string[]) {
  return execFileSync('git', ['-C', ROOT, ...args], {
    stdio: ['ignore', 'pipe', 'pipe'],
    maxBuffer: 32 * 1024 * 1024,
  });
}

function records(args: string[]) {
  // Git's NUL-delimited paths are bytes, not quoted shell words or necessarily UTF-8.
  // Latin-1 provides a byte-preserving representation for matching ASCII extensions.
  const fields = git(...args, '-z').toString('latin1').split('\0');
  if (fields.pop() !== '') throw new Error('Git returned an incomplete file list');
  return fields;
}

function worktreeContent(path: string) {
  const file = Buffer.concat([Buffer.from(ROOT), Buffer.from(path, 'latin1')]);
  // Do not follow source symlinks or block on a FIFO masquerading as a source file.
  const fd = openSync(file, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    if (!fstatSync(fd).isFile()) throw new Error('expected a regular source file');
    return readFileSync(fd);
  } finally {
    closeSync(fd);
  }
}

function indexContent(entry: string) {
  const match = /^100(?:644|755) ([0-9a-f]+) 0$/.exec(entry);
  if (!match?.[1]) throw new Error('expected a regular, merged source file in the index');
  return git('cat-file', 'blob', match[1]);
}

function lineCount(bytes: Buffer) {
  let lines = 0;
  for (let i = 0; i < bytes.length; i += 1) {
    if (bytes[i] === 0x0a || (bytes[i] === 0x0d && bytes[i + 1] !== 0x0a)) lines += 1;
  }
  const last = bytes.at(-1);
  return lines + Number(last !== undefined && last !== 0x0a && last !== 0x0d);
}

function check(staged: boolean) {
  if (git('rev-parse', '--show-prefix').toString() !== '\n') {
    throw new Error('the line checker must live under scripts/ at the repository root');
  }
  const entries = staged
    ? records(['ls-files', '--stage'])
    : records(['ls-files', '--cached', '--others', '--exclude-standard']);
  const seen = new Set();
  let failed = false;
  for (const entry of entries) {
    const separator = staged ? entry.indexOf('\t') : -1;
    if (staged && separator < 0) throw new Error('Git returned an invalid index entry');
    const path = entry.slice(separator + 1);
    if (!isSource(path) || seen.has(path)) continue;
    seen.add(path);
    const display = JSON.stringify(Buffer.from(path, 'latin1').toString('utf8'));
    try {
      const content = staged ? indexContent(entry.slice(0, separator)) : worktreeContent(path);
      const lines = lineCount(content);
      if (lines <= LIMIT) continue;
      console.error(`source lines: ${display}: ${lines} lines (limit ${LIMIT})`);
    } catch (error) {
      console.error(`source lines: ${display}: cannot check file: ${error instanceof Error ? error.message : String(error)}`);
    }
    failed = true;
  }
  if (failed) return 1;
  console.log(`source lines: ${seen.size} ${staged ? 'index' : 'worktree'} files within ${LIMIT} lines`);
  return 0;
}

const args = process.argv.slice(2);
if (args.length > 1 || (args.length === 1 && args[0] !== '--staged')) {
  console.error('Usage: node scripts/check-source-lines.mjs [--staged]');
  process.exitCode = 2;
} else {
  try {
    process.exitCode = check(args[0] === '--staged');
  } catch (error) {
    console.error(`source lines: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  }
}
