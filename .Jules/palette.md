## 2024-05-13 - VS Code Extension Webview Interaction States
**Learning:** When styling HTML webviews for the VS Code extension, explicitly define CSS `:active` states for interactive elements (buttons, links) to provide tactile feedback, as webviews do not inherit native VS Code UI interaction states by default.
**Action:** Adding `:active` and `:hover` states for interactive elements like `.action-button` and `.support-link` inside `renderControlCenterHtml` to ensure users get proper tactile feedback when clicking.
