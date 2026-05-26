
## 2024-05-26 - [Command Injection via execSync in Path Existence Check]
**Vulnerability:** The `checkPathExists` function in `src/utils/windowsPaths.ts` used `execSync_DEPRECATED('dir "' + path + '"')` to check if a file existed on Windows. This allowed critical command injection if an attacker supplied a malicious string like `"; malicious_command; dir "`.
**Learning:** Using shell execution functions (like `execSync` or `execa` with `shell: true`) to perform basic filesystem operations is highly dangerous and completely unnecessary, especially when standard Node.js filesystem APIs are available.
**Prevention:** Always use safe native Node APIs or project-specific abstractions (e.g., `getFsImplementation().existsSync(path)` from `src/utils/fsOperations.js`) instead of shell commands for filesystem checks. Never use `execSync` with untrusted input unless strictly necessary, and in such cases, avoid shell evaluation by using an array of arguments rather than a concatenated string.
