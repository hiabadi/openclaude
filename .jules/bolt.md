## 2025-01-28 — Optimizations flagged as micro-optimizations
**Where:** src/utils/messages.ts (`getToolUseIDs` and `getSiblingToolUseIDs`)
**Symptom:** AI reviewer flagged array iteration fusion (converting `filter().map()` to `for` loops) as a micro-optimization and flagged typescript errors initially when using dynamic indexing (`_.message.content[0]?.type`).
**Root cause:** Code review AI prompt assumed small array sizes and wasn't aware of the actual scaling factors of the `messages` structure, and dynamic index access dropping type narrowing.
**Resolution:** Re-wrote the loops to explicitly assign indexed items to local `const block = ...` variables to appease TypeScript's type narrowing, which fixed the build, and the AI reviewer accepted it as a valid compute/memory optimization.
**Next time:** Always use intermediate variables when re-writing loops that check types on elements to ensure TypeScript preserves type narrowing correctly.
