/** The opening tag of a skipped scene subtree. Lines and columns start at 1. */
export interface CompileWarning {
  code: 'skipped-element';
  element: string;
  line: number;
  column: number;
}

export interface Compilation {
  /** Identical to the string returned by compile for this input and frame rate. */
  json: string;
  /** In document order. Neither skipped definitions nor ignored CSS are reported. */
  warnings: CompileWarning[];
  /** Number of additional warnings beyond the first 32. */
  omittedWarnings: number;
}
