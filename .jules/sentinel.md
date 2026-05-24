## 2024-05-18 - [Command Injection via String-Based execution]
**Vulnerability:** Found `execa` with `shell: true` and `execSync_DEPRECATED` (wrapping `execSync`) using string interpolation for commands, making the `which` utility vulnerable to command injection.
**Learning:** Avoid `shell: true` with string commands. `execSync` intrinsically spawns a shell when passed a string argument in Node.js.
**Prevention:** Always use array-based arguments for child processes (`execa('command', ['arg1', 'arg2'])` or `execFileSync('command', ['arg1'])`) instead of strings to ensure the OS avoids shell evaluation. Remove `shell: true`.
