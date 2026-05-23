## 2026-05-23 - Tactile Feedback in VS Code Webviews
**Learning:** Interactive elements in VS Code webviews (like buttons and links) do not inherit native VS Code UI interaction states by default, leading to missing tactile feedback on user interactions.
**Action:** Always explicitly define CSS `:hover` and `:active` states for custom interactive elements inside webviews to provide immediate tactile feedback.
