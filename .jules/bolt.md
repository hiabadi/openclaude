## 2024-05-29 — messages array iteration closures causing GC pressure
**Where:** src/utils/messages.ts (getToolResultIDs, filterUnresolvedToolUses, getSiblingToolUseIDs)
**Symptom:** High GC pressure and CPU overhead from temporary array allocations and closures during `filter`, `flatMap`, `map` combinations when iterating over large arrays of `messages` or `normalizedMessages`.
**Root cause:** Heavy use of functional array methods which allocate short-lived closure objects and temporary intermediate arrays to hold filtered or flattened results on a hot message processing path.
**Resolution:** Replaced with single-pass `for` loops that directly mutate Sets, dicts, or boolean flags, vastly avoiding temporary heap allocations.
**Next time:** Look for `array.filter(..).map(..).flatMap(..)` chains in heavily-used utility files dealing with `Message[]` or `NormalizedMessage[]` streams and flatten them to direct `for` loops.
