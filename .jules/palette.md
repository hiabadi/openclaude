## 2025-06-04 — Add Interaction States to Webview Buttons
**Type:** interaction
**Insight:** Webviews do not inherit native VS Code UI interaction states by default, so tactile feedback needs to be explicitly defined for links and buttons.
**Where:** vscode-extension/openclaude-vscode/src/extension.js (renderControlCenterHtml)
**Action next time:** When styling HTML webviews for the VS Code extension, explicitly define CSS `:active` and `:hover` states for interactive elements (buttons, links) to provide tactile feedback.
