## 2025-02-27 — Replace O(N) memory allocation with Regex test
**Where:** src/utils/debugFilter.ts
**Symptom:** Unnecessary O(N) string allocation when checking debug message categories using `toLowerCase().includes()`.
**Root cause:** Calling `toLowerCase()` on a large debug string allocates a new string in memory proportional to its length.
**Resolution:** Replaced with case-insensitive regular expression testing (`/pattern/i.test(message)`) to perform the same boolean check without the intermediate allocation, reducing GC pressure.
**Next time:** Look for `toLowerCase().includes` in hot paths (like log processing, message parsing) and replace them with regex tests `/.*/i.test()` to save memory allocations.
