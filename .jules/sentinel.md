## 2025-06-12 — Command Injection via shell:true in path lookup utils
**Class:** CWE-78 (Command Injection)
**Finding:** Command injection in `which.ts` when calling `execa` with `{ shell: true }` or `execSync_DEPRECATED` (which uses string concatenation).
**Why it existed:** Native `which` and `where.exe` commands accept a string parameter that was directly interpolated into the command string without escaping.
**Action:** fixed
**Lesson:** Always pass arguments as an array to `execa` and use `execFileSync` instead of `execSync`/`execSync_DEPRECATED` for synchronous execution to prevent shell expansion.
