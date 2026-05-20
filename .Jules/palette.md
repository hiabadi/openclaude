## 2025-02-14 - Webview Interaction States
**Learning:** HTML webviews inside the VS Code extension do not automatically inherit native VS Code UI interaction states (like click/active feedback). Elements must explicitly have `:active` and `:hover` CSS states defined to feel tactile.
**Action:** Always check for and add `:active` and `:hover` states to custom buttons and links within webviews, using subtle transforms (e.g., `translateY(1px)`) or opacity changes.
