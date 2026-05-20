## 2026-05-20 - Array Chaining Optimization
**Learning:** In hot paths processing large `normalizedMessages` arrays, chaining functional array methods (`.filter().flatMap().map()`) causes massive garbage collection (GC) pressure due to intermediate array allocations.
**Action:** Always replace chained array operations on `normalizedMessages` with single-pass `for` loops in performance-critical sections.
