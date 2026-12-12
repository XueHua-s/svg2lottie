import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import semver from 'semver';
import { parse } from 'smol-toml';
import { workspaceVersion } from '../packages/svg2lottie/version.ts';

/** Compare the two ends of a push, including merges and multi-commit pushes. */
export function versionFromManifest(source: string): string {
  const { workspace } = parse(source);
  assert.ok(workspace && typeof workspace === 'object' && 'package' in workspace);
  const pkg = workspace.package;
  assert.ok(pkg && typeof pkg === 'object' && 'version' in pkg);
  assert.ok(typeof pkg.version === 'string', 'Missing workspace.package.version');
  return pkg.version;
}

/** An unchanged version only verifies. Unsupported channels must never reach latest. */
export function releaseTag(previous: string, version: string) {
  for (const value of [previous, version]) {
    assert.equal(semver.valid(value), value, 'Expected canonical SemVer without build metadata');
  }
  if (previous === version) return null;
  assert.ok(semver.gt(version, previous), 'Package version must increase');
  const parts = semver.prerelease(version);
  if (!parts) return 'latest';
  const [tag, number] = parts;
  assert.ok((tag === 'alpha' || tag === 'beta' || tag === 'rc') &&
    (parts.length === 1 || (parts.length === 2 && typeof number === 'number')),
  'Use alpha, beta or rc with an optional numeric suffix');
  return tag;
}

interface Registry {
  versions: Record<string, unknown>;
  'dist-tags': Record<string, string>;
}

/** Already released versions and stale reruns cannot move a channel backwards. */
export function channelTarget(registry: Registry, version: string, tag: string) {
  if (Object.hasOwn(registry.versions, version)) return null;
  const current = registry['dist-tags'][tag];
  if (current && !semver.gt(version, current)) return null;
  return current ?? 'absent';
}

async function plan(before: string) {
  assert.match(before, /^[0-9a-f]{40}$/);
  const previous = versionFromManifest(execFileSync('git', ['show', before + ':Cargo.toml'], { encoding: 'utf8' }));
  const version = workspaceVersion();
  assert.equal(versionFromManifest(readFileSync('Cargo.toml', 'utf8')), version);
  const tag = releaseTag(previous, version);
  if (!tag) return console.log('publish=false');
  // The initial package must have been bootstrapped by its owner.
  const response = await fetch('https://registry.npmjs.org/svg2lottie', { signal: AbortSignal.timeout(20_000) });
  assert.ok(response.ok, 'Could not verify the existing npm package: HTTP ' + response.status);
  const current = channelTarget(await response.json() as Registry, version, tag);
  if (!current) return console.log('publish=false');
  if (current !== 'absent') assert.equal(semver.valid(current), current);
  console.log(['publish=true', 'version=' + version, 'tag=' + tag, 'current=' + current].join('\n'));
}

/** Update only the two Cargo manifests and their workspace lock entries. */
function bump(next: string) {
  const previous = workspaceVersion();
  const tag = releaseTag(previous, next);
  assert.ok(tag, 'Version is unchanged');
  const files = ['Cargo.toml', 'crates/wasm/Cargo.toml', 'Cargo.lock'];
  const originals = new Map(files.map(path => [path, readFileSync(path, 'utf8')]));
  try {
    for (const [path, source] of originals) {
      const marker = path === 'Cargo.toml' ? '[workspace.package]' : 'svg2lottie-core = {';
      const names = path === 'Cargo.lock' ? ['name = "svg2lottie-core"', 'name = "svg2lottie-wasm"'] : [marker];
      let changed = source;
      for (const name of names) {
        const prefix = name + (path.includes('/wasm/') ? ' ' : source.includes('\r\n') ? '\r\n' : '\n') + 'version = "';
        assert.ok(changed.includes(prefix + previous + '"'), 'Unexpected version in ' + path);
        changed = changed.replace(prefix + previous + '"', prefix + next + '"');
      }
      writeFileSync(path, changed);
    }
    assert.equal(workspaceVersion(), next);
    execFileSync('cargo', ['metadata', '--locked', '--offline', '--format-version', '1', '--filter-platform',
      'wasm32-unknown-unknown'], { stdio: ['ignore', 'ignore', 'inherit'] });
  } catch (error) {
    for (const [path, original] of originals) writeFileSync(path, original);
    throw error;
  }
  console.log('Prepared svg2lottie@' + next + ' for the ' + tag + ' channel. Review Cargo.toml and Cargo.lock changes.');
}

if (fileURLToPath(import.meta.url) === process.argv[1]) {
  const [, , command, arg] = process.argv;
  assert.ok(arg, 'Expected plan <previous commit> or bump <version>');
  if (command === 'plan') await plan(arg);
  else if (command === 'bump') bump(arg);
  else throw new Error('Unknown release command');
}
