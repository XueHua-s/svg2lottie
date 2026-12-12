import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test, type TestContext } from 'node:test';

// Git hooks export repository-specific overrides, including the current index.
// Fixtures must use their own repository and must never change the caller's index.
const env = { ...process.env };
for (const key of execFileSync('git', ['rev-parse', '--local-env-vars'], { encoding: 'utf8' }).trim().split('\n')) {
  delete env[key];
}

function fixture(t: TestContext) {
  const root = mkdtempSync(join(tmpdir(), 'source lines #'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args: string[]) => execFileSync('git', ['-C', root, ...args], { env, stdio: 'pipe' });
  git('init', '-q');
  mkdirSync(join(root, 'scripts'));
  copyFileSync(new URL('check-source-lines.mjs', import.meta.url), join(root, 'scripts/check-source-lines.mjs'));
  return {
    root,
    git,
    write(path: string, content: string) {
      const destination = join(root, path);
      mkdirSync(dirname(destination), { recursive: true });
      writeFileSync(destination, content);
    },
    check(...args: string[]) {
      // Run from a nested directory to verify resolution is independent of cwd.
      const run = spawnSync(process.execPath, ['check-source-lines.mjs', ...args], {
        cwd: join(root, 'scripts'), env, encoding: 'utf8',
      });
      assert.ifError(run.error);
      return run;
    },
  };
}

test('accepts 300 physical lines, with either terminal newline or no terminal newline', (t) => {
  const repo = fixture(t);
  repo.write('crates/core/src/code.rs', '\n'.repeat(300));
  repo.write('playground/src/code.ts', '\n'.repeat(299) + '// unterminated');
  repo.write('packages/example/empty.js', '');
  repo.write('scripts/blank.sh', ' \r\n'.repeat(300));
  repo.write('playground/src/code.css', '\r'.repeat(299) + '/* unterminated */');
  const result = repo.check();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /6 worktree files within 300 lines/);
});

test('rejects 301 lines with exact path/count, including no terminal newline', (t) => {
  const repo = fixture(t);
  const files = new Map([
    ['crates/core/src/quoted "file" 雪.rs', '\n'.repeat(301)],
    ['playground/\t view\nname.html', '\n'.repeat(300) + 'unterminated'],
    ['playground/src/style.css', '\r'.repeat(301)],
    ['app/src/pages/index.astro', '\n'.repeat(301)],
    ['packages/example/src/index.d.ts', '\r\n'.repeat(300) + 'unterminated'],
    ['packages/example/src/tests.mjs', '\n'.repeat(301)],
    ['scripts/nightly.sh', '\n'.repeat(301)],
    ['.githooks/pre-commit', '\n'.repeat(301)],
  ]);
  for (const [path, content] of files) repo.write(path, content);
  const result = repo.check();
  assert.equal(result.status, 1, result.stderr);
  for (const path of files.keys()) {
    assert.ok(result.stderr.includes(`${JSON.stringify(path)}: 301 lines (limit 300)`), result.stderr);
  }
});

test('checks staged blobs, not unstaged edits, and does not exempt tracked build-like paths', (t) => {
  const repo = fixture(t);
  const path = 'packages/example/dist/staged\t file\n雪.js';
  repo.write('.gitignore', 'dist/\n');
  repo.write(path, '\n'.repeat(300) + 'unterminated');
  repo.git('add', '-f', '--', path);
  repo.write(path, '\n'.repeat(300));
  const worktree = repo.check();
  const staged = repo.check('--staged');
  assert.equal(worktree.status, 0, worktree.stderr);
  assert.equal(staged.status, 1, staged.stderr);
  assert.ok(staged.stderr.includes(`${JSON.stringify(path)}: 301 lines (limit 300)`), staged.stderr);
  repo.git('add', '-f', '--', path);
  repo.write(path, '\n'.repeat(301));
  assert.equal(repo.check('--staged').status, 0);
  assert.equal(repo.check().status, 1);
});

test('exempts only dedicated test paths and ignored, untracked build outputs', (t) => {
  const repo = fixture(t);
  repo.write('.gitignore', 'target/\npkg/\ndist/\nnode_modules/\n');
  for (const path of [
    'crates/wasm/tests/smoke.rs', 'crates/core/src/timeline/tests.rs',
    'scripts/check-source-lines.test.mts', 'target/debug/generated.rs',
    'playground/src/pkg/bindings.d.ts', 'packages/example/dist/generated.mjs',
    'playground/node_modules/dependency/index.js',
  ]) repo.write(path, '\n'.repeat(301));
  const result = repo.check();
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /1 worktree files within 300 lines/);
  repo.write('crates/core/src/somewhere/tests.rs', '\n'.repeat(301));
  assert.equal(repo.check().status, 1);
});

test('fails closed when Git cannot enumerate paths or when a source is not readable as a regular file', (t) => {
  const repo = fixture(t);
  assert.equal(repo.check('--typo').status, 2);
  repo.write('crates/core/src/deleted.rs', '\n');
  repo.git('add', '--', 'crates/core/src/deleted.rs');
  rmSync(join(repo.root, 'crates/core/src/deleted.rs'));
  const missing = repo.check();
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /deleted\.rs": cannot check file/);
  symlinkSync('../../target/absent.rs', join(repo.root, 'crates/core/src/link.rs'));
  repo.git('add', '--', 'crates/core/src/link.rs');
  const link = repo.check('--staged');
  assert.equal(link.status, 1);
  assert.match(link.stderr, /link\.rs": cannot check file: expected a regular/);
  rmSync(join(repo.root, '.git'), { recursive: true });
  const fatal = repo.check();
  assert.equal(fatal.status, 1);
  assert.match(fatal.stderr, /source lines: .*git/);
});
