// lib/data.ts

import { FaGithub, FaLinkedin, FaInstagram, FaXTwitter, FaEnvelope, FaTrophy } from "react-icons/fa6"
import { SiTryhackme, SiHackthebox } from "react-icons/si"

export type SecurityDomain = "secops" | "appsec" | "offensive" | "infra"

export const DOMAIN_META: Record<
  SecurityDomain,
  { label: string; shortLabel: string; color: string; bg: string; border: string }
> = {
  secops: {
    label: "SecOps / SOC",
    shortLabel: "secops",
    color: "rgba(52,211,153,1)",
    bg: "rgba(52,211,153,0.10)",
    border: "rgba(52,211,153,0.22)",
  },
  appsec: {
    label: "AppSec / DevSecOps",
    shortLabel: "appsec",
    color: "rgba(162,155,254,1)",
    bg: "rgba(108,92,231,0.12)",
    border: "rgba(108,92,231,0.25)",
  },
  offensive: {
    label: "Offensive / Red Team",
    shortLabel: "offensive",
    color: "rgba(248,113,113,1)",
    bg: "rgba(248,113,113,0.10)",
    border: "rgba(248,113,113,0.22)",
  },
  infra: {
    label: "Systems & Infra",
    shortLabel: "systems",
    color: "rgba(251,191,36,1)",
    bg: "rgba(251,191,36,0.10)",
    border: "rgba(251,191,36,0.22)",
  },
}

export const navLinks = [
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "credentials", href: "#credentials" },
  { label: "experience", href: "#experience" },
  { label: "projects", href: "#projects" },
  { label: "hire", href: "#hire" },
  { label: "ctf", href: "#ctf" },
  { label: "blog", href: "/blog" },
  { label: "contact", href: "#contact" },
]

// ─────────────────────────────────────────
// SKILLS
// ─────────────────────────────────────────
export type Skill = {
  icon: string
  title: string
  desc: string
  tags: string[]
}
export const skills: Skill[] = [
  {
    icon: "01",
    title: "SOC & Detection Engineering",
    desc: "Alert triage, log analysis, threat hunting, and human-in-the-loop incident response automation.",
    tags: ["Microsoft Sentinel", "Defender XDR", "KQL", "SIEM / SOAR", "Incident Response", "Threat Hunting", "MITRE ATT&CK"],
  },
  {
    icon: "02",
    title: "Application Security & DevSecOps",
    desc: "Static analysis, SQL AST auditing, CI security gates, and OWASP Top 10 vulnerability testing.",
    tags: ["OWASP Top 10", "SAST / AST", "SARIF 2.1.0", "Supabase RLS", "IDOR / Auth Bypass", "SQLi / XSS / CSRF", "GitHub Actions"],
  },
  {
    icon: "03",
    title: "Offensive Security & Pentesting",
    desc: "Hands-on web, network, and privilege-escalation testing across lab infrastructure and CTFs.",
    tags: ["Burp Suite", "Nmap", "Metasploit", "SQLmap", "GoPhish", "Hydra", "Nikto", "Privilege Escalation"],
  },
  {
    icon: "04",
    title: "Security Automation & Systems",
    desc: "Shipping tested Python, Rust, and TypeScript tooling — telemetry daemons, parsers, and CLI scanners.",
    tags: ["Python", "Rust", "TypeScript", "Bash", "SQL", "FastAPI", "SQLite WAL", "libpg-query"],
  },
  {
    icon: "05",
    title: "Network & Linux Infrastructure",
    desc: "Packet-level inspection, Linux /proc & systemd internals, firewall containment, and authenticated mail.",
    tags: ["Wireshark", "tcpdump", "nftables", "systemd", "Linux /proc & PSI", "Postfix / SMTP", "SPF / DKIM / DMARC"],
  },
  {
    icon: "06",
    title: "OSINT & Wireless Recon",
    desc: "Passive and active attack-surface discovery across web assets, DNS, and consumer Bluetooth devices.",
    tags: ["Shodan", "Maltego", "theHarvester", "Google Dorking", "bluetoothctl", "RFCOMM / HFP"],
  },
  {
    icon: "07",
    title: "Reverse Engineering & Crypto",
    desc: "Static and dynamic binary inspection, debugging, and applied cryptography challenge analysis.",
    tags: ["GDB", "Ghidra", "x86/x64", "Binary Analysis", "CyberChef", "Cryptography"],
  },
  {
    icon: "08",
    title: "Full-Stack & Mobile Engineering",
    desc: "Building production apps with secure authentication, role-based data access, and payment flows.",
    tags: ["Next.js", "React", "React Native", "Flutter", "Supabase / Postgres", "REST APIs", "Clerk", "Docker"],
  },
  {
    icon: "09",
    title: "Systems & Lab Environments",
    desc: "Daily-driving Linux for security engineering, isolated virtual labs, and reproducible CI pipelines.",
    tags: ["Kali Linux", "Ubuntu", "Windows Server", "KVM / QEMU", "VirtualBox", "Git / GitHub"],
  },
]

// ─────────────────────────────────────────
// EXPERIENCE
// ─────────────────────────────────────────
export type ExperienceItem = {
  date: string
  title: string
  org: string
  type: "research" | "ctf" | "education" | "work"
  status: "current" | "completed"
  desc: string
  highlights?: string[]
  skills?: string[]
  link?: string
}
export const experience: ExperienceItem[] = [
  {
    date: "2026 — present",
    title: "Security Tooling Author & Independent Researcher",
    org: "Open-Source (MIT) · github.com/Vlex127",
    type: "research",
    status: "current",
    desc: "Designing and shipping open-source security automation, static analysis tools, and reproducible lab infrastructure spanning SOC incident response, AppSec/DevSecOps, email authentication, and wireless research.",
    highlights: [
      "Built SOAR-lite: a FastAPI + SQLite incident response engine that ingests SSH alerts via journald, enriches IPs with VirusTotal and AbuseIPDB (24h cache, fail-safe backoff), and gates nftables containment behind single-use HMAC-signed approvals (382 automated tests)",
      "Built supa-scan: a TypeScript/libpg-query SQL AST scanner detecting missing Supabase Row-Level Security, exposed service_role keys, and committed secrets with masked evidence, deterministic JSON/SARIF 2.1.0 output, and a SHA-pinned GitHub Action (115+ tests)",
      "Built SecureOps MCP: a local-first Model Context Protocol security auditor combining regex, Python AST, file, and dependency analyzers with SARIF v2.1.0 reporting so source code never leaves the host",
      "Built Pulse: a single-binary Linux telemetry monitor in Rust and SQLite WAL with /proc smaps_rollup PSS attribution, memory PSI/swap I/O, monotonic leak detection, journald crash recovery, and a hardened loopback-only TcpListener dashboard (40 cargo tests, 0 clippy warnings)",
      "Deployed an authenticated Postfix + Brevo SMTP stack on vincentiwuno.me passing SPF, DKIM, and DMARC with 100% inbox delivery (0/20 spam), plus a self-hosted GoPhish lab on test mailboxes to study phishing delivery and detection signals",
      "Conducted Bluetooth attack-surface analysis on personal hardware using Kali Linux, bluetoothctl, and RFCOMM/HFP AT commands",
    ],
    skills: ["Python", "Rust", "TypeScript", "FastAPI", "SQLite WAL", "libpg-query", "SARIF 2.1.0", "nftables", "systemd", "MCP"],
    link: "https://github.com/Vlex127",
  },
  {
    date: "2025 — present",
    title: "Tech Lead & Full Stack Software Engineer",
    org: "Olympus Tech",
    type: "work",
    status: "current",
    desc: "Lead end-to-end engineering across a subscription learning management system (web + React Native mobile) — applying an application-security mindset directly to authentication, Postgres data access, payment webhooks, and deployment pipelines.",
    highlights: [
      "Architected and maintain production Next.js, React, TypeScript, and React Native (Expo Router) applications backed by Supabase (PostgreSQL)",
      "Implemented Clerk authentication, role-aware access controls, and Paystack subscription payment flows across web and mobile clients",
      "Automated the delivery and reporting workflow, reducing turnaround from hours to minutes while shipping 20+ production features and REST APIs",
      "Standardized UI and frontend patterns with a shared component library, accelerating feature delivery and onboarding",
    ],
    skills: ["Next.js", "React", "React Native", "TypeScript", "Supabase / Postgres", "Clerk Auth", "REST APIs", "Docker", "CI/CD"],
  },
  {
    date: "2025 — present",
    title: "Security Operations & Competitive CTF Practitioner",
    org: "Microsoft SC-200 · HackerDNA (#1 NG) · HackTheBox · TryHackMe",
    type: "ctf",
    status: "current",
    desc: "Combining defensive SOC operations training with hands-on offensive labs across web exploitation, privilege escalation, log analysis, incident response, and cryptography.",
    highlights: [
      "Earned Microsoft Certified: Security Operations Analyst Associate (SC-200) — hands-on with Microsoft Sentinel, Microsoft Defender XDR, KQL threat hunting, and MITRE ATT&CK",
      "Achieved Senior rank and #1 in Nigeria on HackerDNA across SQL injection, authentication bypass, IDOR, LFI/path traversal, session tampering, and incident-response labs",
      "Completed 40+ TryHackMe rooms and 12+ HackTheBox machines spanning Linux/Windows privilege escalation, web exploitation, forensics, OSINT, and binary analysis",
      "Authored picoCTF 2026 cryptography writeups and reproduced OWASP Top 10 vulnerability classes in isolated local targets (including OWASP Juice Shop)",
    ],
    skills: ["Microsoft Sentinel", "Defender XDR", "KQL", "Burp Suite", "Wireshark", "GDB", "SQLmap", "MITRE ATT&CK"],
    link: "https://hackerdna.com/users/vlex127",
  },
  {
    date: "2023 — present",
    title: "Freelance Full-Stack & Mobile Developer",
    org: "Self-employed · Remote",
    type: "work",
    status: "current",
    desc: "Delivering production web and mobile software for clients and independent products — giving me fluency in reading real-world codebases, spotting auth/database flaws, and shipping fixes alongside developers.",
    highlights: [
      "Main developer on Smart House (Flutter, Riverpod, GoRouter), leading a full UI redesign and configuring domain email infrastructure",
      "Shipped production web and mobile products including SEO Auditor (live Next.js app), Havens Rental (Flutter + Supabase + Paystack), and Geo Attendance (GPS + Wi-Fi verification)",
      "Delivered client web applications using Next.js, TypeScript, Tailwind CSS, Supabase, and Paystack/Flutterwave payment integrations on Vercel",
    ],
    skills: ["Next.js", "TypeScript", "Flutter", "Supabase", "Paystack", "Vercel", "Git"],
  },
  {
    date: "2024 — 2028",
    title: "B.Sc. Computer Science & Systems Security Foundations",
    org: "Lagos State University (LASU) · CGPA 4.58 / 5.0",
    type: "education",
    status: "current",
    desc: "Undergraduate Computer Science program (300 Level, expected 2028) focused on networking, operating systems, algorithms, and software engineering — paired with a self-built Kali Linux home lab.",
    highlights: [
      "Maintained a 4.58 / 5.0 CGPA through 200 Level while shipping client software and open-source security tooling",
      "Built packet-level fluency in TCP/IP, DNS, HTTP, and SMTP using Wireshark, tcpdump, and isolated KVM/QEMU and VirtualBox lab networks",
      "Reproduced OWASP Top 10 vulnerabilities and wrote foundational Python security utilities (port scanners, log parsers, recon scripts)",
    ],
    skills: ["Computer Science", "TCP/IP & DNS", "Linux Administration", "Python", "Wireshark", "OWASP Top 10", "KVM / QEMU"],
  },
]

// ─────────────────────────────────────────
// PROJECTS
// ─────────────────────────────────────────
export type Project = {
  num: string
  title: string
  domain: SecurityDomain
  desc: string
  stack: string[]
  status: "live" | "active" | "lab" | "wip"
  impact?: string
  link?: string
  articleSlug?: string
  screenshot?: string
}
export const projects: Project[] = [
  {
    num: "01",
    title: "SOAR-lite Incident Response Engine",
    domain: "secops",
    desc: "Self-hosted SOAR engine built with FastAPI and SQLite. Tails failed SSH logins from journald to a loopback webhook, enriches source IPs through AbuseIPDB and VirusTotal with a 24h cache and fail-safe backoff, and evaluates YAML playbooks. Containment never runs blindly — blocks require an HMAC-signed, single-use TTL approval consumed by a separate root-owned nftables helper.",
    impact: "382 automated tests · network-namespace verified · append-only audit trail + HMAC human-in-the-loop containment.",
    stack: ["Python", "FastAPI", "SQLite", "Pydantic", "nftables", "VirusTotal", "AbuseIPDB"],
    status: "active",
    screenshot: "/projects/soar-lite.svg",
    link: "https://github.com/Vlex127/Soar-lite",
    articleSlug: "soar-lite-human-in-the-loop-incident-response",
  },
  {
    num: "02",
    title: "supa-scan — Supabase RLS & Secret Scanner",
    domain: "appsec",
    desc: "Parser-based application security scanner for Supabase and Postgres codebases. Uses libpg-query SQL AST parsing instead of fragile regexes to detect tables missing Row-Level Security, overly permissive policies, exposed service_role keys, and committed secrets with masked evidence. Ships as a CLI and SHA-pinned GitHub Action emitting deterministic JSON and SARIF 2.1.0.",
    impact: "115+ automated tests · SARIF 2.1.0 for GitHub Code Scanning · SHA-pinned GitHub Action (MIT).",
    stack: ["TypeScript", "Next.js", "libpg-query", "PostgreSQL RLS", "SARIF 2.1.0", "GitHub Actions"],
    status: "active",
    screenshot: "/projects/supa-scan.svg",
    link: "https://github.com/Vlex127/supa-scan",
    articleSlug: "supa-scan-auditing-supabase-rls-and-secrets",
  },
  {
    num: "03",
    title: "SecureOps MCP — Local AI Security Auditor",
    domain: "appsec",
    desc: "Local-first Model Context Protocol server enabling LLM-assisted static security audits without source code leaving the developer machine. Combines RegexScanner, Python ASTAnalyzer (eval/exec/pickle checks), FileScanner (.env unquoted secrets), and DepScanner across 5 structured MCP tools with path-traversal protection and SARIF v2.1.0 export.",
    impact: "14 rules · 39 regex patterns · Python AST checks · SARIF v2.1.0 with zero cloud code exfiltration.",
    stack: ["Python", "MCP", "AST", "Regex", "SARIF 2.1.0", "Docker"],
    status: "active",
    screenshot: "/projects/secureops.svg",
    link: "https://github.com/Vlex127/secureops-mcp",
    articleSlug: "secureops-mcp-local-first-security-auditing",
  },
  {
    num: "04",
    title: "Pulse — Linux System & Telemetry Monitor",
    domain: "infra",
    desc: "Single-binary Linux monitor in Rust and SQLite WAL running as a systemd service. Samples CPU, /proc/<pid>/smaps_rollup PSS memory attribution, swap I/O, and memory PSI every 10s; tracks process lifecycles across boots and suspends; flags monotonic memory leaks and MAD baseline anomalies; reconciles unclean crashes with journald; and renders an offline HTML5 Canvas dashboard plus a hardened loopback-only TcpListener UI.",
    impact: "40 cargo tests · 0 clippy warnings · verified against live SIGKILL and unclean-reboot SQLite WAL recovery drills (MIT).",
    stack: ["Rust", "SQLite WAL", "Linux /proc", "systemd", "HTML5 Canvas", "SMTP"],
    status: "active",
    screenshot: "/projects/pulse.svg",
    link: "https://github.com/Vlex127/pulse",
  },
  {
    num: "05",
    title: "Custom SMTP Mail Server & Auth Stack",
    domain: "infra",
    desc: "Production outbound mail architecture built from scratch using Postfix and a Brevo smarthost relay on Kali Linux, with aligned SPF, OpenDKIM cryptographic signing, and DMARC quarantine policy on vincentiwuno.me. Documented with raw DNS lookups and Gmail Authentication-Results headers.",
    impact: "SPF, DKIM, and DMARC all pass — 0/20 test emails hit spam across Gmail, Outlook, and ProtonMail.",
    stack: ["Postfix", "OpenDKIM", "Brevo", "DNS", "SPF / DKIM / DMARC", "Kali Linux"],
    status: "live",
    screenshot: "/projects/smtp.svg",
    articleSlug: "building-a-production-mail-server-on-kali-linux",
  },
  {
    num: "06",
    title: "GoPhish Simulation & Telemetry Lab",
    domain: "offensive",
    desc: "Isolated GoPhish deployment on Kali Linux run exclusively against my own test mailboxes to inspect phishing mechanics end to end — SMTP relay setup, tracking pixels, link rewriting, credential-capture forms, and the HTTP/header indicators SOC analysts use to detect them.",
    impact: "Verified full telemetry funnel (authenticated delivery → open pixel → rewritten link → capture & redirect) on self-owned test accounts.",
    stack: ["GoPhish", "SMTP", "HTML / CSS", "Kali Linux", "Email Security"],
    status: "lab",
    screenshot: "/projects/phishing.svg",
    articleSlug: "gophish-lab-simulating-phishing-campaigns",
  },
]

// ─────────────────────────────────────────
// CLIENT & WEB BUILDS (HIRE ME TO BUILD)
// ─────────────────────────────────────────
export type ClientProject = {
  title: string
  category: string
  url: string
  displayUrl: string
  desc: string
  stack: string[]
}
export const clientProjects: ClientProject[] = [
  {
    title: "SEO Auditor",
    category: "Web App · SaaS Tool",
    url: "https://seo-vincent.vercel.app",
    displayUrl: "seo-vincent.vercel.app",
    desc: "Live Next.js web application for auditing website SEO metadata, headings, and technical signals, built and deployed on Vercel.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
  },
  {
    title: "Smart House",
    category: "Mobile App & Email Infra",
    url: "https://smarthouseng.com",
    displayUrl: "smarthouseng.com",
    desc: "Main developer for the Smart House Flutter mobile app (Riverpod state management, GoRouter navigation), full UI redesign, and domain email setup.",
    stack: ["Flutter", "Dart", "Riverpod", "GoRouter", "Domain Email"],
  },
  {
    title: "Sophia Ukoni",
    category: "Client Web Build",
    url: "https://sophiaukoni.com",
    displayUrl: "sophiaukoni.com",
    desc: "Paid freelance web application built with responsive layouts, clean typography, and production deployment on Vercel.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
  },
]

// ─────────────────────────────────────────
// CERTIFICATIONS
// ─────────────────────────────────────────
export type Certification = {
  name: string
  credential: string
  issuer: string
  earned: string
  expires?: string
  skills: string[]
  verifyUrl: string
}
export const certifications: Certification[] = [
  {
    name: "Security Operations Analyst Associate",
    credential: "SC-200 · ID 55BB268B0197DF6A",
    issuer: "Microsoft",
    earned: "Aug 2026",
    expires: "Aug 2027",
    skills: ["Microsoft Sentinel", "Microsoft 365 Defender", "KQL", "Threat Hunting", "Incident Response", "MITRE ATT&CK"],
    verifyUrl: "https://learn.microsoft.com/en-us/users/vincentiwuno-6270/credentials/certification/security-operations-analyst",
  },
]

// ─────────────────────────────────────────
// SOCIAL LINKS
// ─────────────────────────────────────────
export const socialLinks = [
  { label: "GitHub", href: "https://github.com/Vlex127" },
  { label: "TryHackMe", href: "https://tryhackme.com/p/0xvince" },
  { label: "HackTheBox", href: "https://profile.hackthebox.com/profile/019fd33f-258c-71d2-8510-62d5bcd48ccc" },
  { label: "HackerDNA", href: "https://hackerdna.com/users/vlex127" },
  { label: "LinkedIn", href: "https://linkedin.com/in/vincentiwuno" },
  { label: "X", href: "https://X.com/0xvince1" },
]

// ─────────────────────────────────────────
// CONTACT LINKS
// ─────────────────────────────────────────
export const contactLinks = [
  { id: "email",     icon: FaEnvelope,   label: "0xvince@vincentiwuno.me",      href: "mailto:0xvince@vincentiwuno.me" },
  { id: "github",    icon: FaGithub,     label: "github.com/Vlex127",           href: "https://github.com/Vlex127" },
  { id: "twitter",   icon: FaXTwitter,   label: "@0xvince",                     href: "https://X.com/0xvince1" },
  { id: "linkedin",  icon: FaLinkedin,   label: "linkedin.com/in/vincentiwuno", href: "https://linkedin.com/in/vincentiwuno" },
  { id: "tryhackme", icon: SiTryhackme,  label: "tryhackme.com/p/0xvince",      href: "https://tryhackme.com/p/0xvince" },
  { id: "hackthebox",icon: SiHackthebox, label: "profile.hackthebox.com",       href: "https://profile.hackthebox.com/profile/019fd33f-258c-71d2-8510-62d5bcd48ccc" },
  { id: "hackerdna", icon: FaTrophy,     label: "hackerdna.com/users/vlex127",  href: "https://hackerdna.com/users/vlex127" },
  { id: "instagram", icon: FaInstagram,  label: "@0xvince1",                    href: "https://www.instagram.com/0xvince1" },
]
