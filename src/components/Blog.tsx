"use client"

import { useState } from "react"
import Link from "next/link"
import { AnimatedSection } from "./AnimatedSection"
import { blogPosts, getPublishedPosts, getUpcomingPosts, type BlogPost } from "@/lib/blog"
import { DOMAIN_META, type SecurityDomain } from "@/lib/data"
import { Badge } from "./Badge"

const DOMAIN_FILTERS: Array<{ id: "all" | SecurityDomain; label: string }> = [
  { id: "all", label: "All" },
  { id: "secops", label: DOMAIN_META.secops.label },
  { id: "appsec", label: DOMAIN_META.appsec.label },
  { id: "offensive", label: DOMAIN_META.offensive.label },
  { id: "infra", label: DOMAIN_META.infra.label },
]

type CardPost = {
  slug: string
  domain: SecurityDomain
  tag: string
  title: string
  desc: string
  meta: string
  readTime: string
  isPublished: boolean
}

function toCard(p: BlogPost): CardPost {
  const isComingSoon = p.content.includes("Coming Soon")
  return {
    slug: isComingSoon ? "" : p.slug,
    domain: p.domain,
    tag: p.tags.join(" · "),
    title: p.title,
    desc: p.desc,
    meta: isComingSoon ? "coming soon" : p.publishedAt,
    readTime: p.readTime,
    isPublished: !isComingSoon,
  }
}

function BlogCard({
  post,
  index,
  featured = false,
}: {
  post: CardPost
  index: number
  featured?: boolean
}) {
  const cfg = DOMAIN_META[post.domain]
  const padded = String(index + 1).padStart(2, "0")

  const cardInner = (
    <div
      className={`relative border rounded-xl overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_56px_rgba(0,0,0,0.35)] ${
        featured
          ? "bg-[var(--bg-elevated)] border-[var(--border-default)]"
          : "bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
      }`}
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
        style={{ background: `linear-gradient(to right, ${cfg.color}, transparent)` }}
      />

      {/* Featured badge */}
      {featured && (
        <Badge color={cfg.color} bg={cfg.bg} className="absolute top-5 right-5">
          featured
        </Badge>
      )}

      <div className="relative z-10 p-7 flex flex-col h-full">
        {/* Index + domain + tags row */}
        <div className="flex items-center justify-between gap-2 mb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-[family-name:var(--font-mono)] text-[10px] px-2.5 py-[4px] rounded-[4px] tracking-[0.1em] lowercase border"
              style={{ color: cfg.color, background: cfg.bg, borderColor: cfg.border }}
            >
              {cfg.shortLabel}
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-tertiary)] tracking-[0.08em] lowercase">
              {post.tag}
            </span>
          </div>
          {!featured && (
            <span className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-tertiary)]/40 group-hover:text-[var(--accent-light)]/40 transition-colors duration-300 tracking-[0.1em]">
              {padded}
            </span>
          )}
        </div>

        {/* Title */}
        <h3
          className={`font-bold leading-[1.35] tracking-[-0.2px] mb-3 text-[var(--text-primary)] group-hover:text-white transition-colors duration-200 ${
            featured ? "text-[20px] max-w-[680px]" : "text-[16px]"
          }`}
        >
          {post.title}
        </h3>

        {/* Divider */}
        <div
          className="h-px mb-4 transition-all duration-500 group-hover:w-[55%]"
          style={{
            background: "var(--border-subtle)",
            width: "20px",
          }}
        />

        {/* Desc */}
        <p className="text-[12.5px] text-[var(--text-secondary)] leading-[1.85] mb-6 flex-1">
          {post.desc}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[9px] px-2 py-[3px] rounded-[3px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-tertiary)] tracking-[0.1em]">
              <span
                className={`w-1 h-1 rounded-full ${
                  post.isPublished ? "bg-emerald-400" : "bg-[var(--text-tertiary)]/40"
                }`}
              />
              {post.meta}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {post.readTime && (
              <span className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--text-tertiary)] tracking-[0.1em]">
                {post.readTime}
              </span>
            )}
            {post.isPublished && (
              <span className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--accent-light)] tracking-[0.1em] opacity-70 group-hover:opacity-100 transition-opacity duration-200">
                read →
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  )

  if (post.isPublished) {
    return (
      <Link href={`/blog/${post.slug}`} className="group no-underline block h-full">
        {cardInner}
      </Link>
    )
  }

  return <div className="group block h-full">{cardInner}</div>
}

export function Blog() {
  const published = getPublishedPosts()
  const upcoming = getUpcomingPosts()
  const allPosts = [...published, ...upcoming]

  const [activeDomain, setActiveDomain] = useState<"all" | SecurityDomain>("all")
  const [email, setEmail] = useState("")
  const [subscribeState, setSubscribeState] = useState<"idle" | "sending" | "done" | "error">("idle")

  const filtered =
    activeDomain === "all"
      ? allPosts
      : allPosts.filter((p) => p.domain === activeDomain)

  const featuredPost = activeDomain === "all" && filtered.length > 0 ? toCard(filtered[0]) : null
  const gridPosts = (activeDomain === "all" ? filtered.slice(1) : filtered).map(toCard)

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setSubscribeState("sending")
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      setSubscribeState(res.ok ? "done" : "error")
    } catch {
      setSubscribeState("error")
    }
  }

  return (
    <section id="blog" className="py-[120px] px-6 md:px-12 bg-[var(--bg-base)] relative overflow-hidden">
      {/* Background bloom */}
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse,rgba(108,92,231,0.04),transparent_70%)] pointer-events-none" />

      {/* ── HEADER ── */}
      <AnimatedSection>
        <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--accent-light)] tracking-[0.25em] lowercase mb-5 flex items-center gap-3">
          <span className="text-[var(--text-tertiary)]">{"//"}</span> blog
          <span className="text-[var(--text-tertiary)]/40">— {published.length} published</span>
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <div className="flex items-end justify-between mb-6 flex-wrap gap-6">
          <h2 className="text-[clamp(36px,5vw,56px)] font-extrabold tracking-[-2px] leading-[1.05]">
            Writing &amp; Research
          </h2>
          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)] tracking-[0.1em] max-w-[280px] leading-[1.8] text-right hidden md:block">
            architecture deep dives, KQL hunts, and lab writeups — documented from real code and captures.
          </p>
        </div>
      </AnimatedSection>

      {/* Domain filter pills */}
      <AnimatedSection delay={0.15}>
        <div className="flex flex-wrap items-center gap-2 mb-12" role="group" aria-label="Filter articles by security domain">
          {DOMAIN_FILTERS.map((f) => {
            const count =
              f.id === "all"
                ? allPosts.length
                : allPosts.filter((p) => p.domain === f.id).length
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

      {/* ── FEATURED POST (full width when All) ── */}
      {featuredPost && (
        <div className="mb-5">
          <BlogCard post={featuredPost} index={0} featured />
        </div>
      )}

      {/* ── GRID OF POSTS ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
        {gridPosts.map((post, i) => (
          <BlogCard
            key={post.slug || post.title}
            post={post}
            index={featuredPost ? i + 1 : i}
          />
        ))}
      </div>

      {/* ── NEWSLETTER / NOTIFY CTA ── */}
      <AnimatedSection delay={0.2}>
        <div className="relative border border-dashed border-[var(--border-default)] rounded-xl p-8 md:p-10 overflow-hidden">
          {/* Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(108,92,231,0.05),transparent_70%)] pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--accent-light)] tracking-[0.2em] uppercase mb-2">
                get notified
              </p>
              <h3 className="text-[20px] font-extrabold tracking-[-0.5px] mb-2">
                First to read when new research drops
              </h3>
              <p className="text-[13px] text-[var(--text-secondary)] leading-[1.8] max-w-[380px]">
                Writeups, KQL hunts, and tool deep dives on real security engineering topics — straight to your inbox.
              </p>
            </div>

            {subscribeState === "done" ? (
              <p className="font-[family-name:var(--font-mono)] text-[12px] text-emerald-400 tracking-[0.1em]">
                you&apos;re on the list →
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3 w-full md:w-auto">
                <div className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    aria-label="email for blog updates"
                    className="flex-1 md:w-[220px] font-[family-name:var(--font-mono)] text-[12px] px-4 py-3 bg-[var(--bg-elevated)] border border-[var(--border-default)] rounded-lg text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent-light)] transition-colors duration-200"
                  />
                  <button
                    type="submit"
                    disabled={subscribeState === "sending"}
                    className="font-[family-name:var(--font-mono)] text-[11px] px-5 py-3 bg-[var(--accent)] text-white rounded-lg tracking-[0.08em] hover:shadow-[0_0_24px_rgba(108,92,231,0.35)] transition-shadow duration-300 whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {subscribeState === "sending" ? "adding…" : "notify me →"}
                  </button>
                </div>
                {subscribeState === "error" ? (
                  <p className="font-[family-name:var(--font-mono)] text-[9px] text-red-400 tracking-[0.1em]">
                    something went wrong — try again
                  </p>
                ) : (
                  <p className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--text-tertiary)] tracking-[0.1em]">
                    no spam · unsubscribe anytime
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </AnimatedSection>

      {/* ── FOOTER CTA ── */}
      <AnimatedSection delay={0.1}>
        <div className="mt-10 flex items-center justify-between flex-wrap gap-4">
          <p className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)] tracking-[0.1em]">
            <Link
              href="/blog"
              className="text-[var(--accent-light)] hover:underline underline-offset-2"
            >
              view full archive ↗
            </Link>
            <span className="mx-2 text-[var(--text-tertiary)]/40">·</span>
            <a
              href="/rss.xml"
              className="text-[var(--text-secondary)] hover:text-[var(--accent-light)] hover:underline underline-offset-2"
            >
              rss feed
            </a>
            <span className="mx-2 text-[var(--text-tertiary)]/40">·</span>
            follow{" "}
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
              {published.length} of {blogPosts.length} posts published
            </span>
          </div>
        </div>
      </AnimatedSection>
    </section>
  )
}
