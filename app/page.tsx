import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { UnlockingSection } from "@/components/unlocking-section"
import { SectionTitle } from "@/components/section-title"
import { StatsStrip } from "@/components/stats-strip"
import { Passes } from "@/components/passes"

export default function Page() {
  return (
    <main className="pt-[72px]">
      <Nav />
      <Hero />
      <UnlockingSection />

      <section id="speakers" className="py-16 md:py-20">
        <SectionTitle kicker="Our">Speakers</SectionTitle>
        <div className="section grid gap-6 md:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <article key={i} className="hero-card overflow-hidden">
              <img
                src={`/speaker-portrait-.jpg?height=320&width=320&query=speaker%20portrait%20${i}`}
                alt={`Speaker ${i}`}
                className="w-full h-auto"
              />
              <div className="p-4">
                <div className="display text-2xl">Speaker Name</div>
                <div className="text-sm opacity-80 uppercase">Role / Company</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <StatsStrip />

      <section id="prizes" className="py-16 md:py-20">
        <SectionTitle>Prizes</SectionTitle>
        <div className="section grid gap-6 md:grid-cols-3">
          {[
            { t: "Metaverse Visionary", a: "$50k" },
            { t: "Crowd's Choice", a: "$10k" },
            { t: "For Good", a: "$10k" },
          ].map((p) => (
            <article key={p.t} className="hero-card p-6">
              <div className="display text-3xl">{p.t}</div>
              <div className="display text-5xl text-[color:var(--brand-green)]">{p.a}</div>
              <p className="text-sm mt-2 opacity-80">
                Outstanding contributors will be rewarded with awards, prizes, and recognition.
              </p>
            </article>
          ))}
        </div>
      </section>

      <Passes />

      <footer className="section py-10 text-sm opacity-75 flex items-center justify-between">
        <div className="display text-xl">Unleash Innovation, Code Your Dreams!</div>
        <nav className="uppercase font-semibold tracking-wide flex gap-4">
          <a href="#" aria-label="Privacy Policy">
            Privacy Policy
          </a>
          <a href="#" aria-label="Terms & Conditions">
            Terms & Conditions
          </a>
        </nav>
      </footer>
    </main>
  )
}
