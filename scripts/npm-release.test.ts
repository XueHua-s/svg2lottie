import assert from 'node:assert/strict';
import { test } from 'node:test';
import { channelTarget, releaseTag, versionFromManifest } from './npm-release.ts';

test('release compares the workspace version, ignoring unrelated metadata', () => {
  const manifest = '[workspace.package]\nversion = "0.1.0-alpha"\n[other]\nversion = "9.0.0"';
  assert.equal(versionFromManifest(manifest), '0.1.0-alpha');
  assert.equal(releaseTag(versionFromManifest(manifest), '0.1.0-alpha'), null);
  assert.throws(() => versionFromManifest('[workspace]\nversion = "1.0.0"'));
});

test('a main version increase uses its own dist-tag and reserves latest for stable', () => {
  assert.equal(releaseTag('0.1.0-alpha', '0.1.0-alpha.1'), 'alpha');
  assert.equal(releaseTag('0.1.0-alpha.1', '0.1.0-beta'), 'beta');
  assert.equal(releaseTag('0.1.0-beta', '0.1.0-rc.2'), 'rc');
  assert.equal(releaseTag('0.1.0-rc.2', '0.1.0'), 'latest');
  assert.equal(releaseTag('0.9.0', '0.10.0'), 'latest');
});

test('a downgrade, malformed version or unrecognized channel fails closed', () => {
  for (const version of ['0.1.0-alpha', '0.2.0-dev', '0.2.0+ci', 'v0.2.0', '0.2.0-alpha.01', '0.2.0-beta.x']) {
    assert.throws(() => releaseTag('0.1.0', version), version);
  }
});

test('reruns cannot overwrite an existing version or roll a tag back', () => {
  const registry = { versions: { '0.1.0-alpha': {} }, 'dist-tags': { alpha: '0.1.0-alpha.2' } };
  assert.equal(channelTarget(registry, '0.1.0-alpha', 'alpha'), null);
  assert.equal(channelTarget(registry, '0.1.0-alpha.1', 'alpha'), null);
  assert.equal(channelTarget(registry, '0.1.0-alpha.3', 'alpha'), '0.1.0-alpha.2');
  assert.equal(channelTarget(registry, '0.1.0', 'latest'), 'absent');
});
