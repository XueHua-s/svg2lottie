import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';

interface Crate {
  name: string;
  version: string;
  license: string;
  manifest_path: string;
  source: string | null;
}

/** Include the locked WASM graph, including build-time dependencies, with exact source URLs. */
export function thirdPartyNotices() {
  const { packages }: { packages: Crate[] } = JSON.parse(execFileSync('cargo', [
    'metadata', '--format-version', '1', '--locked', '--offline', '--filter-platform', 'wasm32-unknown-unknown',
  ], { encoding: 'utf8' }));
  const rust = execFileSync('rustc', ['--version'], { encoding: 'utf8' }).split(' ')[1];
  assert.ok(rust);
  const sections = [
    'svg2lottie — third-party notices for the WebAssembly build',
    'Rust standard library ' + rust + ' (MIT OR Apache-2.0)\n' +
    'https://github.com/rust-lang/rust/tree/' + rust + '/library\n' +
    'https://doc.rust-lang.org/' + rust + '/copyright.html',
    'Unmodified crate sources are linked below. Each MPL-2.0 component remains available under MPL-2.0.',
  ];
  const licenses = new Map<string, string[]>();
  for (const pkg of packages.filter(p => p.source)) {
    assert.ok(pkg.source?.startsWith('registry+https://github.com/rust-lang/crates.io-index'));
    const identity = pkg.name + ' ' + pkg.version;
    const folder = dirname(pkg.manifest_path);
    const names = readdirSync(folder);
    const files = names.filter(name => /^(COPYRIGHT|LICENSE-UNICODE|NOTICE)$/.test(name));
    if (pkg.license === 'MPL-2.0') {
      // lightningcss-derive ships without a license file and uses its parent's MPL text.
      if (names.includes('LICENSE')) files.push('LICENSE');
      else assert.equal(pkg.name, 'lightningcss-derive');
    } else if (pkg.license === 'Zlib') {
      files.push('LICENSE');
    } else {
      assert.match(pkg.license, /\bMIT\b/);
      files.push(names.includes('LICENSE-MIT') ? 'LICENSE-MIT' : 'LICENSE');
    }
    sections.push(identity + ' (' + pkg.license + ')\nhttps://static.crates.io/crates/' +
      pkg.name + '/' + pkg.name + '-' + pkg.version + '.crate');
    for (const filename of files.sort()) {
      const text = readFileSync(join(folder, filename), 'utf8').replaceAll('\r\n', '\n').trim();
      assert.ok(text.length > 0);
      const users = licenses.get(text) ?? [];
      users.push(identity);
      licenses.set(text, users);
    }
  }
  assert.ok([...licenses.keys()].some(text => text.startsWith('Mozilla Public License Version 2.0')));
  for (const [text, users] of licenses) sections.push(users.join(', ') + '\n\n' + text);
  return sections.join('\n\n') + '\n';
}
