## 2024-06-05 — Prevent command injection in AWS and GCP auth refresh scripts
**Class:** CWE-78 (OS Command Injection)
**Finding:** `exec` was used with a user-configurable string `awsAuthRefresh` and `gcpAuthRefresh` from settings or `~/.claude.json`.
**Why it existed:** The `exec` method directly executes commands with a shell, making it susceptible to shell metacharacter injection when using configurable settings or dynamically populated input.
**Action:** fixed
**Lesson:** Always use `execaCommand` instead of `child_process.exec` when running user-provided strings. Make sure to pass `{ reject: false }` to prevent unhandled promise rejections on non-zero exit codes if relying on stream event listeners (`stdout.on` or `.on('close')`).
