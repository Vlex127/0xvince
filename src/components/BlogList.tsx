"use client"

import { useState } from "react"
import Link from "next/link"
import type { BlogPost } from "@/lib/blog"
import { DOMAIN_META, type SecurityDomain } from "@/lib/data"

const DOMAIN_FILTERS: Array<{ id: "all" | SecurityDomain; label: string }> = [
  { id: "all", label: "All" },
  { id: "secops", label: DOMAIN_META.secops.label },
  { id: "appsec", label: DOMAIN_META.appsec.label },
  { id: "offensive", label: DOMAIN_META.offensive.label },
  { id: "infra", label: DOMAIN_META.infra.label },
]

export function BlogList({ posts }: { posts: BlogPost[] }) {
  const [activeDomain, setActiveDomain] = useState<"all" | SecurityDomain>("all")

  const filtered =
    activeDomain === "all"
      ? posts
      : posts.filter((p) => p.domain === activeDomain)

  return (
    <>
      <div
        className="flex flex-wrap items-center gap-2 mb-10"
        role="group"
        aria-label="Filter articles by security domain"
      >
        {DOMAIN_FILTERS.map((f) => {
          const count =
            f.id === "all"
              ? posts.length
              : posts.filter((p) => p.domain === f.id).length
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

      <div className="space-y-6">
        {filtered.map((post) => {
          const domainCfg = DOMAIN_META[post.domain]
          return (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block no-underline"
            >
              <article className="relative bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl p-6 transition-all duration-300 hover:border-[var(--border-default)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:-translate-y-1">
                {/* Top accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-t-xl"
                  style={{ background: `linear-gradient(to right, ${domainCfg.color}, transparent)` }}
                />

                <div className="relative z-10">
                  {/* Domain + Tags */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-3">
                    <span
                      className="font-[family-name:var(--font-mono)] text-[9px] px-2 py-[3px] rounded-[3px] tracking-[0.12em] lowercase border"
                      style={{
                        color: domainCfg.color,
                        background: domainCfg.bg,
                        borderColor: domainCfg.border,
                      }}
                    >
                      {domainCfg.shortLabel}
                    </span>
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-[family-name:var(--font-mono)] text-[9px] px-2 py-[3px] rounded-[3px] tracking-[0.12em] lowercase border text-[var(--text-tertiary)] border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h2 className="text-[17px] font-bold tracking-[-0.3px] mb-2 text-[var(--text-primary)] group-hover:text-[var(--accent-light)] transition-colors duration-200">
                    {post.title}
                  </h2>

                  {/* Description */}
                  <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8] mb-4">
                    {post.desc}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-tertiary)] tracking-[0.08em]">
                    <span>{post.publishedAt}</span>
                    <span className="w-1 h-1 rounded-full bg-[var(--text-tertiary)]/40" />
                    <span>{post.readTime}</span>
                    <span className="ml-auto text-[var(--accent-light)]/0 group-hover:text-[var(--accent-light)] transition-colors duration-200">
                      read →
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          )
        })}
      </div>
    </>
  )
}
