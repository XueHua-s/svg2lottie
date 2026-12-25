export type WarningLang = 'en' | 'zh' | 'ja' | 'ko' | 'es' | 'fr' | 'de' | 'pt';

export interface WarningReport {
  warnings: { element: string; line: number; column: number }[];
  omittedWarnings: number;
}

interface WarningLocale {
  text: string;
  use: string;
  other: string;
  format: (total: number, line: number, column: number, tag: string, advice: string) => string;
}

const LOCALES: Record<WarningLang, WarningLocale> = {
  en: {
    text: 'Convert text to paths.',
    use: 'Expand the reference.',
    other: 'Check the exported artwork.',
    format: (total, line, column, tag, advice) =>
      `Skipped ${total} element${total === 1 ? '' : 's'}. First omission at line ${line}, column ${column} (${tag}). ${advice}`,
  },
  zh: {
    text: '请先将文字转为路径。',
    use: '请先展开引用。',
    other: '请核对导出内容。',
    format: (total, line, column, tag, advice) =>
      `已跳过 ${total} 个元素。首处为第 ${line} 行第 ${column} 列的 ${tag}。${advice}`,
  },
  ja: {
    text: 'テキストをパスに変換してください。',
    use: '参照を展開してください。',
    other: '書き出されたアートワークを確認してください。',
    format: (total, line, column, tag, advice) =>
      `${total} 個の要素をスキップしました。最初の省略箇所は ${line} 行 ${column} 列の ${tag} です。${advice}`,
  },
  ko: {
    text: '텍스트를 패스로 변환하세요.',
    use: '참조를 펼치세요.',
    other: '내보낸 아트워크를 확인하세요.',
    format: (total, line, column, tag, advice) =>
      `요소 ${total}개를 건너뛰었습니다. 첫 생략 위치는 ${line}행 ${column}열(${tag})입니다. ${advice}`,
  },
  es: {
    text: 'Convierte el texto en trazados.',
    use: 'Expande la referencia.',
    other: 'Revisa el gráfico exportado.',
    format: (total, line, column, tag, advice) =>
      `${total === 1 ? 'Se omitió 1 elemento' : `Se omitieron ${total} elementos`}. Primera omisión en la línea ${line}, columna ${column} (${tag}). ${advice}`,
  },
  fr: {
    text: 'Convertissez le texte en tracés.',
    use: 'Développez la référence.',
    other: 'Vérifiez le graphique exporté.',
    format: (total, line, column, tag, advice) =>
      `${total} élément${total === 1 ? '' : 's'} ignoré${total === 1 ? '' : 's'}. Première omission ligne ${line}, colonne ${column} (${tag}). ${advice}`,
  },
  de: {
    text: 'Text in Pfade umwandeln.',
    use: 'Referenz auflösen.',
    other: 'Exportierte Grafik prüfen.',
    format: (total, line, column, tag, advice) =>
      `${total} Element${total === 1 ? '' : 'e'} übersprungen. Erste Auslassung in Zeile ${line}, Spalte ${column} (${tag}). ${advice}`,
  },
  pt: {
    text: 'Converta o texto em caminhos.',
    use: 'Expanda a referência.',
    other: 'Verifique a arte exportada.',
    format: (total, line, column, tag, advice) =>
      `${total === 1 ? '1 elemento ignorado' : `${total} elementos ignorados`}. Primeira omissão na linha ${line}, coluna ${column} (${tag}). ${advice}`,
  },
};

function resolveLang(lang: boolean | WarningLang): WarningLang {
  if (typeof lang === 'boolean') return lang ? 'zh' : 'en';
  return Object.hasOwn(LOCALES, lang) ? lang : 'en';
}

/** Keep mixed-scene output usable while making omissions visible in both editors. */
export function describeWarnings(report: WarningReport, lang: boolean | WarningLang = false) {
  const first = report.warnings[0];
  if (!first) return '';
  const locale = LOCALES[resolveLang(lang)];
  const total = report.warnings.length + report.omittedWarnings;
  const tag = '<' + first.element + '>';
  const advice = first.element === 'text' || first.element === 'tspan'
    ? locale.text
    : first.element === 'use' ? locale.use : locale.other;
  return locale.format(total, first.line, first.column, tag, advice);
}
