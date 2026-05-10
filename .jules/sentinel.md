## 2025-02-13 - [Command Injection in which utility]
**Vulnerability:** Found `execa` and `execSync` used with single string commands like \`where.exe ${command}\` and \`which ${command}\` which allow for command injection.
**Learning:** `shell: true` and string commands in process execution functions are vulnerable if the parameter comes from untrusted input.
**Prevention:** Pass arguments as an array to `execa` without `shell: true`, and use `execFileSync` over `execSync`.
