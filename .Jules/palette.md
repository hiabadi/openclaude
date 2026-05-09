## 2024-03-21 - VS Code Webview Interactive States
**Learning:** When styling HTML webviews for the VS Code extension, explicitly defined CSS `:active` and `:hover` states are crucial for interactive elements (buttons, links). Webviews do not inherit native VS Code UI interaction states by default, which can lead to a lack of tactile feedback and a poorer UX.
**Action:** Always verify and manually add `:hover` and `:active` pseudo-classes for interactive elements in VS Code webviews to ensure a consistent and responsive user interface.
