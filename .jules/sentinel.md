## 2025-02-28 - [Command Injection in which.ts]
**Vulnerability:** Command injection vulnerability in `src/utils/which.ts` due to using string concatenation for system command paths with `execa(..., { shell: true })` and `execSync_DEPRECATED`.
**Learning:** `shell: true` alongside string concatenation of user-provided paths can lead to arbitrary code execution.
**Prevention:** Avoid `shell: true` and pass user inputs correctly in an array argument to subprocess execution functions such as `execa` or `execFileSync`.
