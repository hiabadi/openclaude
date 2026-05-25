## 2024-05-25 - Missing tactile feedback in VS Code Webviews
**Learning:** Webviews in VS Code do not inherit native VS Code UI interaction states (like `:hover` and `:active`) for custom HTML elements. Without explicit `:active` states, buttons feel unresponsive or dead during clicks.
**Action:** When styling HTML webviews for the VS Code extension, explicitly define CSS `:active` (e.g., `transform: scale(0.98)`) and `:hover` states for interactive elements (buttons, links) to provide tactile feedback and assure the user their click registered.
