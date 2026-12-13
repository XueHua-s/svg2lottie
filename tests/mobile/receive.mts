import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { shots, compare } from './compare.mts';

mkdirSync('evidence', { recursive: true });
const expected = new Set(['start', 'background', ...shots]);
const timer = setTimeout(() => {
  console.error('Timeout waiting for', [...expected]);
  process.exit(1);
}, 180000);

const server = createServer(async (req, res) => {
  try {
    const id = req.url?.slice(1) ?? '';
    if (req.method !== 'POST' || (!expected.has(id) && id !== 'done' && id !== 'failed' && id !== 'progress')) {
      res.writeHead(400).end();
      return;
    }
    let body = '';
    for await (const part of req) {
      body += part.toString('ascii');
      assert.ok(body.length < 2000000);
    }
    if (id === 'failed') throw new Error(body.slice(0, 250));
    if (id === 'progress') {
      console.log('Stage', body.slice(0, 100));
    } else if (id === 'start') {
      timer.refresh(); // Metro startup and playback each get their own deadline.
      console.log('Native host:', body.slice(0, 80));
    } else if (id === 'background') {
      execFile('bash', ['device.sh', 'cycle'], (err, stdout, stderr) => {
        console.log(stdout, stderr);
        if (err) process.exit(1);
      });
    } else if (id === 'done') {
      assert.equal(expected.size, 0);
      assert.match(body, /background,.*active$/);
      console.log('AppState', body);
      compare();
      clearTimeout(timer);
      server.close();
    } else {
      writeFileSync('evidence/' + id + '.png', Buffer.from(body, 'base64'));
      console.log('Captured', id);
    }
    expected.delete(id);
    res.end('ok');
  } catch (error) {
    console.error(error);
    res.writeHead(400).end('Native check failed');
    clearTimeout(timer);
    server.close();
    process.exitCode = 1;
  }
});
server.listen(8098, '127.0.0.1', () => console.log('Ready for native playback'));
