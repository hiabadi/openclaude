## 2025-05-21 - Prevent Command Injection with execa/execSync

**Vulnerability:** Found `execa` calls interpolating user input (`command`) directly into shell command strings while using `shell: true`, which opens up critical command injection vulnerabilities.
**Learning:** `shell: true` and `execSync` run commands via an intermediary shell. Using string interpolation rather than explicitly separated parameter arrays passes unescaped input to the shell.
**Prevention:** Avoid `shell: true`. Always provide arguments as arrays when using `execa` or child processes (e.g. `execFileSync`), so the runtime correctly escapes them instead of allowing shell interpretation. Use wrappers like `execFileSync` over `execSync` which inherently evaluates via a shell.
