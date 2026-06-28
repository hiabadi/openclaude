## 2024-06-28 — Native interactive states missing in VS Code webviews
**Type:** interaction
**Insight:** VS Code extension webviews do not inherit native interaction states (`:hover`, `:focus-visible`, `:active`) for default elements like `<button>` by default.
**Where:** VS Code extension webviews (e.g. `getErrorHtml`).
**Action next time:** Explicitly define CSS `:active`, `:hover`, and `:focus-visible` states for interactive elements using native VS Code CSS variables (e.g., `var(--vscode-button-hoverBackground)`, `var(--vscode-focusBorder)`).
