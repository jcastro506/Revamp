import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ContactSection } from "@/components/home/contact-section"
import { Hero } from "@/components/home/hero"
import { PriceCard } from "@/components/home/price-card"
import { ProcessSteps } from "@/components/home/process-steps"
import { Reveal, WordsIn } from "@/components/home/reveal"
import { SmoothScroll } from "@/components/home/smooth-scroll"
import { WorkRing } from "@/components/home/work-ring"
import { getShowcaseHeading } from "@/lib/showcase"

const TRADES = [
  "Plumbers",
  "Electricians",
  "Landscapers",
  "Salons",
  "Restaurants",
  "Dentists",
  "Roofers",
  "Auto shops",
  "Bakeries",
  "Contractors",
]

const COSTS = [
  {
    title: "It breaks on a phone",
    body: "Built for a desktop in 2010. The number they need is a pinch and a zoom away, so they go back to the map.",
  },
  {
    title: "The number is buried",
    body: "If they can’t call in one tap, they call the next name. The job goes to whoever was easier to reach.",
  },
  {
    title: "It could be anyone",
    body: "A stock template and stock phrases. Nothing that says this crew is the one to trust with the house.",
  },
]

const BUILDS = [
  {
    title: "Tap to call, first",
    body: "The number is a button sized for a thumb, on the first screen and the last.",
  },
  {
    title: "Fast, on purpose",
    body: "Hand-built pages that load on a job-site connection. Not a theme buried under plugins.",
  },
  {
    title: "Trust, in order",
    body: "Who you are, where you work, what you do, how to reach you. Nothing else in the way.",
  },
]

const FAQS = [
  {
    q: "Why is it capped at $500?",
    a: "A focused site for a local business is not a six-month brand program. You get a ceiling before anything starts, and the quote will not go above it.",
  },
  {
    q: "Do I keep my domain?",
    a: "Yes. We launch on the domain you already own, and your email stays where it is.",
  },
  {
    q: "What if I don’t like the free preview?",
    a: "Then you owe nothing, and we stop there. The preview is how you decide.",
  },
  {
    q: "How fast is launch?",
    a: "Most sites go live one to three weeks after you approve the preview. You hear from us at every step.",
  },
  {
    q: "Can you handle edits later?",
    a: "Yes. Small updates after launch are quoted before we do them. No retainer unless you ask for ongoing care.",
  },
]

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs tracking-[0.2em] text-white/45 uppercase">{children}</p>
}

export function HomePage() {
  return (
    <div className="bg-black text-white">
      <SmoothScroll />
      <SiteHeader />
      <main>
        <Hero />

        {/* Who it's for */}
        <section className="relative border-y border-white/[0.06] py-6" aria-label="Who Ryvia builds for">
          <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <div className="marquee flex w-max gap-12 whitespace-nowrap">
              {[...TRADES, ...TRADES].map((trade, i) => (
                <span key={i} className="flex items-center gap-12 font-display text-3xl text-white/35">
                  {trade}
                  <span className="h-1 w-1 rounded-full bg-white/25" />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* The gap */}
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-6xl px-5 py-28 sm:px-6 md:py-40">
            <Reveal>
              <Eyebrow>The gap</Eyebrow>
            </Reveal>
            <h2 className="text-shine mt-5 max-w-4xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              <WordsIn text="A dated site doesn’t just look old. It sends the call to someone else." />
            </h2>
            <div className="mt-20 grid gap-5 md:grid-cols-2">
              <Reveal className="card p-8 sm:p-10">
                <p className="font-mono text-[11px] tracking-[0.2em] text-white/40 uppercase">What costs you the call</p>
                <ul className="mt-10 space-y-10">
                  {COSTS.map((item, i) => (
                    <li key={item.title} className="group">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-white/30">0{i + 1}</span>
                        <h3 className="relative text-3xl text-white/45">
                          {item.title}
                          <span className="absolute top-1/2 left-0 h-px w-full origin-left bg-white/40" />
                        </h3>
                      </div>
                      <p className="mt-3 pl-8 text-[15px] leading-relaxed text-white/40">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.12} className="card relative overflow-hidden p-8 sm:p-10">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/[0.07] blur-3xl"
                />
                <p className="font-mono text-[11px] tracking-[0.2em] text-white/70 uppercase">What Ryvia builds</p>
                <ul className="mt-10 space-y-10">
                  {BUILDS.map((item, i) => (
                    <li key={item.title}>
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-white/50">0{i + 1}</span>
                        <h3 className="text-shine text-3xl">{item.title}</h3>
                      </div>
                      <p className="mt-3 pl-8 text-[15px] leading-relaxed text-white/60">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="relative scroll-mt-20 border-t border-white/[0.06]">
          <div className="mx-auto max-w-6xl px-5 pt-28 sm:px-6 md:pt-40">
            <Reveal>
              <Eyebrow>Work</Eyebrow>
            </Reveal>
            <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 className="text-shine text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
                <WordsIn text="Open a homepage." />
              </h2>
              <Reveal delay={0.1}>
                <p className="max-w-sm text-base leading-relaxed text-white/50">{getShowcaseHeading()}</p>
              </Reveal>
            </div>
            <div className="mt-12 md:mt-0">
              <WorkRing />
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="relative scroll-mt-20 border-t border-white/[0.06]">
          <div className="mx-auto grid max-w-6xl gap-16 px-5 py-28 sm:px-6 md:grid-cols-[0.85fr_1.15fr] md:py-40">
            <div className="md:sticky md:top-32 md:self-start">
              <Reveal>
                <Eyebrow>Process</Eyebrow>
              </Reveal>
              <h2 className="text-shine mt-5 text-5xl leading-[1.02] sm:text-6xl">
                <WordsIn text="Three steps. No proposal deck." />
              </h2>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-sm text-base leading-relaxed text-white/50">
                  You never pay to find out whether you like it. That’s the whole idea.
                </p>
              </Reveal>
            </div>
            <ProcessSteps />
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.06]">
          <div className="beam" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 py-28 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:py-40">
            <div>
              <Reveal>
                <Eyebrow>Pricing</Eyebrow>
              </Reveal>
              <h2 className="text-shine mt-5 text-5xl leading-[1.02] sm:text-6xl">
                <WordsIn text="One number. It doesn’t move." />
              </h2>
              <Reveal delay={0.1}>
                <p className="mt-6 max-w-sm text-base leading-relaxed text-white/50">
                  No hourly meter, no “phase two,” no monthly fee to keep your own site online.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.08}>
              <PriceCard />
            </Reveal>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 border-t border-white/[0.06]">
          <div className="mx-auto max-w-3xl px-5 py-28 sm:px-6 md:py-40">
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
            </Reveal>
            <h2 className="text-shine mt-5 text-5xl sm:text-6xl">
              <WordsIn text="Straight answers." />
            </h2>
            <div className="mt-14 border-b border-white/[0.08]">
              {FAQS.map((item, i) => (
                <Reveal key={item.q} delay={i * 0.04} y={14}>
                  <details className="group border-t border-white/[0.08]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg text-white/85 transition hover:text-white [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/60 transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="max-w-2xl pb-7 text-[15px] leading-relaxed text-white/50">{item.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.06]">
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-white/[0.04] blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl px-5 py-28 sm:px-6 md:py-40">
            <ContactSection />
          </div>
        </section>

        {/* Final call */}
        <section className="grain relative overflow-hidden border-t border-white/[0.06]">
          <div className="beam beam-live" aria-hidden />
          <div className="relative mx-auto max-w-6xl px-5 py-32 text-center sm:px-6 md:py-48">
            <h2 className="text-shine mx-auto max-w-4xl text-5xl leading-[1.02] sm:text-7xl">
              <WordsIn text="Send the site you have. See the one you should have." />
            </h2>
            <Reveal delay={0.15}>
              <p className="mx-auto mt-6 max-w-md text-base text-white/50">Free homepage preview. No card. No sales sequence.</p>
              <Link
                href="/audit"
                className="mt-10 inline-flex rounded-full bg-white px-7 py-3.5 text-sm font-medium text-black transition hover:bg-white/85"
              >
                Get your free preview
              </Link>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
