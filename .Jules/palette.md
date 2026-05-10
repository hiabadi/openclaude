## 2025-02-12 - Missing Tactile Feedback in VS Code Webviews
**Learning:** VS Code webviews do not inherit native VS Code UI interaction states by default. Interactive elements can feel unresponsive or "dead" to users without explicit visual changes during interaction.
**Action:** Always explicitly define `:hover` and `:active` CSS states for all interactive elements (buttons, links) in webviews to provide immediate tactile feedback.
