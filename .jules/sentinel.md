## 2025-05-27 — Prevent Command Injection in Auth Refresh
**Class:** CWE-78 Command Injection
**Finding:** `child_process.exec` was used directly with user-configurable strings `awsAuthRefresh` and `gcpAuthRefresh`.
**Why it existed:** The commands are user-provided free-form strings configured in `.claude.json` which makes using safe array-based execution less straightforward.
**Action:** fixed
**Lesson:** To execute a user-configurable command string safely without spawning a vulnerable shell and without bringing in external dependencies like `shell-quote`, use `execaCommand` from the `execa` library. It automatically parses quoted arguments safely. Also, when relying on `execa` stream listeners (`refreshProc.stdout!.on`), always remember to pass `{ reject: false }` to avoid unhandled promise rejections crashing the application if the subprocess returns a non-zero exit code.
