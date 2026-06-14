## 2026-06-14 — Native VS Code CSS Variables for Webview Interactions
**Type:** visual
**Insight:** VS Code webviews do not inherit native interaction states for buttons and links by default. Using explicit pseudo-classes like :hover, :active, and :focus-visible with native VS Code CSS variables (e.g., `var(--vscode-button-hoverBackground)`, `var(--vscode-focusBorder)`) is required to maintain theme adaptability and accessibility.
**Where:** `vscode-extension/openclaude-vscode/src/extension.js` (Webview HTML templates)
**Action next time:** Always use VS Code CSS variables when styling interactive elements in webviews to ensure proper state representation across different user themes.
