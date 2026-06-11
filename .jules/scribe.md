## 2025-03-09 — Provider launch commands
**Surface:** README/advanced-setup docs
**Insight:** The `--provider atomic-chat` and `--provider codex` flags are documented but actually do not exist in the CLI's `VALID_PROVIDERS`. The codebase only supports them through the `bun run profile` wrapper scripts.
**Constraint / convention:** Scribe must only document `--provider` flags that explicitly exist in `src/utils/providerFlag.ts`. All other supported providers that are wrappers around OpenAI base URLs should instruct the user to use the `profile:init` commands.
**Next time:** Always double-check `src/utils/providerFlag.ts`'s `VALID_PROVIDERS` array before writing or verifying documentation that tells users to use `--provider <name>`.
