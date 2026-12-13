import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const repo = 'XueHua-s/svg2lottie';
const gh = (path: string, ...flags: string[]) => JSON.parse(execFileSync('gh', [
  'api', 'repos/' + repo + '/' + path, ...flags,
], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }));

// Print aggregates locally. Private traffic details never go into a public issue or CI log.
const pages: { number: number; pull_request?: unknown }[][] =
  gh('issues?state=open&per_page=100', '--paginate', '--slurp');
const issues = pages.flat().filter(issue => !issue.pull_request).map(issue => issue.number);
const referrals: { referrer: string; count: number; uniques: number }[] = gh('traffic/popular/referrers');
const response = await fetch('https://api.npmjs.org/downloads/point/last-week/svg2lottie', {
  signal: AbortSignal.timeout(20000),
});
assert.ok(response.ok, 'npm download data unavailable: HTTP ' + response.status);
const data = await response.json() as { downloads: number; start: string; end: string; package: string };
assert.equal(data.package, 'svg2lottie');
assert.ok(Number.isSafeInteger(data.downloads) && data.downloads >= 0);
console.log(JSON.stringify({
  checkedAt: new Date().toISOString(),
  openIssues: issues.map(number => 'https://github.com/' + repo + '/issues/' + number),
  downloads: data, referrals,
}, null, 2));
