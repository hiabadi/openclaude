## 2026-06-14 — Flaky tests due to dynamic import state caching
**Surface:** `src/utils/model/providers.test.ts`
**Insight:** Tests asserting on state derived from `process.env` variables via a dynamically imported module can fail intermittently when `await` is omitted, because the tests might read cached state from a previous import instead of the fresh state evaluated after environment variable mutation.
**Pattern / anti-pattern:** Calling `importFreshProvidersModule()` without `await` and asserting on a previously loaded (or globally leaked) `getAPIProvider` function.
**Next time:** To prevent environment variable state leakage across tests in Bun, ensure tests that mutate `process.env` are asynchronous and use dynamic imports (e.g., `await importFreshProvidersModule()`) to fetch a clean instance of the module under test before asserting.
