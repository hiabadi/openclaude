## 2026-05-29 — Documenting undocumented environment variables
**Surface:** README / setup docs
**Insight:** Some supported environment variables (like `GEMINI_MODEL` and `GEMINI_BASE_URL`) exist in the codebase but are missing from the documentation (Environment Variables table).
**Constraint / convention:** Variables must be cross-referenced against the `.env.example` or codebase (e.g. `src/utils/providerValidation.ts`, `src/commands/provider/provider.tsx`) before documenting.
**Next time:** Before concluding a documentation task, check if other similar configuration flags (e.g. for Vertex, Bedrock) are also absent from the setup guides.
