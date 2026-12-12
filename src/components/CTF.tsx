import Link from "next/link"
import { AnimatedSection } from "./AnimatedSection"
import { TerminalWindow } from "./TerminalWindow"
import { DOMAIN_META } from "@/lib/data"
import { getPublishedPosts } from "@/lib/blog"

const platforms = [
  {
    name: "HackerDNA",
    handle: "@vlex127",
    href: "https://hackerdna.com/users/vlex127",
    stat: "#1 NG",
    sub: "senior rank · 20+ labs",
    color: "rgba(96,165,250,1)",
    bg: "rgba(96,165,250,0.10)",
    code: "DNA",
    desc: "Ranked #1 in Nigeria — SQLi auth bypass, IDOR, LFI, session tampering, and incident-response labs.",
  },
  {
    name: "TryHackMe",
    handle: "@0xvince",
    href: "https://tryhackme.com/p/0xvince",
    stat: "40+",
    sub: "rooms completed",
    color: "rgba(220,80,80,1)",
    bg: "rgba(220,80,80,0.08)",
    code: "THM",
    desc: "Structured offensive & defensive rooms spanning networking, Linux, OWASP Top 10, and SOC fundamentals.",
  },
  {
    name: "HackTheBox",
    handle: "@0xvince",
    href: "https://profile.hackthebox.com/profile/019fd33f-258c-71d2-8510-62d5bcd48ccc",
    stat: "12+",
    sub: "machines pwned",
    color: "rgba(159,239,0,1)",
    bg: "rgba(159,239,0,0.07)",
    code: "HTB",
    desc: "End-to-end machine exploitation — web footholds plus Linux and Windows privilege escalation.",
  },
  {
    name: "Competitions & Labs",
    handle: "picoCTF · Juice Shop",
    href: null,
    stat: "5+",
    sub: "challenge domains",
    color: "rgba(251,191,36,1)",
    bg: "rgba(251,191,36,0.08)",
    code: "CTF",
    desc: "Web · Log Analysis & IR · Crypto (picoCTF 2026) · Privilege Escalation · OSINT.",
  },
]

const skills = [
  { label: "Web Exploitation (OWASP Top 10)", level: "proficient",  pct: 88, color: "rgba(108,92,231,1)" },
  { label: "Log Analysis & SOC Triage (KQL)", level: "proficient",  pct: 85, color: "rgba(52,211,153,1)" },
  { label: "OSINT & Attack Surface Mapping",  level: "proficient",  pct: 85, color: "rgba(96,165,250,1)" },
  { label: "Linux & Windows PrivEsc",         level: "comfortable", pct: 74, color: "rgba(159,239,0,1)"  },
  { label: "Cryptography & Forensics",        level: "comfortable", pct: 68, color: "rgba(251,191,36,1)" },
  { label: "Binary Analysis / Reversing",     level: "familiar",    pct: 52, color: "rgba(220,80,80,1)"  },
]

const LEVEL_LABEL: Record<string, string> = {
  proficient: "proficient",
  comfortable: "comfortable",
  familiar: "familiar",
  learning: "in progress",
}

function PlatformCard({ p }: { p: typeof platforms[0] }) {
  return (
    <div className="group relative bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-xl overflow-hidden cursor-default transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.35)]">
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ background: `linear-gradient(to right, ${p.color}, transparent)` }}
      />

      <div className="relative z-10 p-6 flex flex-col h-full">
        {/* Badge + link */}
        <div className="flex items-start justify-between mb-5">
          <div
            className="px-2.5 h-9 rounded-lg flex items-center justify-center font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-[0.1em] border transition-all duration-300"
            style={{
              background: p.bg,
              borderColor: p.color.replace("1)", "0.25)"),
              color: p.color,
            }}
          >
            {p.code}
          </div>
          {p.href && (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-[family-name:var(--font-mono)] text-[9px] tracking-[0.12em] transition-colors duration-200 hover:underline underline-offset-2"
              style={{ color: p.color }}
            >
              profile ↗
            </a>
          )}
        </div>

        <div className="font-bold text-[13px] text-[var(--text-primary)] mb-0.5">{p.name}</div>
        {p.handle && (
          <div className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-tertiary)] mb-3">
            {p.handle}
          </div>
        )}
        <p className="text-[11px] text-[var(--text-tertiary)] leading-[1.7] mb-5 flex-1">{p.desc}</p>

        {/* Stat */}
        <div className="pt-4 border-t border-[var(--border-subtle)]">
          <div
            className="text-[32px] font-black leading-none tracking-[-1.5px]"
            style={{ color: p.color }}
          >
            {p.stat}
          </div>
          <div className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--text-tertiary)] tracking-[0.14em] mt-1.5 uppercase">
            {p.sub}
          </div>
        </div>
      </div>
    </div>
  )
}

function SkillBar({ label, level, pct, color }: { label: string; level: string; pct: number; color: string }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-secondary)] tracking-[0.08em]">
          {label}
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[10px] capitalize" style={{ color }}>
          {LEVEL_LABEL[level] ?? level}
        </span>
      </div>
      <div className="h-[3px] w-full bg-[var(--border-subtle)] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(to right, ${color.replace("1)", "0.6)")}, ${color})`,
          }}
        />
      </div>
    </div>
  )
}

export function CTF() {
  const latestWriteups = getPublishedPosts().slice(0, 5)

  return (
    <section id="ctf" className="py-[120px] px-6 md:px-12 bg-[var(--bg-surface)] relative overflow-hidden">
      {/* Background bloom */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse,rgba(108,92,231,0.04),transparent_70%)] pointer-events-none" />

      {/* ── HEADER ── */}
      <AnimatedSection>
        <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--accent-light)] tracking-[0.25em] lowercase mb-5 flex items-center gap-3">
          <span className="text-[var(--text-tertiary)]">{"//"}</span> capture the flag &amp; labs
          <span className="text-[var(--text-tertiary)]/40">— continuous practice</span>
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="flex items-end justify-between mb-4 flex-wrap gap-6">
          <h2 className="text-[clamp(36px,5vw,56px)] font-extrabold tracking-[-2px] leading-[1.05]">
            CTF &amp; Security Labs
          </h2>
          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)] tracking-[0.1em] max-w-[280px] leading-[1.8] text-right hidden md:block">
            hands-on attack &amp; detection practice across web, cloud, network, and SOC scenarios.
          </p>
        </div>
      </AnimatedSection>

      {/* Terminal intro */}
      <AnimatedSection delay={0.15}>
        <div className="mb-14 max-w-[640px]">
          <TerminalWindow label="0xvince ~ lab-status">
            <p><span className="text-[var(--accent-light)]">$</span> <span className="text-[var(--text-secondary)]">whoami</span></p>
            <p className="pl-2">→ sc-200 certified analyst · security tooling builder · #1 nigeria on hackerdna</p>
            <p className="mt-2"><span className="text-[var(--accent-light)]">$</span> <span className="text-[var(--text-secondary)]">cat methodology.txt</span></p>
            <p className="pl-2 leading-[1.7]">
              → Reproduce vulnerabilities in isolated labs, map them to MITRE ATT&amp;CK, and write either a detection query or an automated check to catch them.
            </p>
            <p className="mt-2"><span className="text-[var(--accent-light)]">$</span> <span className="text-emerald-400">status</span></p>
            <p className="pl-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-emerald-400">{getPublishedPosts().length} technical writeups published · actively competing</span>
            </p>
          </TerminalWindow>
        </div>
      </AnimatedSection>

      {/* ── PLATFORM CARDS ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20">
        {platforms.map((p) => (
          <PlatformCard key={p.name} p={p} />
        ))}
      </div>

      {/* ── SKILL BREAKDOWN + PUBLISHED WRITEUPS ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
        <AnimatedSection delay={0.1}>
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--accent-light)] tracking-[0.22em] uppercase mb-6">
              hands-on lab proficiency
            </p>
            <div className="space-y-5">
              {skills.map((s) => (
                <SkillBar key={s.label} {...s} />
              ))}
            </div>
            <p className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-tertiary)] mt-5 leading-[1.7]">
              self-assessed proficiency across lab and CTF environments — paired with verifiable public code and SC-200 credentials.
            </p>
          </div>
        </AnimatedSection>

        {/* ── PUBLISHED WRITEUPS (LINKED) ── */}
        <AnimatedSection delay={0.2}>
          <div>
            <div className="flex items-center justify-between mb-6">
              <p className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--accent-light)] tracking-[0.22em] uppercase">
                published technical writeups
              </p>
              <Link
                href="/blog"
                className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-tertiary)] hover:text-[var(--accent-light)] tracking-[0.1em] no-underline transition-colors duration-200"
              >
                all {getPublishedPosts().length} posts →
              </Link>
            </div>
            <div className="space-y-3">
              {latestWriteups.map((post) => {
                const domainCfg = DOMAIN_META[post.domain]
                return (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group flex items-start gap-3 p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-base)] hover:border-[var(--border-strong)] transition-all duration-300 no-underline"
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full mt-[6px] shrink-0"
                      style={{ background: domainCfg.color }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-[12.5px] font-medium text-[var(--text-secondary)] leading-[1.55] group-hover:text-[var(--text-primary)] transition-colors duration-200">
                        {post.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span
                          className="font-[family-name:var(--font-mono)] text-[9px] px-1.5 py-[2px] rounded-[3px] border tracking-[0.08em]"
                          style={{
                            color: domainCfg.color,
                            background: domainCfg.bg,
                            borderColor: domainCfg.border,
                          }}
                        >
                          {domainCfg.shortLabel}
                        </span>
                        <span className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--text-tertiary)] tracking-[0.08em]">
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--accent-light)] shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200 mt-[3px]">
                      read →
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* ── FOOTER CTA ── */}
      <AnimatedSection delay={0.2}>
        <div className="flex items-center justify-between flex-wrap gap-4 pt-10 border-t border-[var(--border-subtle)]">
          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)] tracking-[0.1em]">
            explore all writeups in{" "}
            <Link
              href="/blog"
              className="text-[var(--accent-light)] hover:underline underline-offset-2"
            >
              /blog ↗
            </Link>{" "}
            or follow updates on{" "}
            <a
              href="https://X.com/0xvince1"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-light)] hover:underline underline-offset-2"
            >
              @0xvince ↗
            </a>
          </p>
          <div className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-tertiary)] tracking-[0.12em]">
              actively competing &amp; documenting
            </span>
          </div>
        </div>
      </AnimatedSection>
    </section>
  )
}
