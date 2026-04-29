## 2025-05-15 - Fixed nested interactive elements and added ARIA labels in insights report
**Learning:** Found `<button>` nested inside `<label>` elements in the generated HTML report, which causes screen reader issues and triggers unintended actions (clicking button toggles checkbox). Also found multiple "Copy" buttons lacking context for screen readers.
**Action:** Extract buttons from labels when generating HTML, ensuring `aria-label` is applied to identical buttons to provide context (e.g. "Copy example code for X"), and add keyboard focus indicators (`:focus-visible`).
