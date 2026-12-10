# Triage and maintenance

This is the working policy for the alpha source tree. It does not assert GitHub branch protections, required checks, assigned reviewers, or service-level commitments.

## Route and triage reports

| Report | Where it goes | What to do |
| --- | --- | --- |
| Suspected vulnerability | [Private reporting](../SECURITY.md#reporting-a-vulnerability) | Do not post the reproduction in an issue, discussion, or public PR. |
| Conduct concern | [Code of Conduct enforcement contact](../CODE_OF_CONDUCT.md#enforcement) | Do not include private incident details in the bug tracker. |
| Reproducible mismatch in a documented feature | [Bug report form](../.github/ISSUE_TEMPLATE/bug_report.yml) | Record the commit/version, component, exact input and FPS, observed output or diagnostic, expected behavior, and runtime. Reduce the input before attaching it. |
| Unsupported SVG/CSS or new workflow | [Feature request form](../.github/ISSUE_TEMPLATE/feature_request.yml) | Cite the [support matrix](supported-matrix.md), describe the needed use case and expected output, and note any proposed compatibility change. |
| Usage question | [README](../README.md) and [support matrix](supported-matrix.md) first | If an enabled Discussion is available to you, use it. Otherwise file a focused documentation issue only when the project needs a clarification. |

Check for duplicates first. During triage, classify the report as a confirmed regression/bug, a documentation correction, an enhancement, or needing more information. Request missing evidence or link the duplicate instead of guessing. Use existing labels if available; labels are not required to apply this policy. Prioritize data loss or stability, then regressions in documented behavior, before expanding the supported subset. State the reason when closing a report; reopen when new evidence changes the diagnosis. No response or implementation timeline is promised.

## Review and maintain

- Review focused PRs against [Contributing](../CONTRIBUTING.md) and the [PR checklist](../.github/PULL_REQUEST_TEMPLATE.md). Confirm the correctness boundary, tests and doc impact. Do not interpret passing CI as approval, or count a check that was skipped or blocked. Maintainers decide when to merge.
- Review dependency update PRs and vulnerability advisories. [Dependabot config](../.github/dependabot.yml) describes the requested Cargo, playground npm, package-smoke npm, and GitHub Actions update schedules; it does not prove the service is enabled. Compare affected lockfiles, inspect compatibility and advisories, and re-run the relevant checks before merging. Keep any Rust advisory exception narrow, with a documented reason and revisit point.
- For user-visible changes, update the [changelog](../CHANGELOG.md); verify the bilingual READMEs and support matrix against the actual behavior. Review alpha support status with the [security policy](../SECURITY.md#supported-versions), not a release cadence or LTS assumption.
- For a release candidate, verify compiler and consumer artifacts separately and follow the [maintainer release guide](releasing.md). Do not push a tag, publish, or change repository/registry settings merely to verify readiness.
