## 2025-05-31 — Optimize `getToolResultIDs` and `getToolUseIDs` in `src/utils/messages.ts`
**Where:** `src/utils/messages.ts`
**Symptom:** `getToolResultIDs` uses `flatMap` and `getToolUseIDs` uses `.filter().map()` over `normalizedMessages`.
**Root cause:** Using chained functional array methods over large arrays like `normalizedMessages` causes unnecessary GC pressure.
**Resolution:** Re-wrote these functions to use a single-pass `for` loop.
**Next time:** Look for chained array methods over `normalizedMessages` or `messages` and convert them to `for` loops.
