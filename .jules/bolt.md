## 2024-05-11 - Chained Array Operations Create High GC Pressure
**Learning:** Chaining array methods like `.filter().map()` or `.flatMap()` in utilities processing long chat histories (e.g., `messages.ts`) generates numerous short-lived intermediate arrays and tuples. For applications managing large dialogue structures, this becomes a noticeable source of garbage collection pressure.
**Action:** Replace functional array pipelines with single-pass `for...of` loops when iterating over large datasets or core messages arrays to minimize memory allocation overhead.
