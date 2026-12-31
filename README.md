# 🛡️ MCPShield Studio

**Browser-local static security auditor, secret redactor, hardened `.claude/settings.json` generator, and 4-IDE MCP config converter.**

- **Live Free Web Studio**: https://singguge-cpu.github.io/mcpshield-2027/
- **Free AI Coding Starter Kit (`$0+`)**: https://singguge.gumroad.com/l/claude-mcp-quickstart-2027
- **MCPShield Pro (`$19.99` one-time)**: https://singguge.gumroad.com/l/mcpshield-2027-pro

> 🇯🇵 **日本語ユーザーの方へ**
> - **無料 Web 版（日本語 UI 対応・完全ローカル診断）**：https://singguge-cpu.github.io/mcpshield-2027/?lang=ja （`.mcp.json` / `.claude/settings.json` を貼り付けて平文 API キー・未固定 `npx`・`enableAllProjectMcpServers` を即診断＆マスク）
> - **MCPShield Pro（`$19.99` 買い切り）**：全リポジトリ一括スキャン＆非破壊修正 `node mcpshield.mjs --fix`・単体テスト済 `PreToolUse` フック（`5/5` pass）・CI ゲート `--ci`・日本語チーム向けプロファイル同梱（[実機ログ](./docs/REPRO_AUDIT_DEMO.md)）：https://singguge.gumroad.com/l/mcpshield-2027-pro

---

## Reproducible Local CLI & `PreToolUse` Hook Test Log
Verbatim Node.js 22 execution output (`--ci` exit 1 → non-destructive `--fix` → `*.hardened.json` + `.env.mcp.example` → `node --test` 5/5 hook tests pass): **[docs/REPRO_AUDIT_DEMO.md](./docs/REPRO_AUDIT_DEMO.md)**.

## Detection Rules & Exact Scope (Zero Config Upload)
1. **Plaintext API Keys & DB Passwords** — Detects `sk-`, `ghp_`, `github_pat_`, `AIza`, `AKIA`, `xoxb-`, and inline database credentials in `.mcp.json` and replaces them with `${ENV_VAR}` placeholders + `.env.mcp.example`.
2. **Unpinned `npx -y` Packages** — Flags unpinned MCP package installs so you can pin exact versions.
3. **Filesystem Scope & Unencrypted Transport** — Flags root `/` or home `~` mounts and plain `http://` remote MCP endpoints.
4. **Untrusted PR `.mcp.json` Auto-Approval (`SHIELD-007`)** — Flags `enableAllProjectMcpServers: true` and wildcard `Bash(*)` permissions in `.claude/settings.json` (complementing soft `CLAUDE.md` rules with deterministic settings/hooks).
5. **Idle MCP Schema Token Overhead** — Estimates idle per-turn prompt bloat when many MCP servers load simultaneously.

### Trust, False Positives & Instant Uninstall
- **Inspectable Source**: Pro CLI (`mcpshield.mjs`) and `PreToolUse` hooks (`guard-bash-hook.mjs`, `guard-secrets-hook.mjs`) are plain unminified Node.js ESM files with zero npm dependencies and 5/5 local `node --test` cases.
- **False Positives**: Command patterns are plain arrays inside the hook file; comment out or narrow any rule for legitimate local workflows (e.g., staging scripts).
- **Disable / Uninstall**: Delete the `PreToolUse` entry from `.claude/settings.json` (and remove the hook script) — zero IDE binaries or global OS settings are modified.
- **Honest Security Boundary**: Static pattern checks and local hooks catch common accidental leaks and destructive shell commands; they complement — and cannot replace — OS container isolation, least-privilege IAM, and human code review.

---

## Free Web Studio vs. MCPShield Pro — Exact Workflow Difference

| Workflow Step | Free Web Studio (This Repo) | MCPShield Pro (`$19.99` One-Time) |
| :--- | :--- | :--- |
| **Audit Scope** | Manual paste of 1 JSON file in browser | `node mcpshield.mjs --fix` scans full repos & home dirs automatically |
| **Runtime Guard Hooks** | Static `.claude/settings.json` rules only | Tested `guard-bash-hook.mjs` & `guard-secrets-hook.mjs` (`node --test` 5/5 pass) |
| **CI / PR Enforcement** | Not included | `--ci` exit-1 gate + ready-to-drop GitHub Actions PR config-review workflow |
| **Team Profiles & Offline** | 1 generated config | 6 hardened profiles (Solo, Strict Team, Read-Only, Backend, Frontend, JP Team) + offline HTML |

---

## Honest Comparison: Free Alternatives vs. MCPShield Pro

| Approach | Best For | Key Trade-off |
| :--- | :--- | :--- |
| **Manual `.mcp.json` / `.claude/settings.json` Review** | Single-dev repos with 1–2 MCP servers | Easy to miss `enableAllProjectMcpServers: true`, unpinned `npx -y`, or IDE schema drift across PRs |
| **`gitleaks` / `trufflehog` (Free OSS)** | Catching committed secrets across entire Git history | Generic secret scanners — do not inspect MCP-specific risks (`SHIELD-007`, root mounts, 4-IDE config sync, or `PreToolUse` hooks) |
| **MCPShield Free Studio (This Repo, MIT)** | One-off browser check, secret redaction & 4-IDE conversion | Manual paste of 1 file; no repo-wide CLI, runtime `PreToolUse` hooks, or CI gate |
| **MCPShield Pro (`$19.99` One-Time)** | Repo-wide `--fix`/`--sync`/`--ci` checks + inspectable, unit-tested `PreToolUse` hooks (`guard-bash-hook.mjs`, `guard-secrets-hook.mjs`) | Pattern-based local guardrails — complements (never replaces) OS sandboxing, IAM, and human PR review |

## Companion Developer Tools (MAW Developer Tools)
- 🧩 **AgentRules Studio** (Safe multi-IDE rules sync CLI — `$6.99` launch): https://agent-rules-2027-977732096673.us-east1.run.app
- ⚡ **TokenGuard Studio** (Local AI coding log inspector & HTTP 429 budget cap — `$14.99` launch): https://singguge-cpu.github.io/tokenguard-2027/
- 💎 **Complete AI Engineering Suite (All 3 Pro Kits — `$39.99`)**: https://singguge.gumroad.com/l/ai-engineering-suite-2027

## License
MIT (Web Studio).
