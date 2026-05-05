## 2024-05-24 - Command Injection via `which` implementations
**Vulnerability:** Command injection vulnerability discovered in `whichNodeAsync` and `whichNodeSync` in `src/utils/which.ts`. The `command` variable was concatenated into a string and executed with `shell: true` (for `execa`) or via `execSync` (which uses a shell by default).
**Learning:** External unsanitized input passed directly to `shell: true` or `execSync` as string arguments can be used to execute arbitrary shell commands.
**Prevention:** Avoid `shell: true` with `execa`. Always pass user input or command targets as an array of arguments to `execa` or `execFileSync` to prevent the shell from interpreting metacharacters.
