## 2025-02-21 — Command Injection via `execSync_DEPRECATED` and `execa` in `which` utility
**Class:** CWE-78 (OS Command Injection)
**Finding:** Unsafe concatenation of arguments into shell commands (`where.exe ${command}` and `which ${command}`) within `src/utils/which.ts`.
**Why it existed:** Historical convenience using template literals in `execSync_DEPRECATED` wrapper and `execa` with `shell: true`.
**Action:** fixed
**Lesson:** Always pass user-configurable inputs as an array of arguments to execution functions (e.g., `execFileSync`, `execa`) rather than concatenating them into shell strings.
