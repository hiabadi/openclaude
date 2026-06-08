## 2024-06-08 — Test suite environment leak pattern
**Surface:** `src/utils/fastMode.test.ts`
**Insight:** Tests that modify `process.env` (e.g., `process.env.CLAUDE_CODE_DISABLE_FAST_MODE = '1'`) leak global state into subsequent tests if not explicitly cleaned up, causing downstream tests in the same file to fail or test the wrong logic branch.
**Pattern / anti-pattern:** Mutating `process.env` without cleanup in Bun test runners.
**Next time:** Always include `delete process.env.VAR_NAME` at the end of the test block or within an `afterEach` hook to ensure clean isolation.
