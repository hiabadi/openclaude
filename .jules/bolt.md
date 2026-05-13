## 2026-05-13 - Optimize Array Iterations with Large Data Structures
**Learning:** Chaining functional array methods like `.filter().flatMap().filter().map()` over large arrays (like `messages` or `normalizedMessages` which often contain the full history of the context window) causes significant Garbage Collection (GC) overhead by creating multiple intermediate arrays.
**Action:** When iterating over large data structures such as arrays of messages, use single-pass `for` loops instead of chained array methods to avoid unnecessary memory allocation and reduce GC pressure.
