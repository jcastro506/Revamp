import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { ContactSection } from "@/components/home/contact-section"
import { Hero } from "@/components/home/hero"
import { PricingCards } from "@/components/home/price-card"
import { ProcessSteps } from "@/components/home/process-steps"
import { Reveal, WordsIn } from "@/components/home/reveal"
import { SmoothScroll } from "@/components/home/smooth-scroll"
import { WorkRing } from "@/components/home/work-ring"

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
    q: "Why only $300?",
    a: "A focused site for a local business is not a six-month brand program. One flat price for the redesign, quoted before anything starts, and it doesn’t grow.",
  },
  {
    q: "Do I have to pay monthly?",
    a: "No. The $300 redesign is yours. The $39 Hosting & Care plan is for anyone who wants us to host the site, keep it secure and online, and handle the small updates.",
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
    a: "Yes. The Hosting & Care plan ($39 a month) covers small updates like hours, phone numbers, photos and seasonal specials. New pages are quoted before we build them.",
  },
]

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
                <span key={i} className="flex items-center gap-12 font-display text-3xl text-white/60">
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
            <h2 className="text-shine max-w-4xl text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
              <WordsIn text="A dated site doesn’t just look old. It sends the call to someone else." />
            </h2>
            <div className="mt-20 grid gap-5 md:grid-cols-2">
              <Reveal className="card p-8 sm:p-10">
                <p className="text-sm font-medium text-white/70">The old site</p>
                <ul className="mt-10 space-y-10">
                  {COSTS.map((item, i) => (
                    <li key={item.title} className="group">
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-white/55">0{i + 1}</span>
                        <h3 className="relative text-3xl text-white/72">
                          {item.title}
                          <span className="absolute top-1/2 left-0 h-[1.5px] w-full origin-left bg-white/55" />
                        </h3>
                      </div>
                      <p className="mt-3 pl-8 text-[15px] leading-relaxed text-white/66">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.12} className="card relative overflow-hidden p-8 sm:p-10">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/[0.07] blur-3xl"
                />
                <p className="text-sm font-medium text-white">The Ryvia site</p>
                <ul className="mt-10 space-y-10">
                  {BUILDS.map((item, i) => (
                    <li key={item.title}>
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-white/70">0{i + 1}</span>
                        <h3 className="text-shine text-3xl">{item.title}</h3>
                      </div>
                      <p className="mt-3 pl-8 text-[15px] leading-relaxed text-white/76">{item.body}</p>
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
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <h2 className="text-shine text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
                <WordsIn text="Open a homepage." />
              </h2>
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
              <h2 className="text-shine text-5xl leading-[1.02] sm:text-6xl">
                <WordsIn text="Three steps. No proposal deck." />
              </h2>
            </div>
            <ProcessSteps />
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.06]">
          <div className="beam" aria-hidden />
          <div className="relative mx-auto max-w-6xl px-5 py-28 sm:px-6 md:py-40">
            <h2 className="text-shine max-w-3xl text-5xl leading-[1.02] sm:text-6xl">
              <WordsIn text="Priced like a local business, not an agency." />
            </h2>
            <PricingCards />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 border-t border-white/[0.06]">
          <div className="mx-auto max-w-3xl px-5 py-28 sm:px-6 md:py-40">
            <h2 className="text-shine text-5xl sm:text-6xl">
              <WordsIn text="Straight answers." />
            </h2>
            <div className="mt-14 border-b border-white/[0.08]">
              {FAQS.map((item, i) => (
                <Reveal key={item.q} delay={i * 0.04} y={14}>
                  <details className="group border-t border-white/[0.08]">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg text-white/85 transition hover:text-white [&::-webkit-details-marker]:hidden">
                      {item.q}
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-white/76 transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="max-w-2xl pb-7 text-[15px] leading-relaxed text-white/70">{item.a}</p>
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
              <p className="mx-auto mt-6 max-w-md text-base text-white/70">Free homepage preview. No card. No sales sequence.</p>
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
