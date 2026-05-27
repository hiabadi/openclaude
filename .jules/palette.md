## 2024-05-27 — Missing tactile feedback in webviews
**Type:** interaction
**Insight:** VS Code webviews do not inherit native VS Code UI interaction states by default, so buttons lack tactile feedback.
**Where:** `vscode-extension/openclaude-vscode/src/extension.js`
**Action next time:** Explicitly define CSS `:active` and `:hover` states for interactive elements in webviews.
