import { parseArgs } from 'node:util';
import type { Compilation, CompileWarning } from './report.js';

export const DEFAULT_FPS = 60;

const DECIMAL_NUMBER = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?$/;

export const HELP_TEXT = [
  'Usage: svg2lottie <input.svg|-> [options]',
  '',
  'Compile an SVG with supported CSS animations into Lottie v5 JSON.',
  '',
  'Arguments:',
  '  <input.svg|->          Path to an SVG file, or "-" to read from stdin',
  '',
  'Options:',
  '  -o, --output <path>    Write Lottie JSON to a file (or "-" for stdout)',
  '  --fps <number>         Positive finite output frame rate (default: 60)',
  '  --diagnostics          Report skipped-element warnings to stderr',
  '  --strict               Fail with exit code 1 if any warning is reported',
  '  -h, --help             Show this help message and exit',
  '  -v, --version          Show the package version and exit',
  '',
  'Exit codes:',
  '  0  Compilation succeeded',
  '  1  Compilation, I/O, or --strict warning failure',
  '  2  Invalid command-line arguments',
  '',
  'Examples:',
  '  svg2lottie spinner.svg -o spinner.json',
  '  svg2lottie icon.svg --fps 30 --diagnostics --strict > icon.json',
  '  cat pulse.svg | svg2lottie - > pulse.json',
  '',
].join('\n');

export interface CliEnv {
  readVersion: () => Promise<string>;
  init: () => Promise<void>;
  compile: (svg: string, fps: number) => string;
  compileWithDiagnostics: (svg: string, fps: number) => Compilation;
  readFile: (path: string) => Promise<string>;
  readStdin: () => Promise<string>;
  writeFile: (path: string, content: string) => Promise<void>;
  writeStdout: (text: string) => Promise<void>;
  writeStderr: (text: string) => Promise<void>;
}

export type CliAction =
  | { kind: 'help' }
  | { kind: 'version' }
  | {
    kind: 'compile';
    input: string;
    output?: string;
    fps: number;
    diagnostics: boolean;
    strict: boolean;
  };

export class CliUsageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CliUsageError';
  }
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function parseFps(raw: string | undefined): number {
  if (raw === undefined) return DEFAULT_FPS;
  const trimmed = raw.trim();
  if (!DECIMAL_NUMBER.test(trimmed)) {
    throw new CliUsageError('Option --fps must be a finite positive number.');
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value) || value <= 0) {
    throw new CliUsageError('Option --fps must be a finite positive number.');
  }
  return value;
}

/** Parse and validate CLI flags without touching the filesystem or compiler. */
export function parseCliArgs(argv: readonly string[]): CliAction {
  let parsed;
  try {
    parsed = parseArgs({
      args: [...argv],
      allowPositionals: true,
      allowNegative: false,
      strict: true,
      options: {
        output: { type: 'string', short: 'o' },
        fps: { type: 'string' },
        diagnostics: { type: 'boolean', default: false },
        strict: { type: 'boolean', default: false },
        help: { type: 'boolean', short: 'h', default: false },
        version: { type: 'boolean', short: 'v', default: false },
      },
    });
  } catch (error) {
    throw new CliUsageError(errorMessage(error));
  }

  const { values, positionals } = parsed;
  if (values.help) return { kind: 'help' };
  if (values.version) return { kind: 'version' };

  if (positionals.length === 0) {
    throw new CliUsageError('Missing input file. Pass an SVG path or "-" for stdin.');
  }
  if (positionals.length > 1) {
    throw new CliUsageError(`Expected a single input path, received ${positionals.length}.`);
  }
  const [input] = positionals;
  if (!input) {
    throw new CliUsageError('Input path must not be empty.');
  }
  if (values.output !== undefined && values.output.length === 0) {
    throw new CliUsageError('Option --output must not be empty.');
  }

  const fps = parseFps(values.fps);
  return {
    kind: 'compile',
    input,
    ...(values.output !== undefined ? { output: values.output } : {}),
    fps,
    diagnostics: values.diagnostics,
    strict: values.strict,
  };
}

/** Format compiler omission warnings for stderr without touching Lottie JSON stdout. */
export function formatWarnings(warnings: readonly CompileWarning[], omittedWarnings: number): string {
  const lines = warnings.map(
    ({ code, element, line, column }) => `warning[${code}]: <${element}> at line ${line}, column ${column}`,
  );
  if (omittedWarnings > 0) {
    lines.push(
      `warning[skipped-element]: ${omittedWarnings} additional warning${omittedWarnings === 1 ? '' : 's'} omitted`,
    );
  }
  return lines.length > 0 ? `${lines.join('\n')}\n` : '';
}

/** Run the CLI against injectable I/O and compiler hooks and return the exit code. */
export async function runCli(argv: readonly string[], env: CliEnv): Promise<number> {
  let action: CliAction;
  try {
    action = parseCliArgs(argv);
  } catch (error) {
    await env.writeStderr(`svg2lottie: ${errorMessage(error)}\nRun "svg2lottie --help" for usage.\n`);
    return 2;
  }

  if (action.kind === 'help') {
    await env.writeStdout(HELP_TEXT);
    return 0;
  }
  if (action.kind === 'version') {
    let version: string;
    try {
      version = await env.readVersion();
    } catch (error) {
      await env.writeStderr(`svg2lottie: failed to read package version: ${errorMessage(error)}\n`);
      return 1;
    }
    await env.writeStdout(`svg2lottie ${version}\n`);
    return 0;
  }

  let svg: string;
  try {
    svg = action.input === '-' ? await env.readStdin() : await env.readFile(action.input);
  } catch (error) {
    const source = action.input === '-' ? 'stdin' : action.input;
    await env.writeStderr(`svg2lottie: failed to read ${source}: ${errorMessage(error)}\n`);
    return 1;
  }

  let json: string;
  try {
    await env.init();
    if (action.diagnostics || action.strict) {
      const report = env.compileWithDiagnostics(svg, action.fps);
      const totalWarnings = report.warnings.length + report.omittedWarnings;
      if (totalWarnings > 0) {
        await env.writeStderr(formatWarnings(report.warnings, report.omittedWarnings));
        if (action.strict) {
          const suffix = totalWarnings === 1 ? '' : 's';
          await env.writeStderr(`svg2lottie: failed in --strict mode with ${totalWarnings} warning${suffix}\n`);
          return 1;
        }
      }
      json = report.json;
    } else {
      json = env.compile(svg, action.fps);
    }
  } catch (error) {
    await env.writeStderr(`svg2lottie: ${errorMessage(error)}\n`);
    return 1;
  }

  try {
    if (action.output !== undefined && action.output !== '-') {
      await env.writeFile(action.output, json);
    } else {
      await env.writeStdout(json);
    }
  } catch (error) {
    const target = action.output !== undefined && action.output !== '-' ? action.output : 'stdout';
    await env.writeStderr(`svg2lottie: failed to write ${target}: ${errorMessage(error)}\n`);
    return 1;
  }
  return 0;
}
