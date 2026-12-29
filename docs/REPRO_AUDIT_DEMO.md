# Reproducible Local Audit, Non-Destructive `--fix`, and `PreToolUse` Hook Test Log

This is a **verbatim local execution log** (Node.js 22, zero npm dependencies) from `MCPShield Pro` (`mcpshield.mjs` + `guard-bash-hook.mjs`) running against a sample repository containing a vulnerable `.mcp.json` and `.claude/settings.json`.

## 1. CI Gate Scan on Vulnerable Configs (`node mcpshield.mjs --ci`)

```text
$ node mcpshield.mjs --ci
MCPShield scanned 2 config file(s). Findings: 6
[CRITICAL] SHIELD-001 (.mcp.json): Plaintext GitHub Token at $.mcpServers.github.env.GITHUB_PERSONAL_ACCESS_TOKEN
[HIGH] SHIELD-002 (.mcp.json): Unpinned npx package in server "github"
[HIGH] SHIELD-002 (.mcp.json): Unpinned npx package in server "fs"
[CRITICAL] SHIELD-003 (.mcp.json): Root/home filesystem mount ("/") in server "fs"
[CRITICAL] SHIELD-007 (.claude/settings.json): enableAllProjectMcpServers=true enables untrusted PR .mcp.json RCE
[CRITICAL] SHIELD-004 (.claude/settings.json): Wildcard Bash(*) or dangerouslySkipPermissions enabled
(exit code 1)
```

## 2. Non-Destructive Repo-Wide Auto-Hardening (`node mcpshield.mjs --fix`)

```text
$ node mcpshield.mjs --fix
Wrote hardened config -> .mcp.hardened.json
Wrote hardened config -> .claude/settings.hardened.json
Wrote placeholder env template -> .env.mcp.example
(exit code 0)
```

Resulting hardened artifacts (originals untouched until you inspect & swap):

- `.mcp.hardened.json`: redacts plaintext GitHub token to `${GITHUB_PERSONAL_ACCESS_TOKEN}`, strips `-y`, and scopes `/` mount to `./workspace`.
- `.claude/settings.hardened.json`: sets `"enableAllProjectMcpServers": false`, strips wildcard `"Bash(*)"`, and preserves safe allow entries (`"Read(src/**)"`).
- `.env.mcp.example`: `GITHUB_PERSONAL_ACCESS_TOKEN=replace_me`

## 3. Inspectable `PreToolUse` Hook Verification (`node --test guard-bash-hook.test.mjs`)

```text
$ node --test guard-bash-hook.test.mjs
TAP version 13
ok 1 - blocks rm -rf /
ok 2 - blocks curl | sh supply chain execution
ok 3 - blocks force push to main
ok 4 - blocks reading .env and ~/.ssh/id_rsa
ok 5 - allows safe developer commands and source reads
# tests 5
# pass 5
# fail 0
```

---

- **Free Browser-Local Auditor (Zero Upload)**: https://singguge-cpu.github.io/mcpshield-2027/
- **Free AI Coding Starter Kit (`$0+`)**: https://singguge.gumroad.com/l/claude-mcp-quickstart-2027
- **MCPShield Pro (`$19.99` one-time, zero subscription)**: https://singguge.gumroad.com/l/mcpshield-2027-pro
