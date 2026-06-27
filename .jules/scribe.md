## 2026-06-27 - Native Gemini Provider Configuration Variables
**Surface:** README.md / docs/advanced-setup.md
**Insight:** The Gemini integration does not use the OPENAI wrapper variables. Native configuration uses `CLAUDE_CODE_USE_GEMINI`, `GEMINI_API_KEY`, and `GEMINI_MODEL`.
**Constraint / convention:** For the quickest start, explicitly state native configuration so users don't face API incompatibility with `OPENAI_BASE_URL` overrides.
**Next time:** Verify whether an integration acts natively or via a shim. If native, document its specific env var prefix (e.g. `GEMINI_` instead of `OPENAI_`).
