## 2024-06-25 — Dynamic module imports required for test isolation
**Surface:** `src/utils/model/providers.test.ts`
**Insight:** Tests mutating `process.env` and assessing functions exported from a module cause ReferenceErrors if the module isn't imported dynamically inside the test block. The global import evaluates early before the environment is mutated.
**Pattern / anti-pattern:** Global static imports for modules that cache or depend on `process.env` at evaluation time (anti-pattern).
**Next time:** Use dynamic imports (e.g., `const { getAPIProvider } = await importFreshProvidersModule()`) inside tests when verifying logic dependent on mutating environment variables.
