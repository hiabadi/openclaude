## 2024-05-17 - Webview Interactive States
**Learning:** VS Code webviews do not inherit native OS/VS Code UI interactive states (like `:hover` and `:active` styles on buttons/links) by default. Without them, users lack tactile visual feedback when interacting with custom UI elements in webviews.
**Action:** Explicitly define `:hover` and `:active` CSS pseudoclasses with appropriate background, transform (e.g. `translateY`), and transition properties for all custom interactive elements within webviews.
