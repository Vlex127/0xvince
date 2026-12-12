import type { SecurityDomain } from "./data"

export interface BlogPost {
  slug: string
  title: string
  desc: string
  publishedAt: string
  readTime: string
  domain: SecurityDomain
  tags: string[]
  featured: boolean
  content: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: "soar-lite-human-in-the-loop-incident-response",
    title: "Designing SOAR-lite: Human-in-the-Loop Incident Response Without Blind Auto-Blocking",
    desc: "How I built a self-hosted incident response engine with FastAPI, SQLite, journald tailing, fail-safe threat-intel enrichment, HMAC-signed approvals, and a privilege-separated nftables helper.",
    publishedAt: "2026-11-28",
    readTime: "11 min read",
    domain: "secops",
    tags: ["secops", "soar", "python"],
    featured: true,
    content: `
## Why Blind Auto-Blocking Fails in Production

Most entry-level SOAR demos look the same: tail a log file, parse an IP address, and shell out to \`iptables -A INPUT -s <ip> -j DROP\`. That works in a tutorial and becomes a liability everywhere else.

Three things go wrong immediately when containment runs unattended:

1. **Self-inflicted outage.** A noisy NAT gateway, corporate VPN egress, or monitoring probe triggers a threshold and locks out legitimate users or admins.
2. **Enrichment outages stall or corrupt decisions.** If VirusTotal rate-limits you or AbuseIPDB times out, naive scripts either crash or silently downgrade an active attack.
3. **Web service running as root.** Giving a network-facing API root privileges so it can edit firewall rules turns any parser or webhook bug into instant host compromise.

I built [SOAR-lite](https://github.com/Vlex127/Soar-lite) to solve those exact failure modes in a small, auditable codebase: **FastAPI + SQLite + YAML playbooks + a separate root-owned \`nftables\` helper**, backed by **382 automated tests**.

## The Pipeline Architecture

\`\`\`
┌──────────────┐     ┌────────────────────┐     ┌─────────────────────────┐
│  journald    │────▶│  FastAPI Webhook   │────▶│  Enrichment Layer       │
│  (sshd logs) │     │  127.0.0.1 only    │     │  VirusTotal + AbuseIPDB │
└──────────────┘     └────────────────────┘     │  24h SQLite cache       │
                                                └───────────┬─────────────┘
                                                            ▼
┌──────────────────────┐     ┌────────────────────┐     ┌─────────────────┐
│  Root nft Helper     │◀────│  HMAC Approval     │◀────│  YAML Playbook  │
│  (isolated privilege)│     │  single-use + TTL  │     │  Decision Engine│
└──────────────────────┘     └────────────────────┘     └─────────────────┘
\`\`\`

Every stage has one job and writes to an **append-only SQLite audit log**, so after an incident you can trace the exact alert payload, cached threat-intel response, playbook rule matched, approval token, and containment outcome.

## Stage 1: Ingestion and Hostile-Input Handling

Alerts arrive either via a loopback-only HTTP webhook or a \`journald\` log tailer watching \`sshd\` authentication failures.

Because log lines contain attacker-controlled bytes (usernames, reverse DNS strings, malformed headers), the ingestion layer validates everything strictly with **Pydantic** before it touches enrichment or storage:

- Rejects private, loopback, link-local, and multicast IP ranges from automated containment so an attacker cannot trick the engine into blocking \`127.0.0.1\` or internal infrastructure.
- Normalizes timestamps and deduplicates burst failures within a sliding window.
- Keeps the API bound to \`127.0.0.1\` rather than exposing an unauthenticated control plane on \`0.0.0.0\`.

## Stage 2: Fail-Safe Enrichment with 24h Caching

When a public source IP crosses the alert threshold, SOAR-lite enriches it against **AbuseIPDB** and **VirusTotal**. External threat-intel APIs are unreliable under attack bursts, so the enrichment layer enforces three rules:

- **24-hour SQLite cache:** Avoids burning API quota when the same scanner hits SSH 200 times in ten minutes.
- **Bounded retry with exponential backoff:** Handles transient 429/5xx responses without blocking the alert queue indefinitely.
- **Fail-safe degradation:** If one provider is unavailable, the engine records the partial enrichment explicitly instead of silently treating missing data as "clean."

## Stage 3: YAML Playbooks and Decision Auditability

Instead of hardcoding severity thresholds inside Python conditionals, decisions live in readable YAML playbooks:

\`\`\`yaml
name: ssh-bruteforce-triage
match:
  alert_type: ssh_bruteforce
  min_attempts: 10
rules:
  - when:
      abuseipdb_score_gte: 80
      virustotal_malicious_gte: 3
    severity: high
    action: propose_block
  - when:
      abuseipdb_score_gte: 40
    severity: medium
    action: notify
  - default:
    severity: low
    action: ticket
\`\`\`

Notice the high-severity action is \`propose_block\`, **not** \`block\`. That distinction is the heart of the design.

## Stage 4: HMAC-Signed Approvals and Privilege Separation

Containment splits cleanly across a privilege boundary:

| Component | Privilege Level | Responsibility |
|---|---|---|
| FastAPI SOAR Engine | Unprivileged service user | Ingest alerts, enrich IPs, evaluate playbooks, create pending containment requests |
| Human Analyst | Operator CLI / signing key | Inspect enriched context and sign an approval token |
| \`nftables\` Helper | Root-owned, minimal scope | Verify HMAC signature, TTL, and single-use nonce, then apply or dry-run the \`nft\` rule |

An approval token binds the **target IP**, **action**, **expiry TTL**, and a **single-use nonce** under an HMAC signature. Once consumed (or expired), replaying the token fails. Even if someone compromised the unprivileged web app, they still cannot mint a valid approval or invoke arbitrary shell commands as root.

## Verifying Containment Safely with Linux Network Namespaces

Testing firewall code directly against your host network stack is a fast way to lock yourself out of your own machine. Instead, SOAR-lite verifies \`nftables\` containment inside **isolated Linux network namespaces** (\`ip netns\`) alongside a dry-run mode:

\`\`\`bash
# Isolated namespace test flow (conceptual)
ip netns add soar-test
ip netns exec soar-test nft add table inet soar_lite
ip netns exec soar-test nft add chain inet soar_lite input '{ type filter hook input priority 0; }'
# Apply helper rule inside namespace, assert element exists, then tear down
ip netns del soar-test
\`\`\`

Running real \`nft\` assertions inside disposable namespaces — combined with unit and integration tests for hostile inputs, cache hits, retry backoff, and token replay — brought the test suite to **382 passing tests**.

## Takeaways

Building SOAR-lite forced me to think like both a SOC analyst and a systems engineer. Automation should handle the repetitive work — collection, enrichment, correlation, and logging — while keeping destructive actions **explicit, verifiable, reversible, and privilege-separated**.
`,
  },
  {
    slug: "supa-scan-auditing-supabase-rls-and-secrets",
    title: "Why Postgres RLS Fails Silently: Building supa-scan with libpg-query and SARIF 2.1.0",
    desc: "Why regex scanners miss real Supabase Row-Level Security bugs, how supa-scan parses real SQL ASTs with libpg-query, masks leaked credentials, and plugs into GitHub Code Scanning via SARIF.",
    publishedAt: "2026-11-15",
    readTime: "10 min read",
    domain: "appsec",
    tags: ["appsec", "supabase", "devsecops"],
    featured: false,
    content: `
## The Supabase Footgun I Kept Seeing in Real Apps

Because I build production Next.js, React Native, and Flutter apps on Supabase, I see how fast teams move with it — and how easily authorization breaks silently.

In Supabase, every table in the \`public\` schema is automatically exposed through PostgREST using the browser-visible \`anon\` key. Authorization is enforced in Postgres through **Row-Level Security (RLS)**. If a developer creates a new table in a migration and forgets one line — \`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;\` — the app still works in testing, CI stays green, and the entire table is now readable (and often writable) by anyone with the public API key.

The same silent failure shows up in three other patterns:

- **Permissive policies** like \`CREATE POLICY "allow_all" ON public.profiles FOR SELECT USING (true);\` left behind after debugging.
- **\`service_role\` key leakage** into client bundles or \`NEXT_PUBLIC_*\` environment variables, which bypasses RLS completely.
- **Committed credentials** inside repo config files or migration scripts.

I built [supa-scan](https://github.com/Vlex127/supa-scan) to catch these defects deterministically before code ships to production.

## Why Regex Fails on SQL Migrations

My first instinct was to scan \`.sql\` files with regexes. That breaks almost immediately on real migrations:

- SQL is case-insensitive, whitespace-flexible, and allows quoted identifiers (\`"public"."Users"\` vs \`public.users\`).
- A table can be created in \`0001_init.sql\`, have RLS enabled in \`0004_security.sql\`, and accidentally have RLS disabled or altered in \`0009_hotfix.sql\`.
- Comments (\`-- ENABLE ROW LEVEL SECURITY\`) trick naive regexes into false negatives.

Instead of guessing with string matching, **supa-scan** parses migrations using **\`libpg-query\`** — PostgreSQL's own actual C parser compiled for Node/TypeScript.

\`\`\`
migrations/*.sql
      │
      ▼
libpg-query (Real Postgres AST)
      │
      ▼
Schema State Machine (replay CREATE / ALTER / DROP / CREATE POLICY in order)
      │
      ├──▶ Missing RLS on exposed public tables
      ├──▶ Overly broad USING (true) / WITH CHECK (true) policies
      └──▶ Secret scanner (service_role JWTs, API keys → masked evidence)
      │
      ▼
Deterministic JSON  |  SARIF 2.1.0 (GitHub Code Scanning)
\`\`\`

Replaying the parsed AST across migrations in chronological order means \`supa-scan\` evaluates the **effective final security state** of every table, not isolated lines of text.

## Masked Evidence: Never Leak Secrets While Detecting Secrets

A classic mistake in homemade secret scanners is printing the full matched credential straight into CI logs — which copies a leaked \`service_role\` key into build artifacts and GitHub Actions logs.

\`supa-scan\` masks every credential finding before emitting CLI output, JSON, or SARIF:

\`\`\`json
{
  "ruleId": "SUPA-SECRET-001",
  "severity": "critical",
  "file": "src/lib/supabase.ts",
  "line": 14,
  "message": "Supabase service_role key exposed in client-accessible source file",
  "evidence": "eyJhbG***...***9kQ"
}
\`\`\`

You get enough prefix/suffix entropy to verify which key needs rotation, without turning your security report into a second leak.

## Deterministic Output, SARIF 2.1.0, and SHA-Pinned CI

Security tools only change behavior when they live inside pull requests. To make \`supa-scan\` drop cleanly into engineering workflows:

1. **Deterministic JSON & SARIF 2.1.0:** Findings are sorted consistently by file, line, and rule ID so diffs stay clean and GitHub Advanced Security / Code Scanning renders inline PR annotations natively.
2. **SHA-Pinned GitHub Action:** Following supply-chain security best practices, the reusable workflow pins actions by full commit SHA rather than mutable tags like \`@v1\`.
3. **115+ Automated Tests:** Regression tests cover multi-file migration ordering, quoted schemas, commented SQL, permissive policies, secret masking, and SARIF schema validity.

\`\`\`yaml
# .github/workflows/supabase-security.yml
name: Supabase Security Audit
on: [pull_request]

jobs:
  supa-scan:
    runs-on: ubuntu-latest
    permissions:
      security-events: write
      contents: read
    steps:
      - uses: actions/checkout@<pinned-commit-sha>
      - name: Run supa-scan
        run: npx supa-scan ./supabase --format sarif --out supa-scan.sarif
      - name: Upload SARIF
        uses: github/codeql-action/upload-sarif@<pinned-commit-sha>
        with:
          sarif_file: supa-scan.sarif
\`\`\`

## Takeaways

Writing \`supa-scan\` reinforced something I believe strongly about AppSec: the best security checks use the **same parser the runtime uses**, run in seconds in CI, and explain *why* a configuration fails without exposing secrets in the process.
`,
  },
  {
    slug: "secureops-mcp-local-first-security-auditing",
    title: "SecureOps MCP: Local-First AI Code Auditing Without Leaking Source Code",
    desc: "Designing a Model Context Protocol server with Regex, Python AST, File, and Dependency analyzers — plus path-traversal hardening and SARIF v2.1.0 reporting — so code never leaves the host.",
    publishedAt: "2026-10-18",
    readTime: "9 min read",
    domain: "appsec",
    tags: ["appsec", "mcp", "sast"],
    featured: false,
    content: `
## The Privacy Problem with AI-Assisted Security Reviews

AI coding assistants are useful for triaging security findings and explaining remediation, but most teams run into an immediate blocker: pasting proprietary source code or \`.env\` files into external prompts violates confidentiality and compliance boundaries.

I built [SecureOps MCP](https://github.com/Vlex127/secureops-mcp) around a simple constraint: **run deterministic static analysis locally behind a Model Context Protocol (MCP) server**, expose structured tool responses, and enforce strict filesystem boundaries so the analysis stays on the developer's machine.

## Multi-Analyzer Architecture

Different vulnerability classes require different analysis techniques. Trying to cram secret detection, dangerous Python calls, and dependency issues into one giant regex list produces noisy results. SecureOps MCP splits scanning into four focused analyzers:

| Analyzer | Target | What It Catches |
|---|---|---|
| \`RegexScanner\` | Source files | 14 rules / 39 patterns for hardcoded secrets, unsafe shell flags, weak crypto primitives |
| \`ASTAnalyzer\` | Python source | True AST-level detection of \`eval()\`, \`exec()\`, unsafe \`pickle.load\`, \`subprocess(..., shell=True)\` |
| \`FileScanner\` | Config & \`.env\` | Unquoted secrets in \`.env\` files, exposed key files, risky repo artifacts |
| \`DepScanner\` | Dependency manifests | Known insecure or unpinned package patterns |

### Why Python AST Beats Regex for Code Sinks

A regex searching for \`eval(\` flags comments, docstrings, and string literals like \`"never use eval()"\`. Walking Python's \`ast\` module lets the analyzer inspect actual \`ast.Call\` nodes:

\`\`\`python
import ast

DANGEROUS_CALLS = {"eval", "exec"}

class DangerousCallVisitor(ast.NodeVisitor):
    def __init__(self) -> None:
        self.findings: list[tuple[int, str]] = []

    def visit_Call(self, node: ast.Call) -> None:
        if isinstance(node.func, ast.Name) and node.func.id in DANGEROUS_CALLS:
            self.findings.append((node.lineno, f"Dangerous call to {node.func.id}()"))
        self.generic_visit(node)
\`\`\`

One edge case that bit me early: \`FileScanner\` initially missed **unquoted secrets** in \`.env\` files (\`API_KEY=sk_live_...\`) because the first pattern assumed quotes. Catching that gap and adding tests for both quoted and unquoted assignments eliminated a whole class of silent misses.

## Hardening the MCP Server Itself

When you give an LLM client tools that read files from disk, the MCP server itself becomes an attack surface — especially against **prompt injection** trying to pivot out of the project directory via \`../../etc/passwd\` or symlinks.

SecureOps MCP enforces canonical path confinement on every tool call (including \`read_file_securely\`):

\`\`\`python
from pathlib import Path

def resolve_safe_path(workspace_root: Path, requested: str) -> Path:
    root = workspace_root.resolve()
    target = (root / requested).resolve()
    if not target.is_relative_to(root):
        raise PermissionError("Path traversal outside workspace root blocked")
    return target
\`\`\`

Using \`.resolve()\` followed by \`.is_relative_to(root)\` defeats both \`../\` traversal and symlinks pointing outside the project boundary.

## Structured Tools and SARIF v2.1.0 Export

The server exposes **5 MCP tools** — including \`run_local_security_audit\`, \`get_audit_summary\`, \`read_file_securely\`, and SARIF export — all returning strict JSON schemas. Exporting valid **SARIF v2.1.0** means findings aren't trapped inside an AI chat window: they open directly in VS Code's SARIF Viewer or upload cleanly to GitHub Advanced Security alongside an optional HTML risk-score dashboard.

## Takeaways

AI tooling in AppSec works best as a **triage and explanation layer on top of deterministic analyzers**, not a replacement for them — and every MCP server that touches local files needs to be threat-modeled like a security boundary of its own.
`,
  },
  {
    slug: "kql-threat-hunting-playbooks-sentinel-mitre",
    title: "Practical KQL Threat Hunting Queries Mapped to MITRE ATT&CK (SC-200 Notes)",
    desc: "Four high-signal Kusto Query Language (KQL) hunts for Microsoft Sentinel and Defender XDR covering brute-force-to-success, encoded PowerShell, scheduled task persistence, and impossible travel.",
    publishedAt: "2026-09-24",
    readTime: "10 min read",
    domain: "secops",
    tags: ["soc", "kql", "detection"],
    featured: false,
    content: `
## Thinking in Hypotheses, Not Just Alert Queues

Preparing for and earning the **Microsoft Certified: Security Operations Analyst Associate (SC-200)** pushed me to move past clicking through canned alerts and start writing **Kusto Query Language (KQL)** hunts directly against telemetry in Microsoft Sentinel and Microsoft Defender XDR.

Good SOC detections start with a threat hypothesis mapped to **MITRE ATT&CK**, query the minimum required tables, and explicitly account for false positives before you ever turn a hunt into a scheduled analytics rule.

Here are four practical KQL patterns from my SC-200 notes and lab work.

## 1. Brute Force Followed by Successful Sign-In (T1110)

Raw failed-login alerts drown SOC teams in scanner noise. The high-signal pattern is **repeated failures followed by a success from the same IP or against the same account** within a short window:

\`\`\`kql
// Sentinel: SigninLogs — multiple failures followed by success within 30m
let lookback = 24h;
let failureThreshold = 10;
let failedLogins = SigninLogs
| where TimeGenerated > ago(lookback)
| where ResultType != "0"
| summarize FailCount = count(), FirstFail = min(TimeGenerated), LastFail = max(TimeGenerated)
    by UserPrincipalName, IPAddress
| where FailCount >= failureThreshold;
SigninLogs
| where TimeGenerated > ago(lookback)
| where ResultType == "0"
| join kind=inner failedLogins on UserPrincipalName, IPAddress
| where TimeGenerated between (FirstFail .. (LastFail + 30m))
| project TimeGenerated, UserPrincipalName, IPAddress, FailCount, AppDisplayName, LocationDetails
| sort by FailCount desc
\`\`\`

**Tuning note:** Exclude known legacy service accounts only after verifying MFA enforcement, and watch for password-spray variants where one IP tries *many* accounts once each (group by \`IPAddress\` and \`dcount(UserPrincipalName)\` instead).

## 2. Encoded PowerShell Execution (T1059.001)

Attackers routinely hide payload commands behind \`-EncodedCommand\` (or shortened PowerShell flags like \`-enc\`, \`-e\`, \`-ec\`) spawned from Office apps, browsers, or \`cmd.exe\`:

\`\`\`kql
// Defender XDR: DeviceProcessEvents — obfuscated PowerShell flags
DeviceProcessEvents
| where Timestamp > ago(7d)
| where FileName in~ ("powershell.exe", "pwsh.exe")
| where ProcessCommandLine matches regex @"(?i)\\s-(e|ec|enc|enco|encod|encodedcommand)\\s+[A-Za-z0-9+/=]{20,}"
| project Timestamp, DeviceName, AccountName, InitiatingProcessFileName, ProcessCommandLine
| sort by Timestamp desc
\`\`\`

**Triage step:** Always inspect \`InitiatingProcessFileName\`. A deployment tool like SCCM or Intune running an encoded script is common; \`winword.exe\`, \`excel.exe\`, or \`mshta.exe\` spawning encoded PowerShell is an immediate escalation.

## 3. Suspicious Scheduled Task Persistence (T1053.005)

Establishing persistence via \`schtasks.exe\` executing binaries out of user-writable directories (\`\\Users\\Public\`, \`\\AppData\\Local\\Temp\`, \`\\ProgramData\`) is a classic post-exploitation move:

\`\`\`kql
// Defender XDR: DeviceProcessEvents — schtasks creating tasks pointing to user-writable paths
DeviceProcessEvents
| where Timestamp > ago(7d)
| where FileName =~ "schtasks.exe"
| where ProcessCommandLine has "/create"
| where ProcessCommandLine has_any ("\\\\AppData\\\\", "\\\\Temp\\\\", "\\\\Users\\\\Public\\\\", "powershell", "cmd.exe", "wscript", "mshta")
| project Timestamp, DeviceName, AccountName, InitiatingProcessFileName, ProcessCommandLine
| sort by Timestamp desc
\`\`\`

## 4. Multi-Country Sign-Ins Inside a Short Window (T1078)

Valid credential or session-token theft often shows up as the same identity authenticating from two distinct countries within an hour:

\`\`\`kql
// Sentinel: SigninLogs — same user authenticating from 2+ countries within 1h
SigninLogs
| where TimeGenerated > ago(24h)
| where ResultType == "0"
| extend Country = tostring(LocationDetails.countryOrRegion)
| where isnotempty(Country)
| summarize Countries = make_set(Country), IPs = make_set(IPAddress), CountryCount = dcount(Country)
    by UserPrincipalName, bin(TimeGenerated, 1h)
| where CountryCount >= 2
| sort by TimeGenerated desc
\`\`\`

**Tuning note:** Corporate VPNs, Apple Private Relay, and split-tunneling create noisy hits here. Enrich with ASN / corporate egress allowlists and check whether the sign-in used an existing refresh token vs. fresh MFA.

## Detection Engineering Checklist

| Step | Question to Answer Before Promoting a Hunt to an Alert |
|---|---|
| Signal | Does the query correlate *behavior* (e.g., failure + success) rather than a single noisy event? |
| Mapping | Which MITRE ATT&CK tactic and technique does this validate? |
| Noise | What legitimate admin tools or VPN ranges will trigger this in week one? |
| Response | What exact pivot fields (\`DeviceName\`, \`IPAddress\`, \`InitiatingProcessFileName\`) does a Tier-1 analyst need immediately? |

Writing KQL regularly changed how I approach offensive testing too: once you know exactly which process trees and identity anomalies stand out in telemetry, you immediately understand why noisy payloads get caught in minutes.
`,
  },
  {
    slug: "bluetooth-attack-surface-analysis-kali-linux",
    title: "Mapping the Bluetooth Attack Surface of Consumer Earbuds on Kali Linux",
    desc: "A hands-on wireless hardware lab inspecting Classic Bluetooth and BLE profiles on personal earbuds using Kali Linux, bluetoothctl, SDP enumeration, and RFCOMM/HFP AT commands.",
    publishedAt: "2026-08-19",
    readTime: "8 min read",
    domain: "offensive",
    tags: ["wireless", "hardware", "kali linux"],
    featured: false,
    content: `
> **Scope:** This hardware exercise was performed exclusively on my own personal earbuds in an isolated home lab. Never probe, pair with, or fuzz Bluetooth devices you do not own.

Most of my day-to-day security work sits in TCP/IP networks, web apps, and cloud databases. I wanted to step outside IP-based protocols and examine what a real consumer wireless peripheral actually exposes over the air — so I pointed Kali Linux's BlueZ stack at my own earbuds.

## Why Bluetooth Is an Interesting Attack Surface

Bluetooth is actually two distinct protocol stacks sharing the 2.4 GHz band:

- **Bluetooth Classic (BR/EDR):** Used for audio streaming (**A2DP**), media control (**AVRCP**), and voice/telephony (**HFP/HSP**), carried over L2CAP and serial-like **RFCOMM** channels.
- **Bluetooth Low Energy (BLE):** Used for companion apps, battery telemetry, and firmware updates over **GATT** services and characteristics.

Because earbuds are designed to pair quickly with phones and laptops with no screen or keyboard, they frequently rely on **Just Works** pairing (no PIN confirmation) and expose legacy AT-command parsers over the Hands-Free Profile (HFP).

## Step 1: Discovery and Device Profiling with \`bluetoothctl\`

Starting with Kali's \`bluetoothctl\` interactive shell, I put the earbuds into pairing mode and inspected their advertised metadata:

\`\`\`bash
sudo systemctl start bluetooth
bluetoothctl
[bluetooth]# power on
[bluetooth]# scan on
# Wait for target MAC address, then stop scan
[bluetooth]# scan off
[bluetooth]# info AA:BB:CC:DD:EE:FF
\`\`\`

\`info\` immediately reveals the device class, whether it exposes Classic vs. BLE, its advertised UUIDs, and whether bonding/pairing is currently active.

## Step 2: Enumerating Services and RFCOMM Channels (SDP)

Every Classic Bluetooth device runs a **Service Discovery Protocol (SDP)** database listing which profiles live on which RFCOMM channel numbers:

\`\`\`bash
# Enumerate exposed Classic Bluetooth profiles and RFCOMM channels
sdptool browse AA:BB:CC:DD:EE:FF
\`\`\`

On consumer audio peripherals, you typically see:

| Profile | UUID | Purpose | Security Relevance |
|---|---|---|---|
| A2DP Sink | \`0x110B\` | Audio playback | Audio injection if unauthorized pairing succeeds |
| AVRCP | \`0x110E\` | Play / pause / volume control | Media state manipulation |
| Hands-Free (HFP) | \`0x111E\` | Call audio & AT commands | Legacy parser surface (AT command handling, battery/dial triggers) |
| Serial Port / Vendor SPP | Custom UUID | Companion app control & OTA updates | Potential unauthenticated config or firmware update surface |

## Step 3: Inspecting RFCOMM and HFP AT Commands

The Hands-Free Profile speaks plain-text **AT commands** over an RFCOMM serial channel (originally inherited from dial-up modems). Once paired with my own device, binding an RFCOMM channel lets you observe how the earbuds negotiate capabilities:

\`\`\`bash
# Bind paired device's HFP RFCOMM channel (example channel 1)
sudo rfcomm bind 0 AA:BB:CC:DD:EE:FF 1

# Observe HFP negotiation / AT command traffic cleanly with btmon in another terminal
sudo btmon
\`\`\`

Watching \`btmon\` while connecting shows the real handshake: \`AT+BRSF\` (supported features), \`AT+CIND\` (call/signal/battery indicators), \`AT+CMER\` (event reporting), and vendor-specific extensions like \`AT+IPHONEACCEV\` or \`AT+XAPL\` for battery reporting.

## What Makes Consumer Audio Devices Vulnerable in Practice

Working through the actual protocol handshakes highlighted three concrete security lessons:

1. **Pairing state is the primary trust boundary.** Devices that automatically re-enter discoverable/Just Works pairing mode when their primary phone is out of range create a short physical-proximity hijack window.
2. **Legacy command parsers live inside tiny MCUs.** HFP AT parsers and vendor SPP protocols are written in C on constrained firmware — historically a fertile ground for buffer overflows, unexpected command execution, or forced call/assistant triggers.
3. **Observability starts with \`btmon\`.** Just like Wireshark demystifies TCP/HTTP, running \`btmon\` (and exporting BTSnoop captures into Wireshark) turns "wireless magic" into readable frames.

## Takeaways

Stepping down to the Bluetooth stack reinforced the same habit I rely on in web and network security: enumerate what is actually advertised, read the raw protocol exchange (\`btmon\` / Wireshark), and verify where authentication boundaries truly live instead of assuming defaults are safe.
`,
  },
  {
    slug: "building-a-production-mail-server-on-kali-linux",
    title: "Building a Production Mail Server on Kali Linux from Scratch",
    desc: "A full walkthrough: Postfix setup, Brevo relay configuration, DKIM key generation, SPF/DMARC record publishing, and testing deliverability — all on a custom domain.",
    publishedAt: "2026-06-29",
    readTime: "12 min read",
    domain: "infra",
    tags: ["smtp", "infrastructure", "kali linux"],
    featured: false,
    content: `
## Why Build a Mail Server?

Most people never touch the guts of email. You type an address, hit send, and magic happens. But for a security researcher, "magic" is just a gap in understanding.

I wanted to know exactly what happens when an email leaves my server and lands in someone's inbox — the chain of trust, the authentication handshakes, and every failure point along the way.

So I built one.

## The Architecture

\`\`\`
┌─────────────┐     ┌──────────┐     ┌───────────┐
│  Kali Linux  │────▶│  Postfix  │────▶│  Brevo    │
│  (MTA)       │     │  (SMTP)   │     │  (Relay)  │
└─────────────┘     └──────────┘     └───────────┘
                           │
                           ▼
                    ┌───────────┐
                    │  DNS      │
                    │  SPF      │
                    │  DKIM     │
                    │  DMARC    │
                    └───────────┘
\`\`\`

The stack is straightforward:

- **Kali Linux** — the OS, acting as the Mail Transfer Agent (MTA)
- **Postfix** — the SMTP server that queues and delivers outbound mail
- **Brevo** — the SMTP relay (smarthost) that handles final delivery to providers like Gmail, Outlook, and ProtonMail
- **DNS records** — SPF, DKIM, and DMARC prove to receiving servers that the email actually came from me

## Step 1: Setting Up Postfix

Postfix handles the heavy lifting. It listens for outgoing mail, queues it, and forwards it to the relay.

\`\`\`bash
sudo apt update && sudo apt install postfix -y
\`\`\`

During installation, select **"Internet Site"** and set the system mail name to your domain (\`vincentiwuno.me\`).

The main config file lives at \`/etc/postfix/main.cf\`. Here's the minimal setup:

\`\`\`bash
# /etc/postfix/main.cf
myhostname = kali.vincentiwuno.me
mydomain = vincentiwuno.me
myorigin = $mydomain
inet_interfaces = all
inet_protocols = ipv4
mydestination = $myhostname, localhost.$mydomain, $mydomain
\`\`\`

But we're not delivering directly to the internet. Why? Because most residential IPs are blacklisted, and running a fully open MTA requires dedicated infrastructure, reverse DNS, and careful reputation management. Using a relay is the pragmatic choice.

## Step 2: Configuring the Relay (Brevo)

Brevo (formerly Sendinblue) provides SMTP relay credentials. You generate them in the Brevo dashboard under **SMTP & API**.

Add these lines to \`/etc/postfix/main.cf\`:

\`\`\`bash
# Relay configuration
relayhost = [smtp-relay.brevo.com]:587
smtp_use_tls = yes
smtp_sasl_auth_enable = yes
smtp_sasl_password_maps = hash:/etc/postfix/sasl_passwd
smtp_sasl_security_options = noanonymous
smtp_tls_CAfile = /etc/ssl/certs/ca-certificates.crt
\`\`\`

Now create the SASL password file:

\`\`\`bash
echo "[smtp-relay.brevo.com]:587 your_brevo_login:your_brevo_password" | sudo tee /etc/postfix/sasl_passwd
sudo postmap hash:/etc/postfix/sasl_passwd
sudo chmod 600 /etc/postfix/sasl_passwd /etc/postfix/sasl_passwd.db
\`\`\`

Restart Postfix:

\`\`\`bash
sudo systemctl restart postfix
\`\`\`

At this point, you can send email. But it'll go straight to spam — or get rejected entirely — because receiving servers have no way to verify that \`vincentiwuno.me\` actually authorised \`kali.vincentiwuno.me\` to send mail on its behalf.

That's where email authentication comes in.

## Step 3: SPF — Sender Policy Framework

SPF tells receiving servers: "These are the only IPs authorised to send email for this domain."

My \`vincentiwuno.me\` domain is managed through **Namecheap**. I added a TXT record:

\`\`\`txt
Record type: TXT
Host: @
Value: v=spf1 include:spf.brevo.com ~all
\`\`\`

This says: "Only Brevo's SMTP servers are allowed to send as \`vincentiwuno.me\`. Everything else gets a soft fail (\`~all\`)."

To verify it's live:

\`\`\`bash
dig TXT vincentiwuno.me +short
"v=spf1 include:spf.brevo.com ~all"
\`\`\`

## Step 4: DKIM — DomainKeys Identified Mail

DKIM adds a cryptographic signature to every outgoing email. Receiving servers decrypt it using a public key published in your DNS. If it matches, the email hasn't been tampered with.

Generate a DKIM key pair:

\`\`\`bash
sudo apt install opendkim opendkim-tools -y
sudo mkdir -p /etc/opendkim/keys/vincentiwuno.me
cd /etc/opendkim/keys/vincentiwuno.me
sudo opendkim-genkey -s default -d vincentiwuno.me
sudo chown -R opendkim:opendkim /etc/opendkim
\`\`\`

This creates two files:

- \`default.private\` — the private key (keep this secret)
- \`default.txt\` — the public key to publish in DNS

The public key file looks like this:

\`\`\`
default._domainkey IN TXT "v=DKIM1; h=sha256; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC..."
\`\`\`

Publish it in Namecheap:

\`\`\`txt
Record type: TXT
Host: default._domainkey
Value: v=DKIM1; h=sha256; k=rsa; p=MIGfMA0...
\`\`\`

Now configure Postfix to sign outgoing mail with DKIM:

\`\`\`bash
# /etc/postfix/main.cf
milter_default_action = accept
milter_protocol = 6
smtpd_milters = inet:localhost:8891
non_smtpd_milters = inet:localhost:8891
\`\`\`

Configure \`/etc/opendkim.conf\`:

\`\`\`
Domain vincentiwuno.me
KeyFile /etc/opendkim/keys/vincentiwuno.me/default.private
Selector default
Socket inet:8891@localhost
\`\`\`

Restart both services:

\`\`\`bash
sudo systemctl restart opendkim postfix
\`\`\`

Verify DKIM is signing:

\`\`\`bash
sudo opendkim-testkey -d vincentiwuno.me -s default -vvv
\`\`\`

If everything's right, you'll see \`key OK\`.

## Step 5: DMARC — Domain-based Message Authentication, Reporting & Conformance

DMARC tells receiving servers what to do when SPF or DKIM fails. It also sends you reports so you can see who's trying to spoof your domain.

\`\`\`txt
Record type: TXT
Host: _dmarc
Value: v=DMARC1; p=quarantine; sp=quarantine; rua=mailto:dmarc-reports@vincentiwuno.me; pct=100; fo=1
\`\`\`

Breaking this down:

- \`p=quarantine\` — if authentication fails, send the email to spam (vs \`none\` or \`reject\`)
- \`sp=quarantine\` — same policy for subdomains
- \`rua=mailto:...\` — send aggregate reports to this address
- \`pct=100\` — apply to 100% of email
- \`fo=1\` — generate reports if either SPF or DKIM fails

## Step 6: Testing Deliverability

I sent test emails to several providers:

\`\`\`bash
echo "Testing SPF, DKIM, and DMARC configuration" | mail -s "Email Authentication Test" mypersonal@gmail.com
\`\`\`

Then checked the full headers:

\`\`\`
Authentication-Results: mx.google.com;
       spf=pass (google.com: domain of 0xvince@vincentiwuno.me designates 139.99.99.99 as permitted sender) smtp.mailfrom=0xvince@vincentiwuno.me;
       dkim=pass header.i=@vincentiwuno.me header.s=default;
       dmarc=pass (p=QUARANTINE sp=QUARANTINE dis=NONE)
\`\`\`

All three passed. Zero emails landed in spam.

## Results

After the full setup:

- **SPF**: Pass
- **DKIM**: Pass
- **DMARC**: Pass
- **Deliverability**: 100% inbox rate across Gmail, Outlook, and ProtonMail
- **Spam folder**: 0/20 test emails

The full authentication chain:

\`\`\`
Email → Postfix signs (DKIM) → Relay to Brevo → SPF check → DKIM verify → DMARC policy → Inbox
\`\`\`

## What I Learned

Building a mail server from scratch demystifies the single most-used protocol on the internet. A few takeaways:

1. **Email security is a chain** — SPF, DKIM, and DMARC are worthless alone. Together, they form a trust layer that makes spoofing extremely difficult.

2. **Relays are not cheating** — Using Brevo (or SendGrid, or AWS SES) is standard practice. Direct-to-internet SMTP from a residential IP is a losing battle.

3. **Testing is everything** — Tools like \`swaks\`, \`mail-tester.com\`, and raw header inspection are invaluable for debugging.

4. **DNS propagation is slow** — Record changes can take 5 minutes to 48 hours. Patience matters.

The full config is reproducible in under an hour on a fresh Kali install. Every command, every DNS record, every test — documented and repeatable.
`,
  },
  {
    slug: "gophish-lab-simulating-phishing-campaigns",
    title: "GoPhish Lab: Testing a Phishing Telemetry Pipeline End-to-End",
    desc: "Setting up GoPhish on Kali against self-owned test mailboxes — configuring SMTP relays, tracking pixels, credential-capture handlers, and the log artifacts SOC analysts look for.",
    publishedAt: "2026-06-25",
    readTime: "9 min read",
    domain: "offensive",
    tags: ["phishing", "red team", "gophish"],
    featured: false,
    content: `
> **Scope:** This is the walkthrough from my own lab, run against mailboxes I control. GoPhish is for authorised simulations only on infrastructure you own or have explicit written permission to test — never send phishing to people without consent.

Phishing is the most reliable initial-access vector there is, so if you want to understand it — offensively or defensively — you need to run it in a controlled environment and see the actual numbers. GoPhish is the standard open-source framework for that: it handles senders, target groups, email templates, landing pages, and tracking, and it gives you a dashboard that shows exactly how people respond.

I ran this entirely on Kali, against mailboxes I control. Here's how the pieces fit together.

## What You Need

Before touching GoPhish, line up the plumbing:

- **A domain you own.** Don't use your real primary domain — that defeats the realism. Buy a lookalike or throwaway registered to your lab.
- **A sending IP that isn't blacklisted.** Residential IPs and most cloud ranges go straight to spam. This is the single biggest reason simulations fail.
- **An SMTP relay.** Brevo, AWS SES, or SendGrid handle reputation so your mail actually lands. GoPhish connects to it as a smart host.
- **DNS records on the sending domain:** SPF, DKIM, DMARC — the same trio from my mail-server post. If you skip these, everything you send is flagged and your results are meaningless.

If the sending infrastructure is weak, the campaign data tells you about your IP reputation, not human behaviour. Get delivery right first.

## Deploying GoPhish on Kali

Grab the latest release from the GitHub page rather than trusting an APT package, so you're on a current build:

\`\`\`bash
cd ~/Downloads
tar -xzf gophish-vX.X-linux-64bit.tar.gz
sudo mv gophish /opt/
cd /opt/gophish
\`\`\`

The admin UI runs over HTTPS with a self-signed cert generated on first launch. The included \`gophish.json\` controls the bind address and the phishing server URL:

\`\`\`json
{
  "admin_server": { "listen_url": "0.0.0.0:3333", "tls_cert": "gophish.crt" },
  "phish_server": { "listen_url": "0.0.0.0:80" }
}
\`\`\`

Start it and open the admin interface on port 3333:

\`\`\`bash
sudo ./gophish
# admin UI: https://localhost:3333  (password is printed to stdout on first run)
\`\`\`

## The Moving Parts

GoPhish composes a campaign out of five things. Understanding the model is most of the work.

- **SMTP Status / Sending Profile** — *how* mail leaves: relay host, port, username, password, and the "From" address.
- **Users & Groups** — your targets. In a lab, that's mailboxes you own.
- **Landing Pages** — the page a victim lands on, usually a cloned login form that captures submissions.
- **Email Templates** — the lure. GoPhish injects tracking pixels and links automatically.
- **Campaigns** — binds the four above together and launches.

## Step 1: Sending Profile

In the UI, New Profile → set the interface (your sending domain), the relay's host and port (587 with STARTTLS for most providers), and SMTP credentials. Hit *Send Test Email* — GoPhish gives a clear pass/fail and the raw SMTP conversation on failure, which is where you'll debug most of your delivery issues.

## Step 2: The Landing Page

The fastest route is *Clone Site*: give it a URL and GoPhish fetches the HTML. That rarely captures POSTed credentials, because the original form submits to the real server. You edit the captured HTML so the form posts to GoPhish's capture handler instead:

\`\`\`html
<form method="POST" action="/submit?{{ .GUID }}">
  <input type="hidden" name="data" value="{{ .Rhost }} {{ .Rtime }}" />
  <input type="text" name="username" />
  <input type="password" name="password" />
</form>
\`\`\`

The \`{{ .GUID }}\` is the tracking token GoPhish stamps on every link — it's how a credential submission gets tied back to a specific target. After capture, set a *Redirect URL* pointing at the genuine site so the victim lands somewhere normal and doesn't notice.

## Step 3: The Email Template

Templates use GoTemplate variables — \`{{ .Email.FirstName }}\`, \`{{ .BaseURL }}\` — so each send is personalised. Two things GoPhish handles for you and you should understand anyway:

- A **tracking pixel** is auto-added to measure opens.
- Every link is rewritten through \`{{ .BaseURL }}\` so clicks route through your GoPhish server and get recorded.

Make the single-target link red in the preview (there's a checkbox) so you can eyeball where it actually points.

## Step 4: Testing the Telemetry Funnel Against My Own Mailboxes

Because this lab was run **exclusively against test mailboxes I own and clicked myself**, the dashboard percentages don't measure human susceptibility — and I'm not going to pretend self-clicks are a behavioural study.

What a self-owned lab run *does* verify cleanly is every technical stage of the pipeline and the exact telemetry each step leaves behind:

| Stage | Trigger Verified in Lab | Artifact Visible to a Defender |
|---|---|---|
| Email sent | Postfix → Brevo relay delivers to inbox | \`MAIL FROM\`, \`Return-Path\`, and \`DKIM-Signature\` \`d=\` domain |
| Email opened | Mail client loads auto-injected \`1x1\` tracking pixel | External image GET request carrying a unique \`rid=\` parameter |
| Link clicked | Target follows GoPhish-rewritten \`{{ .BaseURL }}\` URL | Proxy/DNS log hitting a non-brand domain with tracking query string |
| Form submitted | Cloned login POSTs to \`/submit?{{ .GUID }}\`, then redirects | HTTP POST containing form fields to an unrecognised host followed by 302 to the real site |

## Defensive Takeaways

- **Check the sending domain, not the display name.** The "From" *label* is free text; the actual \`MAIL FROM\` and DKIM \`d=\` domain are the truth — which is exactly what SPF/DKIM/DMARC exist to expose.
- **Inspect rewritten links and query tokens.** The \`{{ .BaseURL }}\` host and per-recipient tracking token (\`rid=\` / \`GUID\`) stand out immediately in both hover previews and web-proxy logs.
- **Treat a credential POST to a third-party host as a full account compromise.** The response playbook is: revoke active sessions/refresh tokens, rotate the password from a known-good device, and check sign-in logs for anomalous IP/ASN follow-ups.

## What I Learned

Running GoPhish end to end on my own infrastructure stripped away the mystery on both sides. Delivery depends entirely on clean SMTP authentication (SPF/DKIM/DMARC and relay reputation), and seeing every HTTP request GoPhish generates makes it much easier to spot phishing infrastructure and credential-harvesting POSTs when triaging alerts in a SOC.
`,
  },
  {
    slug: "spf-dkim-dmarc-what-they-actually-do",
    title: "SPF, DKIM, DMARC — What They Actually Do and How to Break Them",
    desc: "Not just definitions — a practical look at how email authentication works at the packet level, and what happens when each record is misconfigured.",
    publishedAt: "2026-06-20",
    readTime: "10 min read",
    domain: "infra",
    tags: ["dns", "email security", "smtp"],
    featured: false,
    content: `
Most explanations of SPF, DKIM, and DMARC stop at "add these TXT records and email is secure." That's not wrong, but it hides the parts that actually matter to a researcher: *what each protocol does and doesn't verify*, and the specific ways each one quietly breaks.

This is the packet-level view — and the failure modes.

## The Mental Model

Three protocols, three different questions:

- **SPF** asks: *is this server allowed to send for the envelope-from domain?*
- **DKIM** asks: *was this message signed by the private key behind the header \`d=\` domain, and has it been altered since?*
- **DMARC** asks: *do SPF/DKIM actually line up with the domain the human sees in the From header — and if not, what should the receiver do?*

None of them, on its own, proves the visible sender is legitimate. That gap is where the whole game is played.

## SPF — Envelope Sender, Not the From Header

SPF is evaluated against the SMTP \`MAIL FROM\` (the *envelope* sender, visible in the \`Return-Path\`), **not** the \`From:\` header a user reads. That distinction surprises people and is exactly why SPF alone is trivially spoofable: an attacker can put your brand in the \`From:\` header while the envelope sender is a domain they control and SPF happily passes.

A record like \`v=spf1 include:_spf.example.com ip4:1.2.3.4 -all\` is a small program. \`include\` chains to another domain's SPF, \`ip4\`/\`ip6\` allow literal addresses, and the qualifier \`+\`/\`-\`/\`~\`/\`?\` sets the verdict.

### The failure modes

- **The 10-lookup limit.** SPF allows at most 10 DNS lookups per check. Chain enough \`include\`s (common once a SaaS provider layers CRM, marketing, and support tools) and you cross 10 — the receiver returns \`permerror\` and the check hard-fails. Fix it by inlining static \`ip4\` ranges instead of includes, or use a flattening service *carefully* — flattening has its own spoofing trade-offs.
- **The \`+all\` footgun.** \`+all\` means "any server on the internet is authorised." It appears in misconfigured zones constantly. Use \`-all\` (hard fail) once you're sure your senders are complete.
- **Forwarders break it.** When a mailing list or forwarder re-sends your mail from a different IP, SPF can fail because the new sender isn't in your list. This is *alignment*, and it's DKIM/DMARC's job, not SPF's.

## DKIM — A Cryptographic Seal on Headers and Body

DKIM hashes selected headers plus the body, signs that hash with the domain's private key, and drops the signature into a \`DKIM-Signature\` header. The receiver extracts the \`d=\` (domain) and \`s=\` (selector) tags, queries \`s._domainkey.d\` in DNS for the public key, and verifies. \`bh=\` covers the body; \`b=\` covers the signed headers.

### The failure modes

- **Signature stripping in transit.** Naive relays and mailing lists can remove or reformat the \`DKIM-Signature\` header, or a proxy that edits the subject line will change a signed header and blow the verification. Nothing is "hacked" — the seal is just broken by normal handling.
- **Selector hygiene.** Keys live under selectors (\`default\`, \`s1\`, \`google\`). If you decommission a sending service and leave an old selector pointing at a leaked key, you've published an attacker's signing key under your own domain. Audit selectors like you audit subdomains.
- **Sub-key disclosure via logging.** The signature is in a header, so anything that logs full headers (proxies, debug relays, mail archiving tools) leaks your signed messages. Not a break, but a real operational footgun worth calling out in a report.

## DMARC — The Protocol That Ties It Together

DMARC is the layer that finally compares the authentication results against the domain in the visible \`From:\` header. A message passes DMARC only when it passes SPF **and aligns**, or passes DKIM **and aligns**.

### Alignment is the whole point

- **SPF alignment** compares the envelope domain to the From domain.
- **DKIM alignment** compares the \`d=\` domain to the From domain.
- Two modes: \`s\` (strict — exact domain match) and \`r\` (relaxed — same organisational domain, subdomains allowed).

Real attack pattern: a message can pass SPF *and* DKIM yet still fail DMARC if neither domain aligns with the From header. Plenty of "authentication passed" phish live right here — technically signed, but by a domain that isn't the brand in the header. That's the signal DMARC gives receivers to apply your \`p=quarantine\` or \`p=reject\` policy.

### The escalation path

\`\`\`txt
p=none      # monitor only — you get aggregate (rua) reports, nothing is rejected
p=quarantine # move failures to spam
p=reject     # bounce failures
\`\`\`

Go \`none → quarantine → reject\` *only after reading your DMARC reports*, because jumping to \`reject\` while a legitimate third-party sender (your billing tool, your CRM) isn't aligned will bounce real mail. Aggregate XML reports show you every source sending as your domain and whether it authenticates — that's the data you escalate on.

## Building a Lab to See This Yourself

You don't need much to watch this happen. Start from a **correct** send, then break each piece and read the difference.

Here's a real message from my production setup (Postfix → Brevo relay, SPF/DKIM/DMARC configured), read through Gmail's **"Show original"**:

\`\`\`txt
From:       0xvince <0xvince@vincentiwuno.me>
Subject:    Hello from 0xvince welcome
mailed-by:  hb.d.sender-sib.com     # the envelope/relay domain (Brevo's infra)
signed-by:  vincentiwuno.me         # the DKIM d= domain — aligns with From
Security:   Standard encryption (TLS)
\`\`\`

That \`mailed-by\` vs \`signed-by\` split is the alignment story in plain English. Gmail tells you the mail physically left Brevo's infrastructure (\`mailed-by\`) but was *signed* by \`vincentiwuno.me\` (\`signed-by\`) — the same domain the human sees in \`From\`. DMARC's whole job is to enforce that the signing domain aligns with the visible sender, and here it does, so the authentication actually means something.

Now **break it on purpose** and watch the verdict change:

\`\`\`bash
# SPF hard-fail: send from a server not listed in the domain's SPF record
swaks --to you@gmail.com --from lab@yourdomain.com --server some-unlisted-host:25

# "Passes but doesn't align": DKIM verifies against a d= domain that is NOT the
# From domain — the classic authenticated-spoof shape.
\`\`\`

Open **"Show original"** again and read the raw \`Authentication-Results:\` header. A misaligned send comes back looking like this:

\`\`\`txt
Authentication-Results: mx.google.com;
  spf=fail (sender IP is not authorised) smtp.mailfrom=<unlisted-host>;
  dkim=pass header.d=<some-other-domain>;
  dmarc=fail action=oreject header.from=<your-brand>
\`\`\`

\`dkim=pass\` is genuine — but the \`d=\` domain doesn't line up with \`From\`, so \`dmarc=fail\`. The mail is cryptographically valid and still rejected, because it isn't *yours*. That one header is the clearest proof of why SPF and DKIM alone aren't enough, and why DMARC is the layer that ties them to what the reader actually sees.

## What I Learned

The three protocols aren't redundant checks of the same thing — they answer different questions and fail in different ways. SPF is about the sending *server*, DKIM about message *integrity*, and DMARC about whether either actually corresponds to the domain the human sees. Most people stop at "I added the records." The research starts when you deliberately break each one and watch the verdict headers change.`,
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function getPublishedPosts(): BlogPost[] {
  return blogPosts.filter((p) => !p.content.includes("Coming Soon"))
}

export function getUpcomingPosts(): BlogPost[] {
  return blogPosts.filter((p) => p.content.includes("Coming Soon"))
}
