## 2025-06-17 — Test Module State Leakage in Bun
**Surface:** `src/utils/model/providers.test.ts`
**Insight:** Tests that mutate `process.env` and rely on statically imported helper functions (like `getAPIProvider()`) that read from `process.env` fail because the static import has already resolved with the previous environment state.
**Pattern / anti-pattern:** Top-level static imports in tests that manipulate global process state.
**Next time:** To prevent environment variable state leakage across tests in Bun, ensure tests that mutate `process.env` are asynchronous and use dynamic imports (e.g., `await importFreshProvidersModule()`) to fetch a clean instance of the module under test before asserting.
