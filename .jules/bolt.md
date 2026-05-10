## 2024-05-10 - Chained Array Methods in Messages Array
**Learning:** Found multiple instances where `.filter().flatMap().filter().map()` chains were used over `messages` array in `src/utils/messages.ts`, which can be computationally expensive and trigger significant GC pressure due to multiple intermediate array allocations.
**Action:** Replaced chained array methods with single-pass loops when parsing `messages` and `normalizedMessages` data arrays.
