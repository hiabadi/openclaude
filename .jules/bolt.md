## $(date +%Y-%m-%d) — Combine filter chains for Messages
**Where:** `src/components/Messages.tsx`
**Symptom:** ~50ms stop-the-world pauses on 1GB heap for large message arrays.
**Root cause:** Three chained `.filter` calls iterating 27,000+ items inside a `useMemo` that triggers on scroll, causing O(N*3) iterations and GC pressure from temporary arrays.
**Resolution:** fixed — Replaced `.filter().filter().filter()` with a single `for` loop that performs all conditions and pushes to a single array, reducing allocations by 2.
**Next time:** Scan other React components for chained array methods (`.filter`, `.map`, `.flatMap`) on potentially large collections and consolidate them into single-pass loops.
