## 2025-02-23 - Prevent Command Injection in `execa` and `child_process`
**Vulnerability:** Found `which` implementation using `shell: true` with `execa` and string-based execution in `execSync_DEPRECATED`. This exposed the application to severe Command Injection if unsanitized user inputs were passed into `command`.
**Learning:** Shell evaluation introduces dangerous vectors for command injection. In Node.js environment, `execa` and `execSync` evaluate strings via shell, while using arrays maps safely directly to the executable arguments.
**Prevention:** Always use array-based parameter invocation for execution functions (e.g. `execa('bin', [args])`, `execFileSync('bin', [args])`) and completely avoid using `{ shell: true }` when working with dynamic, unverified user input.
