## 2026-05-01 - Add aria-label to refresh button
**Learning:** Some buttons with visible text still benefit from aria-labels if the context requires more specificity for screen reader users. The refresh button in the VS Code extension webview had visible text 'Refresh' but a specific aria-label 'Refresh status' improves context because the button sits inside a group labeled 'Runtime, provider, and profile status'.
**Action:** When adding ARIA labels, consider the grouping context to determine if the visible text alone is sufficient or if a more specific label is needed.
