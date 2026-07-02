## 2025-07-02 — Fix flaky test state leakage in providers.test.ts
**Surface:** `src/utils/model/providers.test.ts`
**Insight:** Tests were modifying `process.env` directly but failing to dynamically re-import the `providers.js` module in some cases, leading to assertions using old cached modules and thus old state. Tests must await `importFreshProvidersModule()` to pick up process.env changes in the module scope.
**Pattern / anti-pattern:** Direct manipulation of `process.env` without isolating module caches between tests, leading to `ReferenceError` when functions were not imported or cached state was read.
**Next time:** When changing `process.env` in tests meant to affect module-level initialization, always ensure the module is freshly imported or its state reset functions are called.
