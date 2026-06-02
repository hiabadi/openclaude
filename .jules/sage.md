## 2025-02-04 — Environment state leak in bun tests
**Surface:** `src/utils/model/providers.test.ts`
**Insight:** Tests mutating `process.env` and importing the module under test using standard top-level imports cause state leakage and failures.
**Pattern / anti-pattern:** Top-level module import and caching causes the first evaluation of `process.env` to persist across tests.
**Next time:** To prevent environment variable state leakage across tests in Bun, ensure tests that mutate `process.env` are asynchronous and use dynamic imports (e.g., `await importFreshProvidersModule()`) to fetch a clean instance of the module under test before asserting.
