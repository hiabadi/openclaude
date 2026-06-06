## 2025-02-09 — Fixed command injection in awsAuthRefresh and gcpAuthRefresh
**Class:** CWE-78 (Command Injection)
**Finding:** Unsafe `child_process.exec` calls were used to execute user-configurable strings `awsAuthRefresh` and `gcpAuthRefresh`.
**Why it existed:** Legacy reliance on child_process for executing shell commands with strings, omitting safe argument escaping and instead directly invoking `/bin/sh -c`.
**Action:** fixed
**Lesson:** When migrating away from `child_process.exec` towards `execaCommand` to prevent injection, ensure `reject: false` is used if the previous system expected standard resolution on non-zero exit codes to mimic the `exec().on('close')` or `.on('data')` stream workflows without throwing unhandled promise rejections.
