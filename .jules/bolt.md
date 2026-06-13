## 2024-06-13 — Messages.tsx filter chaining GC pressure
**Where:** src/components/Messages.tsx
**Symptom:** Array filter chaining causing ~50ms alloc per scroll, leading to high GC pressure and stop-the-world pauses (100-173ms) on large heaps (27k items).
**Root cause:** Three consecutive `.filter()` array methods mapped over a potentially huge array `compactAwareMessages`, generating intermediate arrays before sorting.
**Resolution:** fixed — Replaced `.filter().filter().filter()` with a single-pass `for` loop that tests conditions and pushes to a new `filteredMessages` array. This completely eliminated the intermediate array allocations.
**Next time:** Watch for functional method chaining on hot paths that iterate over unbounded or very large collections. Prefer single-pass loops or `reduce` over `.filter().map()` when performance matters.
