## 2024-05-26 - VS Code Webview Interactive States
**Learning:** Webview UI in VS Code doesn't inherit the native desktop app's interaction states (like `:hover` and `:active`), which can make custom interactive elements feel dead or unresponsive.
**Action:** Always explicitly define CSS `:hover` and `:active` pseudo-classes for all custom buttons and links within webview HTML to provide necessary tactile feedback.
