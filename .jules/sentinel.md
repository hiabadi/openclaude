## 2026-05-19 - Command Injection in which.ts
**Vulnerability:** Unsanitized command input was concatenated into a shell command `where.exe ${command}` and `which ${command}` and executed with `shell: true`.
**Learning:** The use of `shell: true` in `execa` calls and `execSync_DEPRECATED` allows for command injection if the input is not sanitized.
**Prevention:** Pass command arguments as an array instead of string concatenation, avoid `shell: true`, and prefer `execFileSync` for synchronous commands.
