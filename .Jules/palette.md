## 2024-05-15 - VS Code Webview Interactive States
**Learning:** VS Code webviews do not inherit native VS Code UI interaction states by default. Relying solely on default HTML behaviors leads to a lack of tactile feedback.
**Action:** When styling HTML webviews for the VS Code extension, explicitly define CSS `:active` and `:hover` states for all interactive elements (buttons, links) to provide tactile feedback.
