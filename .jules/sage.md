## 2025-02-10 — Test leakage with process.env and module caching
**Surface:** src/utils/model/providers.test.ts
**Insight:** Tests that synchronously modify `process.env` and expect standard module imports to reflect those changes will fail because Node/Bun caches module state upon first import.
**Pattern / anti-pattern:** Tests updating `process.env` without dynamically re-importing the target module.
**Next time:** To prevent environment variable state leakage across tests and ensure the updated variables are picked up, make the tests asynchronous and use dynamic imports (e.g., `await importFreshProvidersModule()`) to fetch a clean instance of the module before making assertions.
