## 2024-06-04 — Environment Leakage in dynamic module imports
**Surface:** `src/utils/model/providers.test.ts`
**Insight:** Tests that manipulate `process.env` and dynamically import a module under test using `importFreshProvidersModule()` can leak state to subsequent tests if they don't explicitly clean up `process.env`.
**Pattern / anti-pattern:** Anti-pattern: Mutating `process.env` in a test without correctly undoing *all* mutations (e.g. `delete process.env.ANTHROPIC_BASE_URL` or restoring from a backup) in the same test or in `afterEach`.
**Next time:** When writing or fixing tests that mutate `process.env` and use `importFreshProvidersModule()`, verify that the `afterEach` or environment reset function correctly handles the exact variables being modified.
