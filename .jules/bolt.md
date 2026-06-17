## 2025-02-18 — toolResult loops
**Where:** `src/utils/messages.ts` (specifically `getToolResultIDs` and `getSiblingToolUseIDs`)
**Symptom:** Frequent array allocations (via `.flatMap().map()`) to extract boolean objects or sets in messaging hot-paths.
**Root cause:** Use of array `flatMap` and `Object.fromEntries` for simple transforms directly over `NormalizedMessage[]` arrays which causes high, non-trivial GC pressure.
**Resolution:** fixed — replaced chains with single-pass `for` loops.
**Next time:** Always use single-pass `for` loops for large message array iterations to minimize GC pressure.
