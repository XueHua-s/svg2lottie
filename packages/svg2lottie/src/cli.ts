#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import { runCli } from './cli-core.js';
import init, { compile, compileWithDiagnostics } from './node.js';

async function readPackageVersion(): Promise<string> {
  try {
    const raw = await readFile(new URL('./package.json', import.meta.url), 'utf8');
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && 'version' in parsed && typeof parsed.version === 'string') {
      return parsed.version;
    }
  } catch (error) {
    if (!(error instanceof Error && 'code' in error && error.code === 'ENOENT')) throw error;
  }
  return '0.0.0-dev';
}

async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk, 'utf8') : Buffer.from(chunk as Uint8Array));
  }
  return Buffer.concat(chunks).toString('utf8');
}

function writeStream(stream: NodeJS.WriteStream, text: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const onError = (error: Error) => {
      reject(error);
    };
    stream.once('error', onError);
    stream.write(text, 'utf8', (error) => {
      stream.off('error', onError);
      if (error) reject(error);
      else resolve();
    });
  });
}

process.exitCode = await runCli(process.argv.slice(2), {
  readVersion: readPackageVersion,
  init,
  compile,
  compileWithDiagnostics,
  readFile: (path) => readFile(path, 'utf8'),
  readStdin,
  writeFile: (path, content) => writeFile(path, content, 'utf8'),
  writeStdout: (text) => writeStream(process.stdout, text),
  writeStderr: (text) => writeStream(process.stderr, text),
});
