## 2025-06-15 - Scribe Undocumented Variables
**Surface:** `docs/advanced-setup.md`
**Insight:** There were undocumented environment variables (`OPENCLAUDE_ENABLE_EXTENDED_KEYS`, `OPENCLAUDE_USE_READABLE_STDIN`, `OPENCLAUDE_DISABLE_EARLY_INPUT`) that were present in `.env.example` and the source code but not the main documentation.
**Constraint / convention:** Environment variables should be consistently documented across `.env.example` and `docs/advanced-setup.md`.
**Next time:** Periodically cross-reference `.env.example` keys with the Markdown documentation tables to catch drift.
