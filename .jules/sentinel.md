## 2025-05-20 - Fix Command Injection in windowsPaths.ts
**Vulnerability:** Command injection vulnerability via `execSync_DEPRECATED(\`dir "\${path}"\`, { stdio: 'pipe' })` in `checkPathExists` of `src/utils/windowsPaths.ts`. If an attacker can control the `path` or `CLAUDE_CODE_GIT_BASH_PATH` environment variable, they could execute arbitrary shell commands.
**Learning:** Checking if a path exists should never use the shell command `dir` via `execSync` because it exposes the application to command injection if the input path is attacker-controlled. Node's `fs` methods should be used instead.
**Prevention:** Use standard Node `fs.existsSync` (or equivalent like `fs.statSync` with error handling) for file existence checks to prevent command injection risks.
