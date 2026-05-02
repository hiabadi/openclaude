## 2024-05-24 - Command Injection in `src/utils/which.ts`
**Vulnerability:** Command injection vulnerability identified in `whichNodeAsync` and `whichNodeSync` where user-supplied `command` was concatenated into shell commands with `shell: true` enabled using `execa` and `execSync`.
**Learning:** This exposes the application to remote code execution risks when resolving system paths using untrusted strings. The project relied on interpolated strings passed to shell-enabled exec commands.
**Prevention:** Always spawn system processes using non-shell executable and argument arrays. Ensure `shell: true` is not used unless absolutely necessary, and only with trusted string literals or sanitized input. Switched from deprecated `execSyncWrapper` to standard `execFileSync`.
