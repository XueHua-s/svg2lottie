import { getLandingCopy, type Lang } from './i18n';

/** Project the localized FAQ list into Schema.org Question/Answer entries. */
export function buildFaqEntities(lang: Lang) {
  return getLandingCopy(lang).faq.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  }));
}

/** Format comparison table, AI workflow steps, and FAQ sections for plain-text docs. */
export function renderLandingMarkdown(lang: Lang): string[] {
  const landing = getLandingCopy(lang);
  const comparisonRows = landing.rows.map(
    row => `| ${row.topic} | ${row.svg2lottie} | ${row.rawJson} | ${row.afterEffects} |`,
  );
  return [
    '## ' + landing.comparisonHeading,
    landing.comparisonLead,
    [`| ${landing.columns.join(' | ')} |`, '| --- | --- | --- | --- |', ...comparisonRows].join('\n'),
    '## ' + landing.workflowHeading,
    landing.workflowLead,
    landing.steps.map(step => `- **${step.title}**: ${step.body}`).join('\n'),
    '## ' + landing.faqHeading,
    ...landing.faq.map(item => `### ${item.q}\n\n${item.a}`),
  ];
}
