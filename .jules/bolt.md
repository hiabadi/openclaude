## 2026-06-11 — Optimize getSiblingToolUseIDs
**Where:** src/utils/messages.ts (getSiblingToolUseIDs)
**Symptom:** Unnecessary array allocations due to chaining (`filter().flatMap().filter().map()`).
**Root cause:** Developer convenience choosing array methods over single-pass loops.
**Resolution:** fixed — Replaced with a nested `for` loop to avoid extra allocations and iterate linearly once. Added an explanatory `// perf:` comment.
**Next time:** Keep an eye out for chained array operations on large datasets (e.g., `messages` or `normalizedMessages`).
