import init, { compile, compileWithDiagnostics } from 'svg2lottie';

function expectFailure(call: () => unknown, message: RegExp) {
  try {
    call();
  } catch (reason) {
    if (reason instanceof Error && message.test(reason.message)) return;
    throw reason;
  }
  throw new Error('Missing expected error ' + message);
}

expectFailure(() => compileWithDiagnostics('', 60), /await init/);
await Promise.all([init(), init()]);
const source = '<svg viewBox="0 0 32 32"><path d="M1 1H9V8Z"/>\n<text>Amount</text></svg>';
const result = compileWithDiagnostics(source, 60);
const layer = JSON.parse(result.json).layers[0];
if (result.json !== compile(source, 60) || layer.ty !== 4) {
  throw new Error('Mixed input lost the supported path or returned inconsistent output');
}
const path = layer.shapes.find((shape: { ty: string }) => shape.ty === 'sh');
if (!path?.ks || Object.keys(path)[0] !== 'ty') {
  throw new Error('Android requires the shape type before its path');
}
const [first] = result.warnings;
if (result.warnings.length !== 1 || result.omittedWarnings !== 0 || first?.code !== 'skipped-element'
  || first.element !== 'text' || first.line !== 2 || first.column !== 1) {
  throw new Error('Unexpected diagnostic for skipped text');
}
expectFailure(() => compileWithDiagnostics(source, 0), /frame rate/);
