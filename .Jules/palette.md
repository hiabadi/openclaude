## 2024-05-14 - VS Code Webview Interactive States
**Learning:** HTML webviews in VS Code do not inherit native OS/VS Code interaction states by default. Elements like buttons and links can feel "dead" without explicit CSS `:active` and `:hover` states, reducing user confidence during clicks.
**Action:** Always define explicit `:hover` and `:active` CSS pseudo-classes for all interactive elements in webviews to provide tactile visual feedback.
