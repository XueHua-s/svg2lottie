/** Keep mixed-scene output usable while making omissions visible in both editors. */
export function describeWarnings(
  report: { warnings: { element: string; line: number; column: number }[]; omittedWarnings: number },
  zh = false,
) {
  const first = report.warnings[0];
  if (!first) return '';
  const total = report.warnings.length + report.omittedWarnings;
  const tag = '<' + first.element + '>';
  const advice = first.element === 'text' || first.element === 'tspan'
    ? (zh ? '请先将文字转为路径。' : 'Convert text to paths.')
    : first.element === 'use' ? (zh ? '请先展开引用。' : 'Expand the reference.')
    : (zh ? '请核对导出内容。' : 'Check the exported artwork.');
  return zh
    ? `已跳过 ${total} 个元素。首处为第 ${first.line} 行第 ${first.column} 列的 ${tag}。${advice}`
    : `Skipped ${total} element${total === 1 ? '' : 's'}. First omission at line ${first.line}, column ${first.column} (${tag}). ${advice}`;
}
