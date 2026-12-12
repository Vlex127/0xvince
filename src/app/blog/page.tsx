import Link from "next/link"
import { getPublishedPosts, getUpcomingPosts } from "@/lib/blog"
import { BlogList } from "@/components/BlogList"
import type { Metadata } from "next"

const SITE_URL = "https://www.vincentiwuno.me"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Cybersecurity engineering writeups, SOAR & AppSec architecture deep dives, KQL threat hunting notes, and offensive lab walkthroughs by Vincent Iwuno (0xVince).",
  openGraph: {
    title: "Blog | 0xVince",
    description:
      "Cybersecurity engineering writeups, SOAR & AppSec deep dives, KQL threat hunting notes, and lab walkthroughs.",
    url: `${SITE_URL}/blog`,
  },
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
}

export default function BlogPage() {
  const published = getPublishedPosts()
  const upcoming = getUpcomingPosts()

  return (
    <main className="min-h-screen bg-[var(--bg-base)]">
      <div className="max-w-[760px] mx-auto px-6 py-24 md:py-32">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--text-tertiary)] tracking-[0.15em] lowercase hover:text-[var(--accent-light)] transition-colors duration-200 no-underline group"
          >
            <span className="inline-block transition-transform duration-200 group-hover:-translate-x-1">←</span> back home
          </Link>
          <h1 className="text-[clamp(36px,5vw,56px)] font-extrabold tracking-[-2px] leading-[1.05] mt-8 mb-4">
            Writing &amp; Research
          </h1>
          <p className="font-[family-name:var(--font-mono)] text-[12px] text-[var(--text-tertiary)] leading-[1.8]">
            secops automation · appsec &amp; sast · kql threat hunting · offensive &amp; infrastructure labs
          </p>
        </div>

        {/* Filterable published posts */}
        <BlogList posts={published} />

        {/* In the works */}
        {upcoming.length > 0 && (
          <div className="mt-20">
            <p className="font-[family-name:var(--font-mono)] text-[10px] text-[var(--text-tertiary)] tracking-[0.2em] uppercase mb-5">
              in the works
            </p>
            <div className="space-y-4">
              {upcoming.map((post) => (
                <div
                  key={post.slug}
                  className="flex items-start gap-4 p-5 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-elevated)]/40"
                >
                  <span className="font-[family-name:var(--font-mono)] text-[9px] text-[var(--accent-light)] tracking-[0.12em] uppercase mt-1 shrink-0">
                    drafting
                  </span>
                  <div>
                    <h3 className="text-[14px] font-bold tracking-[-0.2px] text-[var(--text-primary)] mb-1">
                      {post.title}
                    </h3>
                    <p className="text-[12px] text-[var(--text-secondary)] leading-[1.7]">{post.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
