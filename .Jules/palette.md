## 2025-05-24 - VS Code Webview Interactive States
**Learning:** HTML webviews inside VS Code extensions do not inherit native VS Code UI interaction states (like `:hover` and `:active` styling on buttons or links) by default, leading to flat and unresponsive-feeling interfaces.
**Action:** Always explicitly define CSS `:active` and `:hover` states for interactive elements in webview templates (with appropriate transform and background changes) to provide necessary tactile feedback, making the webview feel like a native part of the editor.
