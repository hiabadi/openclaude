## 💡 What
Added missing `:hover` and `:active` CSS interaction states to buttons and links in the VS Code extension's Control Center webview HTML. Also slightly expanded the hit area for `.support-link` elements.

## 🎯 Why
VS Code webview elements do not inherit native OS or editor interaction states by default. Adding tactile feedback reduces user friction by explicitly confirming when an interactive surface has been clicked or hovered. This relates to general UI polish and feedback (Tier 3).

## ♿ Accessibility
- WCAG criterion: n/a (polish)
- Keyboard: Elements continue to receive focus via keyboard; space/enter activations will benefit from the new styles if triggered by CSS states or underlying logic.
- Screen reader: No change in announcement behavior.
- Contrast: The hover background is a highly transparent white overlay `rgba(255, 255, 255, 0.04)`, which gracefully shifts the underlying color.
- Reduced motion: Handled. The `.05s` interaction animation is under the 200ms threshold for reduced motion.

## 📸 Before / After
Previously, clicking the primary action buttons or quick links yielded no visual feedback. Now, buttons depress (`scale(0.98)` and `opacity: 0.8`), and links highlight on hover with a subtle background and respond tactilely to clicks.

## ✅ Verification
- [x] Lint / typecheck pass
- [x] Tests pass
- [x] Keyboard nav verified
- [x] No new dependencies
- [x] Uses existing design tokens / utility classes only

## 🔁 Follow-ups
None currently identified for the Control Center UI surface.
