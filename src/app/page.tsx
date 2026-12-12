import { Navigation } from "@/components/Navigation"
import { Hero } from "@/components/Hero"
import { About } from "@/components/About"
import { Skills } from "@/components/Skills"
import { Certifications } from "@/components/Certifications"
import { Experience } from "@/components/Experience"
import { Projects } from "@/components/Projects"
import { HireMe } from "@/components/HireMe"
import { CTF } from "@/components/CTF"
import { Blog } from "@/components/Blog"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"
import { Divider } from "@/components/Divider"
import { KonamiEasterEgg } from "@/components/KonamiEasterEgg"

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--accent)] focus:text-white focus:font-[family-name:var(--font-mono)] focus:text-[12px]"
      >
        skip to content
      </a>
      <Navigation />
      <KonamiEasterEgg />
      <main id="main-content">
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Skills />
        <Divider />
        <Certifications />
        <Divider />
        <Experience />
        <Divider />
        <Projects />
        <Divider />
        <HireMe />
        <Divider />
        <CTF />
        <Divider />
        <Blog />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
