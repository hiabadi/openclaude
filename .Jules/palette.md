## 2024-05-18 - Missing Interaction States in Webviews
**Learning:** HTML webviews in VS Code do not inherit native UI interaction states by default. This causes interactive elements like buttons and links to lack tactile feedback (hover and active states), making the UI feel unresponsive or "dead".
**Action:** When styling HTML webviews for the VS Code extension, explicitly define CSS `:active` and `:hover` states for all interactive elements to ensure clear visual feedback during interactions.
