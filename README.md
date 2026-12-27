# 🛡️ MCPShield Studio 2027

**Browser-local static security auditor, secret redactor, hardened `.claude/settings.json` generator, and 4-IDE MCP config converter.**

- **Live Free Web Studio**: https://singguge-cpu.github.io/mcpshield-2027/
- **Free Developer Starter Kit (`$0+`)**: https://singguge.gumroad.com/l/claude-mcp-quickstart-2027
- **MCPShield 2027 Pro (`$19.99` one-time)**: https://singguge.gumroad.com/l/mcpshield-2027-pro

---

## What MCPShield Checks Locally (Zero Config Upload)
1. **Plaintext API Keys & DB Passwords** — Detects `sk-`, `ghp_`, `github_pat_`, `AIza`, `AKIA`, `xoxb-`, and inline database credentials in `.mcp.json` and replaces them with `${ENV_VAR}` placeholders + `.env.mcp.example`.
2. **Unpinned `npx -y` Packages** — Flags unpinned MCP package installs so you can pin exact package versions.
3. **Filesystem Scope & Unencrypted Transport** — Flags root `/` or home `~` mounts and plain `http://` remote MCP endpoints.
4. **Untrusted PR `.mcp.json` Auto-Approval (`SHIELD-007`)** — Flags `enableAllProjectMcpServers: true` and wildcard `Bash(*)` permissions in `.claude/settings.json`.
5. **Idle MCP Schema Token Overhead** — Estimates idle per-turn prompt bloat when too many MCP servers are loaded simultaneously.

> **Honest Security Scope**: Static config checks and local `PreToolUse` command-pattern hooks catch common accidental leaks and dangerous shell commands; they complement — and do not replace — OS container isolation, least-privilege IAM, and human code review.

---

## Free Web Studio vs. MCPShield Pro — Exact Workflow Difference

| Workflow Step | Free Web Studio (This Repo) | MCPShield 2027 Pro (`$19.99` One-Time) |
| :--- | :--- | :--- |
| **Audit Scope** | Manual paste of 1 JSON file in browser | `node mcpshield.mjs --fix` scans full repos & home dirs automatically |
| **Runtime Guard Hooks** | Static `.claude/settings.json` rules only | Tested `guard-bash-hook.mjs` & `guard-secrets-hook.mjs` (`node --test` 5/5 pass) |
| **CI / PR Enforcement** | Not included | `--ci` exit-1 gate + ready-to-drop GitHub Actions PR config-review workflow |
| **Team Profiles & Offline** | 1 generated config | 6 hardened profiles (Solo, Strict Team, Read-Only, Backend, Frontend, JP Team) + offline HTML |

## Companion Developer Tools
- 🧩 **AgentRules Studio 2027** (Multi-IDE `CLAUDE.md` / `AGENTS.md` / Cursor `.mdc` sync — `$6.99` launch): https://agent-rules-2027-977732096673.us-east1.run.app
- ⚡ **TokenGuard Studio 2027** (Verified Dec 27 official model cost simulator + HTTP 429 proxy — `$14.99` launch): https://singguge-cpu.github.io/tokenguard-2027/
- 💎 **Complete 2027 AI Engineering Suite (All 3 Pro Kits — `$39.99`)**: https://singguge.gumroad.com/l/ai-engineering-suite-2027

## License
MIT (Web Studio).
