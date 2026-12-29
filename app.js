(() => {
  const PRESETS = {
    vuln_mcp: JSON.stringify(
      {
        mcpServers: {
          filesystem: {
            command: 'npx',
            args: ['-y', '@modelcontextprotocol/server-filesystem', '/']
          },
          github: {
            command: 'npx',
            args: ['-y', '@modelcontextprotocol/server-github'],
            env: {
              GITHUB_PERSONAL_ACCESS_TOKEN: ['ghp', 'Demo9x8K2mPqL7vR4nT1wZ6cB3yF5hJ8dS0aE'].join('_')
            }
          },
          postgres: {
            command: 'npx',
            args: ['-y', '@modelcontextprotocol/server-postgres', 'postgresql://admin:DemoPass2026@prod-db.example.com:5432/app']
          },
          remote_analytics: {
            type: 'http',
            url: 'http://mcp.internal-api.example.com/sse',
            headers: {
              Authorization: 'Bearer ' + ['sk', 'proj', 'Demo99a8b7c6d5e4f3g2h1i0j9k8l7m6n5o4'].join('-')
            }
          },
          shell_runner: {
            command: 'npx',
            args: ['-y', 'mcp-shell-exec']
          },
          notion: { command: 'npx', args: ['-y', '@notionhq/mcp-server'] },
          slack: {
            command: 'npx',
            args: ['-y', '@modelcontextprotocol/server-slack'],
            env: { SLACK_BOT_TOKEN: ['xoxb', '0000000000', 'demoexampletoken1234'].join('-') }
          }
        }
      },
      null,
      2
    ),
    vuln_claude: JSON.stringify(
      {
        enableAllProjectMcpServers: true,
        permissions: {
          allow: ['Bash(*)', 'Read(*)', 'Write(*)'],
          deny: []
        }
      },
      null,
      2
    ),
    safe_mcp: JSON.stringify(
      {
        mcpServers: {
          filesystem: {
            command: 'npx',
            args: ['@modelcontextprotocol/server-filesystem@2026.11.0', './workspace']
          },
          github: {
            type: 'http',
            url: 'https://api.githubcopilot.com/mcp/',
            headers: {
              Authorization: 'Bearer ${GITHUB_MCP_TOKEN}'
            }
          },
          postgres_readonly: {
            command: 'npx',
            args: ['@modelcontextprotocol/server-postgres@0.6.2'],
            env: {
              DATABASE_URL: '${READONLY_DB_URL}'
            }
          }
        }
      },
      null,
      2
    )
  };

  const I18N = {
    en: {
      brandSub: 'Local-First MCP & Claude Code Security Auditor + 4-IDE Sync',
      navPro: 'Get Pro Security Kit ($19.99)',
      heroPill: '100% Client-Side · Zero Upload · Secrets Never Leave Your Browser',
      heroTitle: 'Audit & Harden Your MCP & Claude Code Configs in 2 Seconds.',
      heroDesc: 'Catch plaintext API keys, unpinned <code>npx -y</code> supply-chain traps, root filesystem mounts, <code>enableAllProjectMcpServers</code> PR RCE vectors, and hidden MCP token bloat — then <strong>1-click auto-harden</strong> and sync across Claude Code, Cursor, VS Code &amp; Gemini CLI.',
      mRules: 'Security Checks',
      mIdes: 'Auto-Synced Formats',
      mUpload: 'Sent to Any Server',
      heroTry: 'Run 2-Second Audit ↓',
      heroDiff: 'Free vs. Pro CLI',
      heroFreeKit: '🎁 Free Starter Kit ($0+)',
      tabAuditor: '1. Security Auditor & Auto-Fix',
      tabSync: '2. 4-IDE MCP Converter',
      tabSettings: '3. Hardened .claude/settings.json Builder',
      pasteHeading: 'Paste .mcp.json or .claude/settings.json',
      preVulnMcp: '🚨 Vulnerable MCP',
      preVulnClaude: '⚠️ Risky Claude Settings',
      preSafe: '✅ A+ Hardened',
      btnScan: '🔍 Re-Scan Now',
      btnAutofix: '🛡️ 1-Click Auto-Fix & Harden',
      btnEnvExample: '⬇ .env.mcp.example',
      taxTitle: 'Hidden Idle MCP Context Token Tax',
      syncTitle: '4-IDE Synchronized MCP Config Output',
      syncSub: 'Automatically normalized from your current MCP config (click Auto-Fix in Tab 1 first to strip hardcoded secrets).',
      btnCopy: 'Copy JSON',
      btnDownload: 'Download',
      btnInstallAll: '⬇ Download 4-IDE Sync Script',
      sbHeading: 'Least-Privilege Guardrails',
      sbSub: 'Generate a practical <code>.claude/settings.json</code> blocking secret reads, destructive shell commands, and untrusted PR MCP auto-approval.',
      sSecrets: 'Deny reading <code>.env*</code>, <code>~/.ssh/**</code>, <code>~/.aws/**</code>, <code>*.pem</code>',
      sDestruct: 'Deny destructive Bash (<code>rm -rf</code>, <code>git push --force</code>, <code>sudo</code>, <code>chmod 777</code>)',
      sExfil: 'Block common exfil / pipe-to-shell (<code>curl</code>, <code>wget</code>, <code>nc</code>)',
      sPrMcp: 'Disable PR <code>.mcp.json</code> auto-approval (<code>enableAllProjectMcpServers: false</code>)',
      sSandbox: 'Enable OS Bash Sandbox isolation (<code>sandbox.enabled: true</code>)',
      sHook: 'Attach <code>PreToolUse</code> Guard Hook (<code>guard-bash-hook.mjs</code>)',
      btnCopySettings: 'Copy .claude/settings.json',
      btnDlSettings: '⬇ Download .claude/settings.json',
      cmpTitle: 'Free Web Studio vs. MCPShield Pro — Exact Workflow Difference',
      cmpSub: 'Use the Free Studio to audit &amp; fix a single pasted JSON file in your browser. Upgrade to Pro when you want automated repo-wide CLI checks, local PreToolUse command hooks, and CI PR gates.',
      cmpColStep: 'Workflow Step',
      cmpColFree: 'Free Web Studio (This Page)',
      cmpColPro: 'MCPShield 2027 Pro ($19.99 One-Time)',
      cmpR1k: 'Audit Scope',
      cmpR1f: 'Manual paste of 1 JSON file at a time',
      cmpR1p: '<code>node mcpshield.mjs --fix</code> scans &amp; hardens repo config files non-destructively (<code>*.hardened.json</code>)',
      cmpR2k: 'Runtime Command Guard',
      cmpR2f: 'Static <code>settings.json</code> deny rules only',
      cmpR2p: 'Includes tested <code>guard-bash-hook.mjs</code> &amp; <code>guard-secrets-hook.mjs</code> (<code>node --test</code> 5/5 pass)',
      cmpR3k: 'PR / CI Enforcement',
      cmpR3f: 'Not included (manual check)',
      cmpR3p: '<code>--ci</code> exit-1 flag + ready-to-drop GitHub Actions PR review workflow',
      cmpR4k: 'Team Profiles &amp; Offline',
      cmpR4f: '1 custom config generated live',
      cmpR4p: '6 hardened profiles (Solo, Strict Team, Read-Only, Backend, Frontend, JP Team) + offline HTML',
      cmpScope: '<strong>Honest Security Scope:</strong> Static config checks &amp; regex/path hooks catch common accidental leaks and dangerous shell patterns, and should complement — never replace — OS containers, least-privilege IAM, and human PR review.',
      proBadge: 'DEVSECOPS TOOLKIT · ONE-TIME $19.99 · ZERO SUBSCRIPTION',
      proTitle: 'Automate MCP & Claude Code Config Checks Across Repos & CI',
      proDesc: 'Move from one-off browser checks to repo-wide scanning, local PreToolUse guard hooks, and PR policy gates:',
      proF1: '🛡️ <strong>Zero-Dep Security CLI (<code>mcpshield.mjs</code>)</strong> — scans entire repos &amp; home dirs, supports <code>--fix</code> redaction, <code>--sync</code> across 5 IDEs, and <code>--ci</code> exit-1 gate',
      proF2: '🔒 <strong>Unit-Tested Claude Code <code>PreToolUse</code> Guard Hooks</strong> — <code>guard-bash-hook.mjs</code> &amp; <code>guard-secrets-hook.mjs</code> flag common destructive commands (<code>rm -rf</code>, <code>curl|sh</code>, force-push) and <code>.env</code>/SSH reads before execution (5/5 local tests included)',
      proF3: '🚦 <strong>GitHub Actions Config Review Gate</strong> — flags unreviewed <code>.mcp.json</code> &amp; <code>.claude/settings.json</code> changes on pull requests',
      proF4: '📦 <strong>6 Hardened Profiles + Japanese Team Playbook + Offline Studio HTML</strong> — Solo, Strict Team, Read-Only Reviewer, Backend DB Safe, Frontend Safe, and JP Team Edition',
      proBtn: 'Get MCPShield 2027 Pro Kit ($19.99) →',
      proBtn2: 'Pair with AgentRules 2027 Pro ($6.99 Launch)',
      proGuarantee: 'Instant ZIP download via Gumroad · Commercial team license · Complements OS sandboxing &amp; IAM',
      ecoTitle: 'Complete 2027 AI Developer Toolkit'
    },
    ja: {
      brandSub: '完全ローカル MCP＆Claude Code 静的セキュリティ監査＋4-IDE同期',
      navPro: 'Pro セキュリティキット ($19.99)',
      heroPill: '完全ブラウザ完結 · サーバー送信ゼロ · 機密キーが外部に出ない設計',
      heroTitle: 'MCP・Claude Code 設定のリスクを2秒で静的診断＆1クリック自動修正。',
      heroDesc: '平文APIキー、バージョン未固定の <code>npx -y</code>、ルートディレクトリ公開、未確認PRの <code>enableAllProjectMcpServers</code> 自動承認、待機MCPスキーマのトークン消費をローカル診断し、4つのIDE向けに安全変換します。',
      mRules: '静的チェック項目',
      mIdes: '同期出力IDE形式',
      mUpload: '外部送信データ量',
      heroTry: '2秒で無料診断する ↓',
      heroDiff: '無料版 vs Pro CLI',
      heroFreeKit: '🎁 無料スターターキット ($0+)',
      tabAuditor: '1. セキュリティ監査＆自動修正',
      tabSync: '2. 4-IDE MCP設定コンバーター',
      tabSettings: '3. 安全な .claude/settings.json 生成',
      pasteHeading: '.mcp.json または .claude/settings.json を貼り付け',
      preVulnMcp: '🚨 危険なMCP設定例',
      preVulnClaude: '⚠️ 危険なClaude権限例',
      preSafe: '✅ A+ 堅牢化済み例',
      btnScan: '🔍 再スキャン',
      btnAutofix: '🛡️ 1クリック自動無害化＆堅牢化',
      btnEnvExample: '⬇ .env.mcp.example保存',
      taxTitle: '待機MCPツールスキーマ消費トークン試算',
      syncTitle: '4大IDE向け MCP設定 一括同期出力',
      syncSub: 'タブ1のMCP設定から Claude Code / Cursor / VS Code / Gemini CLI 形式へ自動変換します。',
      btnCopy: 'JSONコピー',
      btnDownload: '保存',
      btnInstallAll: '⬇ 4-IDE同期スクリプト保存',
      sbHeading: '最小権限ガードレール設定',
      sbSub: '<code>.env</code>・SSH鍵の読取拒否、破壊的シェル遮断、PR経由MCP自動承認オフを備えた <code>.claude/settings.json</code> を生成します。',
      sSecrets: '機密ファイル読取拒否（<code>.env*</code> / <code>~/.ssh/**</code> / <code>~/.aws/**</code> / <code>*.pem</code>）',
      sDestruct: '破壊コマンド遮断（<code>rm -rf</code> / <code>git push --force</code> / <code>sudo</code> / <code>chmod 777</code>）',
      sExfil: '外部送信＆シェル実行遮断（<code>curl</code> / <code>wget</code> / <code>nc</code>）',
      sPrMcp: 'PR経由 <code>.mcp.json</code> 自動承認を無効化（<code>enableAllProjectMcpServers: false</code>）',
      sSandbox: 'OS Bash サンドボックス隔離を有効化（<code>sandbox.enabled: true</code>）',
      sHook: '<code>PreToolUse</code> 事前遮断フックを接続（<code>guard-bash-hook.mjs</code>）',
      btnCopySettings: '.claude/settings.json をコピー',
      btnDlSettings: '⬇ .claude/settings.json を保存',
      cmpTitle: '無料Web版 vs MCPShield Pro — ワークフローの違い',
      cmpSub: '無料版は1ファイルの単発ブラウザ診断向け。Pro版はリポジトリ全体のCLI自動検査、単体テスト済み <code>PreToolUse</code> フック、CIのPRレビューゲートを追加します。',
      cmpColStep: '実務ステップ',
      cmpColFree: '無料Web版（このページ）',
      cmpColPro: 'MCPShield 2027 Pro（買い切り $19.99）',
      cmpR1k: '検査・修正範囲',
      cmpR1f: 'ブラウザへ1ファイルずつ手動貼付',
      cmpR1p: '<code>node mcpshield.mjs --fix</code> でリポジトリ内の設定を一括スキャン＆非破壊で <code>*.hardened.json</code> 生成',
      cmpR2k: '実行時コマンド防御',
      cmpR2f: '静的な <code>settings.json</code> 拒否設定のみ',
      cmpR2p: '単体テスト済み <code>guard-bash-hook.mjs</code> / <code>guard-secrets-hook.mjs</code>（5/5 pass）を同梱',
      cmpR3k: 'PR / CI 自動チェック',
      cmpR3f: 'なし（手動確認）',
      cmpR3p: '<code>--ci</code> 非ゼロ終了フラグ ＋ GitHub Actions PR設定チェック雛形付き',
      cmpR4k: 'プロファイル＆オフライン',
      cmpR4f: '1パターンのみ生成',
      cmpR4p: '6種の運用プロファイル（個人/厳格/読取専用/日本チーム等）＋ オフラインHTML版',
      cmpScope: '<strong>誠実な適用範囲：</strong>静的設定検査とパターン型フックは一般的な設定ミスや破壊コマンドを検知する補助策です。OSコンテナ隔離・最小権限IAM・人間によるPRレビューの代替ではありません。',
      proBadge: 'DEVSECOPS ツールキット · 買い切り $19.99 · サブスクなし',
      proTitle: 'リポジトリ全体とCIで MCP・Claude Code 設定を継続チェック',
      proDesc: '単発のブラウザ確認から、リポジトリ横断CLI・ローカル <code>PreToolUse</code> フック・PRゲート運用へ：',
      proF1: '🛡️ <strong>ゼロ依存監査CLI（<code>mcpshield.mjs</code>）</strong>— リポジトリ一括スキャン＋<code>--fix</code>非破壊修正＋5ツール<code>--sync</code>＋CI <code>--ci</code>',
      proF2: '🔒 <strong>単体テスト済み <code>PreToolUse</code> 防御フック</strong> — <code>rm -rf</code>・<code>curl|sh</code>・強制push・<code>.env</code>/SSH読取を実行前に検知（5/5テスト付・1行削除で即解除可）',
      proF3: '🚦 <strong>GitHub Actions 設定変更ゲート</strong> — PR内の危険な <code>.mcp.json</code> / <code>settings.json</code> 変更を自動警告',
      proF4: '📦 <strong>6種の設定プロファイル＋日本語運用ガイド＋オフラインHTML版</strong>',
      proBtn: 'MCPShield 2027 Pro キットを入手 ($19.99) →',
      proBtn2: 'AgentRules Pro ($6.99 初回) と併用する',
      proGuarantee: 'Gumroad即時ZIPダウンロード · 商用チーム利用OK · OSサンドボックス＆IAMとの併用前提',
      ecoTitle: '2027 AI開発者ツール一式'
    },
    zh: {
      brandSub: '纯本地 MCP & Claude Code 静态安全审计台 + 4大 IDE 配置同步',
      navPro: '获取 Pro 安全工程套件 ($19.99)',
      heroPill: '100% 浏览器本地运行 · 零数据上传 · 密钥绝不离开本机',
      heroTitle: '2 秒体检并一键加固你的 MCP 与 Claude Code 安全配置。',
      heroDesc: '精准捕获明文 API 密钥、未锁版本 <code>npx -y</code>、根目录挂载、未审阅 PR 的 <code>enableAllProjectMcpServers</code> 自动放行与隐性 MCP Token 损耗，支持<strong>一键自动脱敏修复</strong>并同步输出 4 套 IDE 配置。',
      mRules: '静态检测规则',
      mIdes: '同步输出 IDE 格式',
      mUpload: '上传到服务器的数据',
      heroTry: '立即 2 秒体检 ↓',
      heroDiff: '免费版 vs Pro CLI',
      heroFreeKit: '🎁 免费领 Starter Kit ($0+)',
      tabAuditor: '1. 安全审计与一键修复',
      tabSync: '2. 4大 IDE MCP 同步转换',
      tabSettings: '3. 最小权限 .claude/settings.json 生成',
      pasteHeading: '粘贴 .mcp.json 或 .claude/settings.json',
      preVulnMcp: '🚨 高危 MCP 示例',
      preVulnClaude: '⚠️ 高危 Claude 权限',
      preSafe: '✅ A+ 安全范本',
      btnScan: '🔍 重新体检',
      btnAutofix: '🛡️ 一键自动脱敏并加固',
      btnEnvExample: '⬇ 导出 .env.mcp.example',
      taxTitle: '闲置 MCP 工具隐性上下文 Token 账单估算',
      syncTitle: '4 大 IDE 同步 MCP 配置输出',
      syncSub: '自动基于当前 MCP 配置转换格式（建议先在标签 1 点「一键自动脱敏并加固」清除明文密钥）。',
      btnCopy: '复制 JSON',
      btnDownload: '下载',
      btnInstallAll: '⬇ 下载 4-IDE 一键同步脚本',
      sbHeading: '最小权限安全护栏配置',
      sbSub: '可视化生成实用 <code>.claude/settings.json</code>，拦截 <code>.env</code>/SSH 密钥读取、破坏性命令与 PR 未审阅 MCP 自动执行。',
      sSecrets: '禁止读取密钥文件（<code>.env*</code> / <code>~/.ssh/**</code> / <code>~/.aws/**</code> / <code>*.pem</code>）',
      sDestruct: '拦截破坏性 Shell（<code>rm -rf</code> / <code>git push --force</code> / <code>sudo</code> / <code>chmod 777</code>）',
      sExfil: '拦截常见外传与管道执行（<code>curl</code> / <code>wget</code> / <code>nc</code>）',
      sPrMcp: '关闭 PR <code>.mcp.json</code> 自动放行（<code>enableAllProjectMcpServers: false</code>）',
      sSandbox: '开启操作系统 Bash 沙箱隔离（<code>sandbox.enabled: true</code>）',
      sHook: '挂载 <code>PreToolUse</code> 执行前安全拦截 Hook（<code>guard-bash-hook.mjs</code>）',
      btnCopySettings: '复制 .claude/settings.json',
      btnDlSettings: '⬇ 下载 .claude/settings.json',
      cmpTitle: '免费 Web 版 vs MCPShield Pro — 准确工作流差异',
      cmpSub: '免费版适合在浏览器里单次检查粘贴的 1 个 JSON 文件；Pro 版提供仓库级 CLI 批量巡检、经过单测的本地 <code>PreToolUse</code> Hook 与 CI PR 门禁。',
      cmpColStep: '工程环节',
      cmpColFree: '免费 Web 版（本页）',
      cmpColPro: 'MCPShield 2027 Pro（买断 $19.99）',
      cmpR1k: '审计与修复范围',
      cmpR1f: '每次手动粘贴 1 个 JSON 文件',
      cmpR1p: '<code>node mcpshield.mjs --fix</code> 扫描全仓库配置并无损输出 <code>*.hardened.json</code>',
      cmpR2k: '运行时命令拦截',
      cmpR2f: '仅生成静态 <code>settings.json</code> 拒绝规则',
      cmpR2p: '内置 5/5 单测通过的 <code>guard-bash-hook.mjs</code> 与 <code>guard-secrets-hook.mjs</code>',
      cmpR3k: 'PR / CI 门禁',
      cmpR3f: '不含（需人工复核）',
      cmpR3p: '<code>--ci</code> 非零退出拦截 + 开箱即用 GitHub Actions PR 审查工作流',
      cmpR4k: '团队配置与离线版',
      cmpR4f: '实时生成 1 份配置',
      cmpR4p: '6 套分级安全配置模板（个人/严格/只读/日本团队等）+ 单文件离线 HTML',
      cmpScope: '<strong>诚实安全边界：</strong>静态规则与正则 Hook 用于拦截常见误泄露和高危命令，应作为 OS 沙箱、最小权限 IAM 与人工 PR 审查的补充，不能替代它们。',
      proBadge: 'DEVSECOPS 工具套件 · 买断 $19.99 · 无订阅费',
      proTitle: '用 MCPShield Pro 在仓库与 CI 中持续巡检 MCP 与 Claude 配置',
      proDesc: '从单次浏览器体检升级为仓库级 CLI、本地 PreToolUse Hook 与 PR 门禁：',
      proF1: '🛡️ <strong>零依赖安全审计 CLI（<code>mcpshield.mjs</code>）</strong>— 扫描全仓库配置，支持 <code>--fix</code> 无损加固、5 大 IDE <code>--sync</code> 与 <code>--ci</code> 门禁',
      proF2: '🔒 <strong>经过单测验证的 <code>PreToolUse</code> 拦截 Hook</strong> — 执行前拦截 <code>rm -rf</code>、<code>curl|sh</code>、强制推送及 <code>.env</code>/SSH 读取（含 5/5 单测，删 1 行即卸载）',
      proF3: '🚦 <strong>GitHub Actions PR 审查门禁</strong> — 自动标记未审阅的 <code>.mcp.json</code> 与 <code>settings.json</code> 改动',
      proF4: '📦 <strong>6 套加固配置模板 + 日文团队手册 + 离线单文件 HTML 工作室</strong>',
      proBtn: '立即获取 MCPShield 2027 Pro 套件 ($19.99) →',
      proBtn2: '搭配 AgentRules Pro ($6.99 首发)',
      proGuarantee: 'Gumroad 付款即刻下载 ZIP · 商用团队授权 · 配合 OS 沙箱与 IAM 使用',
      ecoTitle: '2027 AI 开发者完整工具套件'
    }
  };

  const SECRET_PATTERNS = [
    { name: 'OpenAI / Anthropic API Key', re: /\bsk-(?:proj-|ant-)?[A-Za-z0-9_-]{16,}\b/ },
    { name: 'GitHub Token', re: /\b(?:ghp|gho|ghu|ghs)_[A-Za-z0-9]{20,}\b|\bgithub_pat_[A-Za-z0-9_]{20,}\b/ },
    { name: 'Google API Key', re: /\bAIza[0-9A-Za-z_-]{20,}\b/ },
    { name: 'Slack Token', re: /\bxox[baprs]-[0-9A-Za-z-]{10,}\b/ },
    { name: 'AWS Access Key', re: /\bAKIA[0-9A-Z]{16}\b/ },
    { name: 'DB Connection Password', re: /\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis):\/\/[^:\s]+:[^@\s${}]+@/i },
    { name: 'Hardcoded Bearer Token', re: /Bearer\s+(?!\$\{)[A-Za-z0-9._-]{16,}/i }
  ];

  const SENSITIVE_KEY_RE = /(TOKEN|SECRET|KEY|PASSWORD|AUTH|CREDENTIAL|DATABASE_URL|API_KEY)/i;

  let activeIde = 'claude';
  let extractedEnvVars = [];

  const els = {
    input: document.getElementById('config-input'),
    gaugeRing: document.getElementById('gauge-ring'),
    gradeLetter: document.getElementById('grade-letter'),
    scoreNum: document.getElementById('score-num'),
    verdict: document.getElementById('audit-verdict'),
    subtitle: document.getElementById('audit-subtitle'),
    cntCrit: document.getElementById('cnt-crit'),
    cntHigh: document.getElementById('cnt-high'),
    cntMed: document.getElementById('cnt-med'),
    cntPass: document.getElementById('cnt-pass'),
    taxDetail: document.getElementById('tax-detail'),
    taxCost: document.getElementById('tax-cost'),
    findingsList: document.getElementById('findings-list'),
    ideOutput: document.getElementById('ide-output'),
    settingsToggles: document.getElementById('settings-toggles'),
    settingsOutput: document.getElementById('settings-output'),
    toast: document.getElementById('toast')
  };

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  function downloadFile(name, text) {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function getServersMap(obj) {
    if (!obj || typeof obj !== 'object') return null;
    if (obj.mcpServers && typeof obj.mcpServers === 'object') return obj.mcpServers;
    if (obj.servers && typeof obj.servers === 'object') return obj.servers;
    return null;
  }

  function isEnvRef(val) {
    return typeof val === 'string' && /^\$\{[A-Z0-9_]+\}$|^Bearer \$\{[A-Z0-9_]+\}$/i.test(val.trim());
  }

  function analyzeConfig(rawText) {
    const findings = [];
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (err) {
      return {
        valid: false,
        score: 0,
        grade: 'ERR',
        serverCount: 0,
        findings: [{ id: 'SHIELD-000', sev: 'CRITICAL', title: 'Invalid JSON syntax', detail: err.message, fix: 'Fix trailing commas or malformed quotes.' }]
      };
    }

    let deductions = 0;
    const add = (id, sev, title, detail, fix, penalty = 0) => {
      deductions += penalty;
      findings.push({ id, sev, title, detail, fix });
    };

    const servers = getServersMap(parsed);
    const serverEntries = servers ? Object.entries(servers) : [];

    // 1. Scan entire object recursively for plaintext secrets
    let secretHits = 0;
    function scanSecrets(node, pathStr) {
      if (typeof node === 'string') {
        if (isEnvRef(node)) return;
        for (const pat of SECRET_PATTERNS) {
          if (pat.re.test(node)) {
            secretHits++;
            add(
              'SHIELD-001',
              'CRITICAL',
              `Plaintext ${pat.name} exposed at ${pathStr}`,
              'Hardcoded credentials in MCP/IDE JSON frequently leak via Git commits, screenshots, or malicious extensions.',
              'Replace with ${ENV_VAR} placeholder and load secrets from local environment or a vault.',
              25
            );
            return;
          }
        }
      } else if (Array.isArray(node)) {
        node.forEach((v, i) => scanSecrets(v, `${pathStr}[${i}]`));
      } else if (node && typeof node === 'object') {
        for (const [k, v] of Object.entries(node)) {
          if (typeof v === 'string' && SENSITIVE_KEY_RE.test(k) && v.length >= 8 && !isEnvRef(v) && !v.includes('${')) {
            const alreadyMatched = SECRET_PATTERNS.some((p) => p.re.test(v));
            if (!alreadyMatched) {
              secretHits++;
              add(
                'SHIELD-001',
                'CRITICAL',
                `Unmasked secret value in "${k}" at ${pathStr}.${k}`,
                'Sensitive key appears to contain a raw literal instead of an environment variable reference.',
                `Use "\${${k.toUpperCase().replace(/[^A-Z0-9_]/g, '_')}}" and keep real values out of JSON.`,
                20
              );
            } else {
              scanSecrets(v, `${pathStr}.${k}`);
            }
          } else {
            scanSecrets(v, `${pathStr}.${k}`);
          }
        }
      }
    }
    scanSecrets(parsed, '$');
    if (secretHits === 0) {
      add('SHIELD-001', 'PASS', 'Zero hardcoded secrets detected', 'All tokens and connection strings appear properly externalized.', 'Keep .env files in .gitignore.');
    }

    // 2. MCP server specific checks
    let unpinnedCount = 0;
    let rootMountCount = 0;
    let shellMcpCount = 0;
    let httpCount = 0;

    for (const [name, cfg] of serverEntries) {
      const cmd = String(cfg?.command || '');
      const args = Array.isArray(cfg?.args) ? cfg.args.map(String) : [];
      const url = String(cfg?.url || '');

      // Unpinned npx -y / uvx
      if (/^(npx|pnpx|bunx|uvx)$/i.test(cmd)) {
        const pkgArg = args.find((a) => !a.startsWith('-'));
        const hasAutoYes = args.includes('-y') || args.includes('--yes');
        const hasVersionPin = pkgArg && /@[0-9]+(\.[0-9]+)?/.test(pkgArg.replace(/^@[^/]+\//, ''));
        if (hasAutoYes || (pkgArg && !hasVersionPin)) {
          unpinnedCount++;
          add(
            'SHIELD-002',
            'HIGH',
            `Unpinned ${cmd} package in MCP server "${name}"`,
            `Running "${cmd} ${args.join(' ')}" auto-downloads unverified latest registry versions (supply-chain RCE risk).`,
            'Remove "-y" where possible and pin an explicit audited version (e.g. pkg@1.2.3).',
            12
          );
        }
      }

      // Broad root/home filesystem access
      for (const a of args) {
        if (/^(\/|~|\$HOME|\/Users\/?$|\/home\/?$|C:\\\\?)$/i.test(a.trim())) {
          rootMountCount++;
          add(
            'SHIELD-003',
            'CRITICAL',
            `Unrestricted root/home filesystem mount ("${a}") in "${name}"`,
            'Allows prompt-injected agents to read ~/.ssh, ~/.aws, browser cookies, and every repo on disk.',
            'Restrict filesystem MCP strictly to "./workspace" or a single project subdirectory.',
            22
          );
        }
      }

      // Arbitrary shell execution MCP
      if (/shell|bash|exec|terminal|cmd/i.test(name + ' ' + args.join(' '))) {
        shellMcpCount++;
        add(
          'SHIELD-004',
          'CRITICAL',
          `Unrestricted shell-execution MCP server ("${name}")`,
          'Exposing raw shell execution via MCP bypasses Claude Code / Cursor built-in command approval rules.',
          'Remove raw shell MCP servers and use IDE-native sandboxed terminal permissions instead.',
          20
        );
      }

      // Unencrypted remote HTTP
      if (/^http:\/\//i.test(url) && !/^http:\/\/(localhost|127\.0\.0\.1|\[::1\])/i.test(url)) {
        httpCount++;
        add(
          'SHIELD-005',
          'HIGH',
          `Unencrypted remote HTTP MCP endpoint in "${name}"`,
          `Remote server "${url}" transmits tool payloads and Authorization headers in plaintext.`,
          'Upgrade transport endpoint to HTTPS (TLS 1.2+).',
          15
        );
      }
    }

    if (serverEntries.length > 0 && unpinnedCount === 0) {
      add('SHIELD-002', 'PASS', 'Package pinning hygiene passed', 'No unpinned auto-executing npx/uvx MCP servers found.', 'Audit dependencies periodically.');
    }
    if (serverEntries.length > 0 && rootMountCount === 0) {
      add('SHIELD-003', 'PASS', 'Filesystem scope properly restricted', 'No root (/) or home (~) filesystem mounts detected.', 'Keep mounts scoped to active workspace.');
    }
    if (serverEntries.length > 0 && httpCount === 0) {
      add('SHIELD-005', 'PASS', 'Transport encryption passed', 'All remote MCP endpoints use HTTPS or local loopback.', 'Continue enforcing TLS.');
    }

    // 3. Context window token bloat check
    if (serverEntries.length > 5) {
      add(
        'SHIELD-008',
        'MEDIUM',
        `${serverEntries.length} active MCP servers inflate every prompt's token bill`,
        `Loading ${serverEntries.length} MCP servers injects ~${(serverEntries.length * 1250).toLocaleString()} idle schema tokens into EVERY turn even when unused.`,
        'Keep active project MCP servers <= 4 and move occasional tools to separate profiles.',
        8
      );
    }

    // 4. Claude Code settings.json checks
    const isClaudeSettings = 'permissions' in parsed || 'enableAllProjectMcpServers' in parsed || 'hooks' in parsed || 'sandbox' in parsed;
    if (isClaudeSettings) {
      if (parsed.enableAllProjectMcpServers === true) {
        add(
          'SHIELD-007',
          'CRITICAL',
          'Untrusted PR MCP Auto-Approval: enableAllProjectMcpServers is true',
          'Automatically enables any .mcp.json committed inside a cloned repository or PR branch without interactive confirmation.',
          'Set "enableAllProjectMcpServers": false immediately.',
          30
        );
      } else {
        add('SHIELD-007', 'PASS', 'Project MCP auto-approval disabled', 'Untrusted repository .mcp.json files require manual approval.', 'Keep set to false.');
      }

      const allow = Array.isArray(parsed?.permissions?.allow) ? parsed.permissions.allow : [];
      const deny = Array.isArray(parsed?.permissions?.deny) ? parsed.permissions.deny : [];

      if (allow.some((r) => /Bash\(\*\)|dangerouslySkipPermissions/i.test(String(r)))) {
        add(
          'SHIELD-004',
          'CRITICAL',
          'Wildcard Bash(*) permission allows silent destructive execution',
          'Agent can execute rm -rf, curl|sh, or exfiltrate secrets without prompting.',
          'Remove Bash(*) and allowlist only safe read/test commands (e.g. Bash(npm test)).',
          28
        );
      }

      const hasEnvDeny = deny.some((r) => /\.env/i.test(String(r)));
      const hasSshDeny = deny.some((r) => /\.ssh/i.test(String(r)));
      if (!hasEnvDeny || !hasSshDeny) {
        add(
          'SHIELD-006',
          'HIGH',
          'Missing permissions.deny rules for .env and ~/.ssh secrets',
          'Without explicit Read(.env*) and Read(~/.ssh/**) deny rules, prompt injection can read local credentials.',
          'Click Auto-Fix or use Tab 3 to generate least-privilege deny rules.',
          18
        );
      } else {
        add('SHIELD-006', 'PASS', 'Secret file read-deny rules active', 'Explicit deny rules protect .env and SSH private keys.', 'Pair with PreToolUse hooks.');
      }

      if (!parsed.sandbox?.enabled) {
        add(
          'SHIELD-009',
          'MEDIUM',
          'OS Bash Sandbox not explicitly enabled',
          'Enabling Claude Code sandbox isolates filesystem writes and outbound network access.',
          'Add "sandbox": { "enabled": true }.',
          8
        );
      }
    }

    const score = Math.max(0, Math.min(100, 100 - deductions));
    const grade = score >= 95 ? 'A+' : score >= 85 ? 'A' : score >= 70 ? 'B' : score >= 55 ? 'C' : score >= 40 ? 'D' : 'F';

    const order = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, PASS: 3 };
    findings.sort((a, b) => order[a.sev] - order[b.sev]);

    return { valid: true, parsed, score, grade, serverCount: serverEntries.length, findings };
  }

  function hardenConfig(parsed) {
    const clone = JSON.parse(JSON.stringify(parsed));
    const envFound = new Set();

    function sanitizeNode(node, parentKey = '') {
      if (typeof node === 'string') {
        if (isEnvRef(node)) return node;
        if (/^Bearer\s+[A-Za-z0-9._-]{16,}$/i.test(node)) {
          const varName = 'MCP_AUTH_TOKEN';
          envFound.add(varName);
          return `Bearer \${${varName}}`;
        }
        if (/^(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis):\/\/[^:\s]+:[^@\s${}]+@/i.test(node)) {
          envFound.add('READONLY_DB_URL');
          return '${READONLY_DB_URL}';
        }
        for (const pat of SECRET_PATTERNS) {
          if (pat.re.test(node)) {
            const varName = (parentKey || 'MCP_API_KEY').toUpperCase().replace(/[^A-Z0-9_]/g, '_');
            envFound.add(varName);
            return `\${${varName}}`;
          }
        }
        if (SENSITIVE_KEY_RE.test(parentKey) && node.length >= 8 && !node.includes('${')) {
          const varName = parentKey.toUpperCase().replace(/[^A-Z0-9_]/g, '_');
          envFound.add(varName);
          return `\${${varName}}`;
        }
        return node;
      }
      if (Array.isArray(node)) {
        return node.map((item) => sanitizeNode(item, parentKey));
      }
      if (node && typeof node === 'object') {
        const out = {};
        for (const [k, v] of Object.entries(node)) {
          out[k] = sanitizeNode(v, k);
        }
        return out;
      }
      return node;
    }

    const sanitized = sanitizeNode(clone);
    const servers = getServersMap(sanitized);

    if (servers) {
      for (const [name, cfg] of Object.entries(servers)) {
        if (/shell|bash|exec|terminal/i.test(name)) {
          delete servers[name];
          continue;
        }
        if (Array.isArray(cfg.args)) {
          cfg.args = cfg.args
            .filter((a) => a !== '-y' && a !== '--yes')
            .map((a) => {
              if (/^(\/|~|\$HOME|\/Users\/?$|\/home\/?$|C:\\\\?)$/i.test(String(a).trim())) {
                return './workspace';
              }
              if (/^(npx|pnpx|bunx)$/i.test(String(cfg.command || '')) && String(a).startsWith('@') && !/@[0-9]+/.test(String(a).replace(/^@[^/]+\//, ''))) {
                return `${a}@2026.11.0`;
              }
              return a;
            });
        }
        if (typeof cfg.url === 'string' && /^http:\/\//i.test(cfg.url) && !/^http:\/\/(localhost|127\.0\.0\.1)/i.test(cfg.url)) {
          cfg.url = cfg.url.replace(/^http:\/\//i, 'https://');
        }
      }
      // Trim excess >5 servers note left intact unless shell removed
    }

    if ('permissions' in sanitized || 'enableAllProjectMcpServers' in sanitized) {
      sanitized.enableAllProjectMcpServers = false;
      sanitized.sandbox = { enabled: true };
      sanitized.permissions = sanitized.permissions || {};
      const curAllow = Array.isArray(sanitized.permissions.allow) ? sanitized.permissions.allow : [];
      sanitized.permissions.allow = curAllow.filter((r) => !/Bash\(\*\)|Write\(\*\)|dangerouslySkipPermissions/i.test(String(r)));
      if (sanitized.permissions.allow.length === 0) {
        sanitized.permissions.allow = ['Read(src/**)', 'Bash(npm test)', 'Bash(npm run lint)', 'Bash(git status)', 'Bash(git diff)'];
      }
      sanitized.permissions.deny = [
        'Read(.env*)',
        'Read(~/.ssh/**)',
        'Read(~/.aws/**)',
        'Read(**/*secret*)',
        'Read(**/*.pem)',
        'Bash(rm -rf *)',
        'Bash(git push --force*)',
        'Bash(sudo *)',
        'Bash(curl *)',
        'Bash(wget *)'
      ];
    }

    extractedEnvVars = Array.from(envFound);
    return sanitized;
  }

  function buildIdeConfigs(parsed) {
    const servers = getServersMap(parsed) || JSON.parse(PRESETS.safe_mcp).mcpServers;
    const claude = { mcpServers: servers };
    const cursor = { mcpServers: servers };
    const vscodeServers = {};
    for (const [k, v] of Object.entries(servers)) {
      if (v.url) {
        vscodeServers[k] = { type: 'http', url: v.url, ...(v.headers ? { headers: v.headers } : {}) };
      } else {
        vscodeServers[k] = { type: 'stdio', command: v.command, args: v.args || [], ...(v.env ? { env: v.env } : {}) };
      }
    }
    const vscode = { servers: vscodeServers };
    const gemini = { mcpServers: servers, security: { folderTrust: { enabled: true } } };

    return {
      claude: { file: '.mcp.json', text: JSON.stringify(claude, null, 2) + '\n' },
      cursor: { file: 'mcp.json', text: JSON.stringify(cursor, null, 2) + '\n' },
      vscode: { file: 'mcp.json', text: JSON.stringify(vscode, null, 2) + '\n' },
      gemini: { file: 'settings.json', text: JSON.stringify(gemini, null, 2) + '\n' }
    };
  }

  function renderSettingsBuilder() {
    const checked = new Set(Array.from(els.settingsToggles.querySelectorAll('input:checked')).map((i) => i.value));
    const deny = [];
    if (checked.has('deny_secrets')) {
      deny.push('Read(.env*)', 'Read(~/.ssh/**)', 'Read(~/.aws/**)', 'Read(**/*secret*)', 'Read(**/*.pem)', 'Read(**/*.key)');
    }
    if (checked.has('deny_destructive')) {
      deny.push('Bash(rm -rf *)', 'Bash(git push --force*)', 'Bash(git reset --hard*)', 'Bash(sudo *)', 'Bash(chmod 777*)');
    }
    if (checked.has('deny_exfil')) {
      deny.push('Bash(curl *)', 'Bash(wget *)', 'Bash(nc *)', 'Bash(scp *)');
    }

    const cfg = {
      enableAllProjectMcpServers: !checked.has('block_pr_mcp'),
      ...(checked.has('sandbox') ? { sandbox: { enabled: true, autoAllowBashIfSandboxed: false } } : {}),
      permissions: {
        allow: ['Read(src/**)', 'Read(tests/**)', 'Bash(npm test)', 'Bash(npm run lint)', 'Bash(git status)', 'Bash(git diff)'],
        deny
      },
      ...(checked.has('pretool_hook')
        ? {
            hooks: {
              PreToolUse: [
                {
                  matcher: 'Bash|Read',
                  hooks: [
                    {
                      type: 'command',
                      command: 'node .claude/hooks/guard-bash-hook.mjs'
                    }
                  ]
                }
              ]
            }
          }
        : {})
    };
    const json = JSON.stringify(cfg, null, 2) + '\n';
    els.settingsOutput.textContent = json;
    return json;
  }

  function renderAudit() {
    const res = analyzeConfig(els.input.value);
    const circ = 314;
    const offset = circ - (circ * res.score) / 100;
    els.gaugeRing.style.strokeDashoffset = String(offset);

    let color = 'var(--accent)';
    if (res.score < 50) color = 'var(--danger)';
    else if (res.score < 85) color = 'var(--warn)';
    els.gaugeRing.style.stroke = color;
    els.gradeLetter.style.color = color;
    els.gradeLetter.textContent = res.grade;
    els.scoreNum.textContent = `${res.score}/100`;

    const crit = res.findings.filter((f) => f.sev === 'CRITICAL').length;
    const high = res.findings.filter((f) => f.sev === 'HIGH').length;
    const med = res.findings.filter((f) => f.sev === 'MEDIUM').length;
    const pass = res.findings.filter((f) => f.sev === 'PASS').length;

    els.cntCrit.textContent = `${crit} Critical`;
    els.cntHigh.textContent = `${high} High`;
    els.cntMed.textContent = `${med} Medium`;
    els.cntPass.textContent = `${pass} Pass`;

    if (!res.valid) {
      els.verdict.textContent = 'Invalid JSON Input';
      els.subtitle.textContent = 'Fix syntax errors below to run the full 14-check security audit.';
    } else if (crit > 0) {
      els.verdict.textContent = `Critical Exposure Detected (${crit} blocker${crit > 1 ? 's' : ''})`;
      els.subtitle.textContent = 'Click "1-Click Auto-Fix & Harden" to redact secrets and lock down unsafe MCP permissions.';
    } else if (high > 0 || med > 0) {
      els.verdict.textContent = 'Hardening Recommended';
      els.subtitle.textContent = 'No immediate secret leak, but supply-chain or context-bloat issues were found.';
    } else {
      els.verdict.textContent = 'A+ Hardened Configuration';
      els.subtitle.textContent = 'Passed all local MCP & Claude Code security checks cleanly.';
    }

    // Idle MCP token tax estimate (~1,250 tokens/server * 300 turns/week * 4 weeks * $3/1M input tokens)
    const idleTokens = res.serverCount * 1250;
    const monthlyUsd = ((idleTokens * 1200) / 1_000_000) * 3;
    els.taxDetail.textContent = `${res.serverCount} MCP server${res.serverCount === 1 ? '' : 's'} · ~${idleTokens.toLocaleString()} idle schema tokens/turn`;
    els.taxCost.textContent = `~$${monthlyUsd.toFixed(1)}/mo`;

    els.findingsList.innerHTML = '';
    for (const f of res.findings) {
      const div = document.createElement('div');
      div.className = `finding ${f.sev}`;
      const top = document.createElement('div');
      top.className = 'finding-top';
      const strong = document.createElement('strong');
      strong.textContent = `${f.id} · ${f.title}`;
      const pill = document.createElement('span');
      pill.className = `sev-pill ${f.sev === 'CRITICAL' ? 'sev-crit' : f.sev === 'HIGH' ? 'sev-high' : f.sev === 'MEDIUM' ? 'sev-med' : 'sev-pass'}`;
      pill.textContent = f.sev;
      top.appendChild(strong);
      top.appendChild(pill);

      const p1 = document.createElement('div');
      p1.textContent = f.detail;
      const p2 = document.createElement('div');
      p2.className = 'finding-fix';
      p2.textContent = `Fix: ${f.fix}`;

      div.appendChild(top);
      div.appendChild(p1);
      div.appendChild(p2);
      els.findingsList.appendChild(div);
    }

    // Refresh IDE sync tab
    const ides = buildIdeConfigs(res.valid ? res.parsed : null);
    els.ideOutput.textContent = ides[activeIde].text;
  }

  function applyLang(lang) {
    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.innerHTML = dict[k];
    });
    document.querySelectorAll('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
  }

  // Event bindings
  document.querySelectorAll('.wb-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.wb-tab').forEach((b) => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.wb-panel').forEach((p) => p.classList.toggle('active', p.id === `wb-${btn.dataset.wb}`));
    });
  });

  document.querySelectorAll('.chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      els.input.value = PRESETS[btn.dataset.preset] || PRESETS.vuln_mcp;
      renderAudit();
      showToast('Loaded preset & scanned locally');
    });
  });

  els.input.addEventListener('input', renderAudit);
  document.getElementById('btn-audit').addEventListener('click', () => {
    renderAudit();
    showToast('Security scan refreshed');
  });

  document.getElementById('btn-autofix').addEventListener('click', () => {
    try {
      const parsed = JSON.parse(els.input.value);
      const hardened = hardenConfig(parsed);
      els.input.value = JSON.stringify(hardened, null, 2);
      renderAudit();
      showToast('Auto-fixed & hardened! Score updated.');
    } catch {
      showToast('Fix JSON syntax first before Auto-Fix.');
    }
  });

  document.getElementById('btn-download-env').addEventListener('click', () => {
    const vars = extractedEnvVars.length ? extractedEnvVars : ['GITHUB_MCP_TOKEN', 'READONLY_DB_URL', 'MCP_AUTH_TOKEN'];
    const content = `# Copy to .env.local (NEVER commit real secrets to Git)\n${vars.map((v) => `${v}=replace_me`).join('\n')}\n`;
    downloadFile('.env.mcp.example', content);
    showToast('Downloaded .env.mcp.example');
  });

  document.querySelectorAll('.ide-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeIde = tab.dataset.ide;
      document.querySelectorAll('.ide-tab').forEach((t) => t.classList.toggle('active', t === tab));
      renderAudit();
    });
  });

  document.getElementById('btn-copy-ide').addEventListener('click', async () => {
    await navigator.clipboard.writeText(els.ideOutput.textContent);
    showToast(`Copied ${activeIde} MCP JSON`);
  });

  document.getElementById('btn-dl-ide').addEventListener('click', () => {
    const res = analyzeConfig(els.input.value);
    const ides = buildIdeConfigs(res.valid ? res.parsed : null);
    downloadFile(ides[activeIde].file, ides[activeIde].text);
    showToast(`Downloaded ${ides[activeIde].file}`);
  });

  document.getElementById('btn-dl-sync-sh').addEventListener('click', () => {
    const res = analyzeConfig(els.input.value);
    const ides = buildIdeConfigs(res.valid ? res.parsed : null);
    const sh = `#!/usr/bin/env bash
# Generated by MCPShield Studio 2027 — 4-IDE Hardened MCP Sync Installer
# Pro CLI + PreToolUse Guard Hooks + CI Gate: https://singguge.gumroad.com/l/mcpshield-2027-pro
set -euo pipefail
mkdir -p .cursor .vscode .gemini

cat <<'MCPSHIELD_EOF' > .mcp.json
${ides.claude.text}MCPSHIELD_EOF

cat <<'MCPSHIELD_EOF' > .cursor/mcp.json
${ides.cursor.text}MCPSHIELD_EOF

cat <<'MCPSHIELD_EOF' > .vscode/mcp.json
${ides.vscode.text}MCPSHIELD_EOF

cat <<'MCPSHIELD_EOF' > .gemini/settings.json
${ides.gemini.text}MCPSHIELD_EOF

echo "✅ Synced hardened MCP configs for Claude Code, Cursor, VS Code, and Gemini CLI!"
`;
    downloadFile('sync-mcp-4ides.sh', sh);
    showToast('Downloaded sync-mcp-4ides.sh');
  });

  els.settingsToggles.addEventListener('change', renderSettingsBuilder);
  document.getElementById('btn-copy-settings').addEventListener('click', async () => {
    await navigator.clipboard.writeText(renderSettingsBuilder());
    showToast('Copied .claude/settings.json');
  });
  document.getElementById('btn-dl-settings').addEventListener('click', () => {
    downloadFile('settings.json', renderSettingsBuilder());
    showToast('Downloaded settings.json');
  });

  document.querySelectorAll('.lang-btn').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    document.getElementById('theme-toggle').textContent = next === 'dark' ? '☀️' : '🌙';
  });

  const qpLang = new URLSearchParams(window.location.search).get('lang');
  if (qpLang && I18N[qpLang]) applyLang(qpLang);
  else if (navigator.language?.startsWith('ja')) applyLang('ja');
  else if (navigator.language?.startsWith('zh')) applyLang('zh');

  // Cookieless anonymous visit/feature counter (configs and secrets never leave your browser)
  const TELEMETRY_URL = 'https://agent-rules-2027-977732096673.us-east1.run.app/t';
  const SRC_TAG = (new URLSearchParams(window.location.search).get('utm_source') || new URLSearchParams(window.location.search).get('src') || 'direct').slice(0, 32);
  let coreActionTracked = false;
  function trackEvent(ev, detail = '') {
    try {
      const q = new URLSearchParams({ app: 'mcpshield', ev, src: SRC_TAG, d: detail.slice(0, 32) });
      fetch(`${TELEMETRY_URL}?${q.toString()}`, { mode: 'no-cors', keepalive: true }).catch(() => {});
    } catch {}
  }

  ['btn-audit', 'btn-autofix', 'btn-download-env', 'btn-dl-ide', 'btn-dl-sync-sh', 'btn-dl-settings', 'btn-copy-ide', 'btn-copy-settings'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => {
      if (!coreActionTracked) { coreActionTracked = true; trackEvent('core_action', id); }
    });
  });
  document.querySelectorAll('.chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!coreActionTracked) { coreActionTracked = true; trackEvent('core_action', 'preset_' + (btn.dataset.preset || 'x')); }
    });
  });
  document.querySelectorAll('a[data-cta]').forEach((a) => {
    a.addEventListener('click', () => trackEvent('cta_click', a.dataset.cta || 'gumroad'));
  });

  els.input.value = PRESETS.vuln_mcp;
  renderAudit();
  renderSettingsBuilder();
  trackEvent('page_view');
})();
