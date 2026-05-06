## 2024-05-06 - VS Code Webview Interaction States
**Learning:** VS Code HTML webviews do not inherit native UI interaction states by default. When building webviews, elements like buttons and links lack the default tactile feedback (like hover and active states) that users expect in native applications or standard web pages.
**Action:** Always explicitly define CSS `:active` and `:hover` states for interactive elements (buttons, links, etc.) inside VS Code webviews to provide proper tactile feedback and improve user experience.
