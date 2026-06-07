## 2024-05-18 - Fix failing test in providers
## 2025-05-20 - Environment variable leakage from synchronous imports
**Surface:** `src/utils/model/providers.test.ts`
**Insight:** Some tests for checking API provider configuration were modifying `process.env` but failing because the `getAPIProvider` function was synchronously bound and did not reflect the new environment values.
**Pattern / anti-pattern:** Using statically imported functions to test logic that depends on `process.env` modifications after the initial import can result in stale closures.
**Next time:** To prevent state leakage and ensure functions read updated env values in tests, dynamically import the module (e.g., `const { getAPIProvider } = await importFreshProvidersModule()`) after modifying `process.env`.
