"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatedSection } from "./AnimatedSection"
import { Badge } from "./Badge"
import { DOMAIN_META, projects, type Project, type SecurityDomain } from "@/lib/data"

const STATUS_CONFIG = {
  live:   { label: "Live",        color: "rgba(52,211,153,1)",  bg: "rgba(52,211,153,0.10)", border: "rgba(52,211,153,0.20)", dot: true  },
  active: { label: "Active",      color: "rgba(108,92,231,1)",  bg: "rgba(108,92,231,0.12)", border: "rgba(108,92,231,0.22)", dot: true  },
  lab:    { label: "Lab",         color: "rgba(251,191,36,1)",  bg: "rgba(251,191,36,0.10)", border: "rgba(251,191,36,0.20)", dot: false },
  wip:    { label: "In Progress", color: "rgba(96,165,250,1)",  bg: "rgba(96,165,250,0.10)", border: "rgba(96,165,250,0.20)", dot: true  },
} as const

const DOMAIN_FILTERS: Array<{ id: "all" | SecurityDomain; label: string }> = [
  { id: "all", label: "All" },
  { id: "secops", label: DOMAIN_META.secops.label },
  { id: "appsec", label: DOMAIN_META.appsec.label },
  { id: "offensive", label: DOMAIN_META.offensive.label },
  { id: "infra", label: DOMAIN_META.infra.label },
]

function ProjectCard({ project }: { project: Project }) {
  const cfg = STATUS_CONFIG[project.status]
  const domainCfg = DOMAIN_META[project.domain]
  const { link, impact, screenshot, articleSlug } = project

  return (
    <div className="group relative border rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.4),0_0_0_1px_rgba(108,92,231,0.12)]">
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ background: `linear-gradient(to right, ${domainCfg.color}, transparent)` }}
      />

      {/* Screenshot */}
      {screenshot && (
        <div className="relative h-[155px] overflow-hidden shrink-0 group-hover:scale-[1.02] transition-transform duration-500 origin-top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={screenshot}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-surface)]/20 to-[var(--bg-surface)]" />
        </div>
      )}

      <div className="relative z-10 p-7 flex flex-col h-full">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-5">
          {/* Big number */}
          <div className="font-[family-name:var(--font-mono)] text-[48px] font-extrabold leading-none tracking-[-3px] text-[var(--border-subtle)] transition-colors duration-300 select-none group-hover:text-[var(--accent-light)]/20">
            {project.num}
          </div>

          {/* Domain + Status badges */}
          <div className="flex flex-wrap justify-end items-center gap-1.5 mt-1">
            <Badge color={domainCfg.color} bg={domainCfg.bg}>
              {domainCfg.shortLabel}
            </Badge>
            <Badge color={cfg.color} bg={cfg.bg} dot={cfg.dot}>
              {cfg.label}
            </Badge>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-[16px] font-bold tracking-[-0.2px] mb-2 text-[var(--text-primary)] group-hover:text-white transition-colors duration-200 leading-snug">
          {project.title}
        </h3>

        {/* Divider */}
        <div
          className="h-px mb-4 transition-all duration-500 group-hover:w-[60%]"
          style={{
            background: "var(--border-subtle)",
            width: "24px",
          }}
        />

        {/* Description */}
        <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.85] mb-5 flex-1">
          {project.desc}
        </p>

        {/* Impact callout */}
        {impact && (
          <div
            className="flex items-start gap-2 rounded-lg px-3 py-2.5 mb-5 border"
            style={{
              background: domainCfg.bg,
              borderColor: domainCfg.border,
            }}
          >
            <span className="text-[10px] mt-[1px] shrink-0" style={{ color: domainCfg.color }} aria-hidden="true">▶</span>
            <p className="font-[family-name:var(--font-mono)] text-[10px] leading-[1.7]" style={{ color: domainCfg.color }}>
              {impact}
            </p>
          </div>
        )}

        {/* Stack tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.map((tag) => (
            <span
              key={tag}
              className="font-[family-name:var(--font-mono)] text-[9px] px-2 py-[4px] rounded-[3px] border border-[var(--border-subtle)] text-[var(--text-tertiary)] bg-[var(--bg-elevated)] group-hover:border-[var(--border-default)] group-hover:text-[var(--text-secondary)] transition-all duration-200"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer: writeup + repo links */}
        <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
          {link ? (
            <>
              {articleSlug ? (
                <Link
                  href={`/blog/${articleSlug}`}
                  className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-secondary)] hover:text-[var(--accent-light)] tracking-[0.08em] transition-colors duration-200 no-underline"
                >
                  read writeup →
                </Link>
              ) : (
                <span className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--text-tertiary)] tracking-[0.12em] uppercase">
                  project {project.num}
                </span>
              )}
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.1em] transition-colors duration-200 hover:underline underline-offset-2"
                style={{ color: domainCfg.color }}
              >
                github ↗
              </a>
            </>
          ) : articleSlug ? (
            <>
              <span className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--text-tertiary)] tracking-[0.12em] uppercase">
                documented proof
              </span>
              <Link
                href={`/blog/${articleSlug}`}
                className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.08em] transition-colors duration-200 hover:underline underline-offset-2 no-underline"
                style={{ color: domainCfg.color }}
              >
                read walkthrough →
              </Link>
            </>
          ) : (
            <span className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--text-tertiary)] tracking-[0.12em] uppercase">
              project {project.num}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export function Projects() {
  const [activeDomain, setActiveDomain] = useState<"all" | SecurityDomain>("all")

  const filteredProjects =
    activeDomain === "all"
      ? projects
      : projects.filter((p) => p.domain === activeDomain)

  return (
    <section id="projects" className="py-[120px] px-6 md:px-12 bg-[var(--bg-base)] relative overflow-hidden">
      {/* Background bloom */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse,rgba(108,92,231,0.05),transparent_70%)] pointer-events-none" />

      <AnimatedSection>
        <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--accent-light)] tracking-[0.25em] lowercase mb-5 flex items-center gap-3">
          <span className="text-[var(--text-tertiary)]">{"//"}</span> projects
          <span className="text-[var(--text-tertiary)]/40">— {projects.length} shipped</span>
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="flex items-end justify-between mb-6 flex-wrap gap-6">
          <h2 className="text-[clamp(36px,5vw,56px)] font-extrabold tracking-[-2px] leading-[1.05]">
            Security Projects
          </h2>
          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)] tracking-[0.1em] max-w-[300px] leading-[1.8] text-right hidden md:block">
            tested open-source tools and real infrastructure — spanning SOC automation, AppSec, and offensive labs.
          </p>
        </div>
      </AnimatedSection>

      {/* Interactive domain filter pills */}
      <AnimatedSection delay={0.15}>
        <div className="flex flex-wrap items-center gap-2 mb-12" role="group" aria-label="Filter projects by security domain">
          {DOMAIN_FILTERS.map((f) => {
            const count =
              f.id === "all"
                ? projects.length
                : projects.filter((p) => p.domain === f.id).length
            const isActive = activeDomain === f.id
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveDomain(f.id)}
                className={`font-[family-name:var(--font-mono)] text-[10px] px-3.5 py-2 rounded-full border tracking-[0.08em] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[var(--accent)] border-[var(--accent)] text-white shadow-[0_0_20px_rgba(108,92,231,0.28)]"
                    : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-tertiary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {f.label}{" "}
                <span className={isActive ? "text-white/75" : "text-[var(--text-tertiary)]/60"}>
                  ({count})
                </span>
              </button>
            )
          })}
        </div>
      </AnimatedSection>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.num} project={project} />
        ))}
      </div>

      {/* Bottom CTA */}
      <AnimatedSection delay={0.2}>
        <div className="mt-16 flex items-center justify-between flex-wrap gap-4">
          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)] tracking-[0.12em]">
            open-source security tooling —
            <a
              href="https://github.com/Vlex127"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-light)] hover:underline underline-offset-2 ml-1"
            >
              explore all repositories on GitHub ↗
            </a>
          </p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-tertiary)] tracking-[0.12em]">
              actively building &amp; testing
            </span>
          </div>
        </div>
      </AnimatedSection>
    </section>
  )
}
