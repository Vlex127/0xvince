import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://www.vincentiwuno.me";
const OG_IMAGE = `${SITE_URL}/og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vincent Iwuno (0xVince) — CS Student · SC-200 · SOC & AppSec",
    template: "%s | 0xVince",
  },
  description:
    "Microsoft SC-200 certified cybersecurity practitioner and full-stack builder. Author of SOAR-lite, supa-scan, SecureOps MCP, and Pulse (Rust). Open to remote cybersecurity internships, SOC, AppSec, and systems roles.",
  keywords: [
    "cybersecurity",
    "SOC analyst",
    "Microsoft SC-200",
    "application security",
    "AppSec",
    "DevSecOps",
    "security automation",
    "SOAR",
    "penetration testing",
    "Microsoft Sentinel",
    "KQL",
    "SARIF",
    "Supabase RLS security",
    "CTF player",
    "0xvince",
    "Vincent Iwuno",
    "HackerDNA",
    "TryHackMe",
    "HackTheBox",
    "Kali Linux",
  ],
  authors: [{ name: "Vincent Iwuno", url: SITE_URL }],
  creator: "Vincent Iwuno",
  publisher: "Vincent Iwuno",
  category: "technology",
  classification: "Cybersecurity / Portfolio",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Vincent Iwuno — 0xVince",
    title: "Vincent Iwuno (0xVince) — CS Student · SC-200 · SOC & AppSec",
    description:
      "Microsoft SC-200 certified cybersecurity practitioner shipping open-source SOAR & AppSec tooling (SOAR-lite, supa-scan, SecureOps MCP). Open to internships and security roles.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Vincent Iwuno — 0xVince · Cybersecurity Engineer & SOC Analyst",
        type: "image/png",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@0xvince1",
    creator: "@0xvince1",
    title: "Vincent Iwuno (0xVince) — CS Student · SC-200 · SOC & AppSec",
    description:
      "Microsoft SC-200 certified security practitioner building SOAR-lite, supa-scan, and SecureOps MCP. Open to remote security internships and roles.",
    images: [OG_IMAGE],
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },

  manifest: "/manifest.json",

  alternates: {
    canonical: SITE_URL,
    types: {
      "application/rss+xml": `${SITE_URL}/rss.xml`,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050507",
  colorScheme: "dark",
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Vincent Iwuno — 0xVince",
    url: SITE_URL,
    description:
      "Cybersecurity engineering portfolio, open-source security tooling, KQL threat hunting notes, and offensive security writeups by Vincent Iwuno (0xVince).",
    author: {
      "@type": "Person",
      name: "Vincent Iwuno",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Vincent Iwuno",
    alternateName: "0xVince",
    url: SITE_URL,
    image: `${SITE_URL}/profile.webp`,
    jobTitle: "CS Student & Security Practitioner (SC-200)",
    description:
      "Microsoft SC-200 certified cybersecurity practitioner and Computer Science undergraduate building open-source incident response and AppSec tooling.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "NG",
    },
    email: "0xvince@vincentiwuno.me",
    sameAs: [
      "https://github.com/Vlex127",
      "https://x.com/0xvince1",
      "https://linkedin.com/in/vincentiwuno",
      "https://www.instagram.com/0xvince1",
      "https://tryhackme.com/p/0xvince",
      "https://hackerdna.com/users/vlex127",
    ],
    knowsAbout: [
      "Security Operations (SOC)",
      "Microsoft Sentinel & Defender XDR",
      "KQL Threat Hunting",
      "Incident Response & SOAR",
      "Application Security (AppSec)",
      "Static Analysis (SAST / AST / SARIF)",
      "PostgreSQL & Supabase Row-Level Security",
      "Penetration Testing & OWASP Top 10",
      "Network & Email Security (SPF / DKIM / DMARC)",
      "Python, Rust & TypeScript Security Automation",
      "Linux Systems & Telemetry (/proc, systemd, SQLite WAL)",
      "Kali Linux",
    ],
    hasOccupation: {
      "@type": "Occupation",
      name: "Computer Science Student & Security Practitioner",
      occupationLocation: {
        "@type": "Country",
        name: "Nigeria",
      },
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "certification",
      name: "Microsoft Certified: Security Operations Analyst Associate (SC-200)",
      recognizedBy: {
        "@type": "Organization",
        name: "Microsoft",
      },
      dateCreated: "2026-08-28",
      url: "https://learn.microsoft.com/en-us/users/vincentiwuno-6270/credentials/certification/security-operations-analyst",
    },
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          defer
          data-domain="vincentiwuno.me"
          src="https://plausible.io/js/script.js"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: "Vincent Iwuno (0xVince) — Cybersecurity Engineer & SOC Analyst",
              description:
                "Microsoft SC-200 certified cybersecurity practitioner building SOAR-lite, supa-scan, and SecureOps MCP.",
              url: SITE_URL,
              author: { "@type": "Person", name: "Vincent Iwuno" },
            }),
          }}
        />
      </head>
      <body
        className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] font-[family-name:var(--font-display)] antialiased"
        style={{ textRendering: "optimizeLegibility" }}
      >
        {children}
      </body>
    </html>
  );
}
