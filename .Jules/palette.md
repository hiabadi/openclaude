## 2024-05-24 - Accessible Disabled Buttons
**Learning:** Using the native HTML `disabled` attribute on buttons removes them entirely from the tab sequence, which prevents screen reader users from accessing important contextual help text (like "Open a workspace folder to enable workspace-root launch") explaining *why* the button is disabled.
**Action:** Use `aria-disabled="true"` instead of `disabled` for buttons containing contextual help text or sub-labels, and manage the click ignoring and disabled styling (`[aria-disabled="true"]`) manually in JavaScript/CSS.
