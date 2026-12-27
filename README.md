# 🛡️ MCPShield Studio 2027 — AI Coding Agent & MCP Security Auditor + 4-IDE Sync

![MCPShield Studio 2027 Cover](./cover.jpg)

A 100% browser-local security auditor, 1-click auto-hardener, and 4-IDE MCP config synchronizer for **Claude Code (`.mcp.json` / `.claude/settings.json`)**, **Cursor (`.cursor/mcp.json`)**, **VS Code (`.vscode/mcp.json`)**, and **Gemini CLI (`.gemini/settings.json`)**.

- 🌐 **Live Free Interactive Studio (Zero Upload, EN / 日本語 / 中文)**: https://singguge-cpu.github.io/mcpshield-2027/
- 🛡️ **MCPShield 2027 Pro DevSecOps Kit ($19.99 One-Time — Audit CLI + Tested `PreToolUse` Guard Hooks + GitHub Actions PR Gate + 6 Hardened Profiles)**: https://singguge.gumroad.com/l/mcpshield-2027-pro
- ⚡ **Pair with AgentRules 2027 Pro ($12.99)**: https://singguge.gumroad.com/l/agent-rules-2027-pro

## What MCPShield Catches Locally in 2 Seconds
1. **Plaintext API Keys & DB Passwords (`SHIELD-001`)** — `sk-`, `ghp_`, `github_pat_`, `AIza`, `xoxb-`, `AKIA`, `Bearer`, and raw Postgres/Redis credentials inside MCP JSON.
2. **Unpinned `npx -y` / `uvx` Supply-Chain Execution (`SHIELD-002`)** — Flags auto-executing latest registry packages without explicit version pins.
3. **Root / Home Filesystem Mounts (`SHIELD-003`)** — Flags `/`, `~`, `$HOME`, `C:\` exposing `~/.ssh`, `~/.aws`, and `.env` to prompt injection.
4. **PR `.mcp.json` Auto-Approval RCE Vector (`SHIELD-007`)** — Flags `enableAllProjectMcpServers: true` (CVE-2026 vector) and `Bash(*)` wildcards.
5. **Hidden Idle MCP Context Token Tax (`SHIELD-008`)** — Estimates how many unused tool-schema tokens your active MCP stack burns every single turn.

## 1-Click Auto-Fix & 4-IDE Sync
Click **1-Click Auto-Fix & Harden** to redact secrets into `${ENV_VAR}` placeholders, export `.env.mcp.example`, lock down filesystem scopes, and generate synchronized configs for Claude Code, Cursor, VS Code, and Gemini CLI simultaneously.

## License
MIT
