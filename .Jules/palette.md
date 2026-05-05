## 2025-02-18 - Missing tactile feedback in webview buttons
**Learning:** VS Code webviews do not inherit native VS Code UI interaction states (like `:hover` and `:active`) by default. Interactive elements like buttons and links can feel unresponsive if these states are not explicitly defined.
**Action:** When styling HTML webviews for the VS Code extension, explicitly define CSS `:active` and `:hover` states for interactive elements (buttons, links) to provide tactile feedback.
