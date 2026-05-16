## 2026-05-16 - Webview Interaction States
**Learning:** VS Code webviews do not automatically inherit native UI interaction states (like `:active` clicks or `:hover` highlights) for custom HTML elements. Without explicit CSS definitions for these pseudo-classes, buttons and links feel unresponsive and lack tactile feedback during interaction.
**Action:** When styling HTML webviews for VS Code extensions, always explicitly define CSS `:active` and `:hover` states for interactive elements (buttons, links) to provide visual feedback and make the interface feel responsive and native.
