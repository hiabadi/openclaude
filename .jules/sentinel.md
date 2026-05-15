## 2025-02-28 - Command Injection via shell execution tools

**Vulnerability:** Found insecure uses of `execSync_DEPRECATED` and `execa` with `shell: true` and interpolated user inputs in `src/utils/which.ts` and `src/utils/windowsPaths.ts`. Specifically, strings like \`where.exe \${command}\` were being executed with shell interpolation enabled.
**Learning:** Functions that perform cross-platform file and command resolution (`which`, `findExecutable`) are common targets for injection if user inputs are concatenated directly into strings and passed to tools that use `shell: true` or `execSync` instead of an explicit argument array.
**Prevention:** Avoid shell interpolation altogether. Use `node:child_process` `execFileSync` or `execa` with the `shell: false` flag and pass inputs as arrays of arguments, e.g., `execFileSync('where.exe', [command])`. Also, prefer native `fs` methods (like `fs.existsSync`) instead of executing shell commands (like `dir`) to verify file existence.
