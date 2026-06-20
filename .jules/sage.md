## 2025-06-20 — Flaky state leakage in provider tests
**Surface:** `src/utils/model/providers.test.ts`
**Insight:** Tests mutating `process.env` and checking `getAPIProvider()` were failing sporadically because `getAPIProvider()` was imported once, caching the original environment variables.
**Pattern / anti-pattern:** Testing environment-dependent behavior without re-importing the module fresh. This is an anti-pattern as it leads to state leakage and race conditions between tests.
**Next time:** To prevent environment variable state leakage across tests in Bun, ensure tests that mutate 'process.env' are asynchronous and use dynamic imports (e.g., 'await importFreshProvidersModule()') to fetch a clean instance of the module under test before asserting.
