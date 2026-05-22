## 2024-05-24 - VS Code Webview Interactive States
**Learning:** HTML webviews in the VS Code extension do not inherit native VS Code UI interaction states (like `:hover` and `:active`) by default.
**Action:** Explicitly define CSS `:active` and `:hover` states for all interactive elements (buttons, links) in webviews to provide tactile feedback.
