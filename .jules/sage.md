## 2026-05-30 — importFreshProvidersModule needed for process.env mutations in bun tests
**Surface:** `src/utils/model/providers.test.ts`
**Insight:** Tests that mutate `process.env` in Bun required `await importFreshProvidersModule()` dynamically loading the module to prevent state leakage and cross-test pollution.
**Pattern / anti-pattern:** Static imports inside tests mutating environment variables cause reference errors and flaky tests because Bun resolves the imports once and the environment state leaks.
**Next time:** To prevent environment variable state leakage across tests in Bun, ensure tests that mutate `process.env` are asynchronous and use dynamic imports (e.g., `await importFreshProvidersModule()`) to fetch a clean instance of the module under test before asserting.
