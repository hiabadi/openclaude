## 2025-02-28 — Webview interaction states
**Type:** interaction
**Insight:** VS Code webviews do not inherit native VS Code UI interaction states (like `:hover` and `:active`) by default.
**Where:** VS Code extension webview HTML components.
**Action next time:** When creating interactive elements (like buttons or links) in webview HTML, explicitly define `:hover`, `:active`, and `:focus-visible` CSS states to ensure tactile feedback.
