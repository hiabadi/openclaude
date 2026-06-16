## 2025-02-14 — Command Injection (CWE-78) via git bash path evaluation
**Class:** CWE-78 (Command Injection)
**Finding:** `checkPathExists` used `execSync_DEPRECATED('dir "' + path + '"')`. If an environment variable like `CLAUDE_CODE_GIT_BASH_PATH` was set to a malicious string, the shell execution would perform command injection because it evaluated the untrusted input directly inside quotes.
**Why it existed:** Native `dir` command execution was used instead of native node FS APIs on Windows to see if a file exists, perhaps because `findExecutable` later used `where.exe`, so the developer reached for another shell command.
**Action:** fixed
**Lesson:** Always use safe file abstraction layer `getFsImplementation().existsSync(path)` instead of executing commands like `dir` in shell to check if a file or directory exists.
