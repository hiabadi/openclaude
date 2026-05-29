## 2025-02-27 — Prevent Command Injection in Auth Refresh
**Class:** CWE-78 (Command Injection)
**Finding:** Found `exec(awsAuthRefresh)` and `exec(gcpAuthRefresh)` using `child_process.exec` on user-configurable command strings.
**Why it existed:** The code needed to execute user-defined auth commands and capture output. `exec` was probably chosen for its simplicity in handling command strings instead of splitting into argument arrays, but it passes the string directly to a shell which is vulnerable to injection.
**Action:** fixed
**Lesson:** Used `execaCommand` from the `execa` library with `{ reject: false }` to safely parse the command string into an array (respecting quotes) and execute without spawning a shell, preventing CWE-78 while preserving the required functionality. Always use `execaCommand` for user-configurable command strings instead of `child_process.exec`.
