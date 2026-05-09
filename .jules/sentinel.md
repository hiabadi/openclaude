
## $(date +%Y-%m-%d) - Command Injection Risk in Command Path Lookup
**Vulnerability:** Found multiple instances where the `which` and `where.exe` commands were executed using string interpolation in `execa` with `shell: true` and `execSync_DEPRECATED`.
**Learning:** This pattern exposes the application to command injection if the `command` variable contains shell metacharacters or spaces, which can be manipulated by malicious actors to execute arbitrary commands on the system.
**Prevention:** Always pass arguments as an array to `execa` and disable `shell: true`. Use `execFileSync` from the `child_process` module instead of `execSync` for synchronous execution to safely pass arguments as arrays.
