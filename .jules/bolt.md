# Bolt Journal

## 2026-04-06 — Messages Filter Coalescing
**Where:** `src/components/Messages.tsx` (reorderMessagesInUI argument preparation)
**Symptom:** ~50ms allocation per scroll over 27,000+ items causing 100-173ms stop-the-world GC pauses.
**Root cause:** Three chained `.filter()` calls creating intermediate arrays of up to 27,000+ elements on every render loop triggered by scrolling.
**Resolution:** fixed - collapsed the three filter conditions into a single `for...of` loop and manual array push, completely avoiding intermediate array allocation.
**Next time:** Watch out for chained array operations (`.map`, `.filter`) in React render paths on unbound arrays. Replace with single-pass `for` loops for large arrays.
