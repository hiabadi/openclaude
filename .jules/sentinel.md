## 2024-05-24 - [Command Injection in which.ts]
**Vulnerability:** Command injection vulnerability discovered in `whichNodeAsync` and `whichNodeSync` via `execa` with `shell: true` and `execSync_DEPRECATED`. Unsanitized user inputs could execute arbitrary code.
**Learning:** Shell evaluation was enabled to use system commands (`where.exe`, `which`), but direct execution via arrays is safer. The project's custom `execSync_DEPRECATED` is vulnerable to shell interpolation because it wraps `child_process.execSync`.
**Prevention:** Always use safe parameter passing as argument arrays (e.g., `execa('which', [command])` or `execFileSync('which', [command])`). Remove `shell: true` whenever parsing commands.
