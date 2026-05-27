## 2025-05-27 — Discovered Optional Environment Variables
**Surface:** `docs/advanced-setup.md`
**Insight:** Found several tuning and optional configuration variables explicitly queried in the codebase (`CLAUDE_CODE_MAX_RETRIES`, `CLAUDE_CODE_UNATTENDED_RETRY`, `OPENCLAUDE_ENABLE_EXTENDED_KEYS`, `API_TIMEOUT_MS`, `CLAUDE_DEBUG`) that were missing from the Environment Variables table in the advanced setup guide but listed in `.env.example`.
**Constraint / convention:** All public configuration variables should be comprehensively documented in the setup guide.
**Next time:** Periodically audit `process.env` usage via `grep -rn "process.env." src/` to find and document hidden/newly-added environment configurations.
