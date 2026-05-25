## 2024-05-25 - [Reduce GC pressure in message arrays]
**Learning:** Chaining functional array methods like `.filter().flatMap().map()` over large arrays (like `messages` or `normalizedMessages` which can scale to 27,000+ items) creates unnecessary intermediate arrays, leading to high Garbage Collection (GC) pressure in this codebase.
**Action:** Use single-pass `for` loops instead of array method chaining for large, frequently-processed data structures to reduce GC overhead.
