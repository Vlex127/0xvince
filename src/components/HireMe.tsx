"use client"

import { AnimatedSection } from "./AnimatedSection"
import { clientProjects } from "@/lib/data"

export function HireMe() {
  function handleStartProject() {
    window.dispatchEvent(new CustomEvent("select-contact-topic", { detail: "web project" }))
  }

  return (
    <section id="hire" className="py-[104px] px-6 md:px-12 bg-[var(--bg-surface)] relative overflow-hidden">
      {/* Subtle accent bloom */}
      <div className="absolute top-0 left-0 w-[480px] h-[320px] bg-[radial-gradient(ellipse,rgba(52,211,153,0.05),transparent_70%)] pointer-events-none" />

      <AnimatedSection>
        <p className="font-[family-name:var(--font-mono)] text-[11px] text-emerald-400 tracking-[0.25em] lowercase mb-5 flex items-center gap-3">
          <span className="text-[var(--text-tertiary)]">{"//"}</span> hire me to build
          <span className="text-[var(--text-tertiary)]/40">— available for freelance builds</span>
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <div>
            <h2 className="text-[clamp(32px,4.5vw,48px)] font-extrabold tracking-[-1.8px] leading-[1.08] mb-3">
              Need a Web or Mobile Product Shipped?
            </h2>
            <p className="text-[14px] text-[var(--text-secondary)] leading-[1.8] max-w-[580px]">
              Alongside security work, I build fast, security-conscious websites, SaaS dashboards, and
              mobile apps (Next.js, React, React Native, Flutter, Supabase, Paystack) for founders and businesses.
            </p>
          </div>
          <a
            href="#contact"
            onClick={handleStartProject}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.08em] no-underline bg-emerald-500/12 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20 hover:border-emerald-400/60 transition-all duration-300 hover:-translate-y-0.5 shrink-0"
          >
            start a web project →
          </a>
        </div>
      </AnimatedSection>

      {/* 3 live client builds */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {clientProjects.map((item, i) => (
          <AnimatedSection key={item.title} delay={0.1 + i * 0.05}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col h-full bg-[var(--bg-base)] border border-[var(--border-subtle)] rounded-xl p-7 no-underline overflow-hidden transition-all duration-300 hover:border-[var(--border-strong)] hover:-translate-y-1 hover:shadow-[0_18px_48px_rgba(0,0,0,0.35)]"
            >
              {/* Top hover accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left bg-gradient-to-r from-emerald-400 to-transparent" />

              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-[family-name:var(--font-mono)] text-[9.5px] px-2.5 py-1 rounded-[4px] border border-emerald-500/25 bg-emerald-500/10 text-emerald-400 tracking-[0.1em] lowercase">
                  {item.category}
                </span>
                <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[9.5px] text-[var(--text-tertiary)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  live
                </span>
              </div>

              <h3 className="text-[17px] font-bold tracking-[-0.3px] text-[var(--text-primary)] group-hover:text-white transition-colors duration-200 mb-2">
                {item.title}
              </h3>

              <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.8] mb-5 flex-1">
                {item.desc}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-[family-name:var(--font-mono)] text-[9px] px-2 py-[4px] rounded-[3px] border border-[var(--border-subtle)] text-[var(--text-tertiary)] bg-[var(--bg-elevated)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
                <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-tertiary)] truncate">
                  {item.displayUrl}
                </span>
                <span className="font-[family-name:var(--font-mono)] text-[10px] text-emerald-400 tracking-[0.08em] group-hover:underline underline-offset-2 shrink-0 ml-2">
                  visit live ↗
                </span>
              </div>
            </a>
          </AnimatedSection>
        ))}
      </div>
    </section>
  )
}
