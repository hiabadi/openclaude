## 2025-02-21 — Command Injection in windowsPaths and which
**Class:** CWE-78 Command Injection
**Finding:** `checkPathExists` and `findExecutable` in `windowsPaths.ts` and `which.ts` used `execSync_DEPRECATED` with user-supplied arguments interpolated into shell strings, which exposes the system to command injection.
**Why it existed:** The code mistakenly executed shell commands natively rather than using the Node `fs` abstractions and `execFileSync`.
**Action:** fixed
**Lesson:** Always replace `execSync` combined with shell concatenation with safe API calls like `fs.existsSync` and `execFileSync` passing arguments as an array, adding `// SECURITY: CWE-78 — <rationale>` comments.
