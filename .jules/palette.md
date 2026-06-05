## 2024-06-05 — Add tactile feedback for buttons and links in Control Center
**Type:** interaction
**Insight:** VS Code webviews do not inherit native VS Code UI interaction states by default, so tactile feedback for buttons and links must be explicitly defined.
**Where:** `vscode-extension/openclaude-vscode/src/extension.js` (renderControlCenterHtml)
**Action next time:** When styling custom webview components, always ensure `:hover` and `:active` CSS pseudo-classes are defined for interactive elements.
