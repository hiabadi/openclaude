## 2023-10-27 - [Refresh Button Accessibility in Webviews]
**Learning:** Text-only auxiliary panel buttons (like "Refresh" in VS Code webviews) lack sufficient context for screen readers and tooltips without explicit `aria-label` and `title` attributes.
**Action:** Always add `aria-label` and `title` to auxiliary webview UI buttons to ensure clarity and improve the keyboard/assistive-device experience.
