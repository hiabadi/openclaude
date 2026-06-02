## YYYY-MM-DD — Stabilized flaky test order dependencies in model provider resolution

**Surface:** `src/utils/model/providers.test.ts`
**Insight:** Tests that verify behavior based on global environment variables (like `process.env.CLAUDE_CODE_USE_OPENAI`) can become flaky when the module under test caches or relies on those globals synchronously upon import.
**Pattern / anti-pattern:** Setting `process.env` *after* the module has been imported (e.g. testing `getAPIProvider()`) fails because the provider may have already evaluated the environment.
**Next time:** Ensure tests that mutate `process.env` are asynchronous and use dynamic imports (like `await importFreshProvidersModule()`) to fetch a clean, re-evaluated instance of the module before asserting.
