import Link from "next/link"
import { ConceptCompare } from "@/components/concept-compare"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { getPreview } from "@/lib/previews"
import { getShowcaseHeading, showcaseEntries } from "@/lib/showcase"

const GAP = {
  costs: [
    {
      title: "Unreadable on a phone",
      body: "The page was built for a desktop in 2010. The number they need is a pinch and a zoom away, so they go back to the map.",
    },
    {
      title: "The phone number is buried",
      body: "If they cannot tap to call in one move, they call the next name. The job goes to whoever was easier to reach.",
    },
    {
      title: "A template that could be anyone",
      body: "Stock layout, stock phrasing, nothing that says this crew is the one to trust with the house.",
    },
  ],
  builds: [
    {
      title: "Tap to call, first",
      body: "The number is a button, sized for a thumb, on the first screen and the last.",
    },
    {
      title: "Fast, on purpose",
      body: "Next.js pages that load cleanly on a job-site connection, not a theme stacked with plugins.",
    },
    {
      title: "A clear order of trust",
      body: "Who you are, where you work, what you do, and how to reach you. Nothing else in the way.",
    },
  ],
}

const STEPS = [
  {
    n: "01",
    title: "Send the site you have",
    body: "The form takes about 30 seconds. A link is enough. If you do not have a site yet, say so.",
    time: "30 seconds",
  },
  {
    n: "02",
    title: "Review your homepage",
    body: "We design a custom preview of your homepage and send it to you. You do not pay to see it.",
    time: "Before you pay",
  },
  {
    n: "03",
    title: "Approve, and we launch",
    body: "If you want it, we build the site and put it live. The price is capped at $500. No agency retainer.",
    time: "One to three weeks",
  },
]

const INCLUDED = [
  "Full mobile-first redesign",
  "Tap-to-call and lead capture",
  "Speed and SEO essentials",
  "Domain and launch setup",
]

const FAQS = [
  {
    q: "Why is it capped at $500?",
    a: "The work is a focused local-business site, not a six-month brand program. You get a ceiling before we start. The quote will not go above $500.",
  },
  {
    q: "Do I keep my domain?",
    a: "Yes. We launch on the domain you already own, and your email stays where it is. We do not take the name with us.",
  },
  {
    q: "What if I do not like the free preview?",
    a: "You keep the preview, and you owe nothing. It is the decision. If it is not right, we stop there.",
  },
  {
    q: "How fast is launch?",
    a: "After you approve the preview, most sites go live in one to three weeks. You hear from us at each step. The work does not disappear into a queue.",
  },
  {
    q: "Can you handle edits later?",
    a: "Yes. Small updates after launch are straightforward, and we tell you the cost before we do them. There is no retainer unless you ask for ongoing care.",
  },
]

export function HomePage() {
  return (
    <div className="bg-[#FAFAF9] text-[#0A0A0B]">
      <SiteHeader />
      <main>
        <section className="mx-auto grid max-w-6xl items-end gap-12 px-5 pt-14 pb-16 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:gap-14 md:pt-20 md:pb-24">
          <div>
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#1E3A8A] uppercase">
              Website studio for local businesses
            </p>
            <h1 className="mt-5 font-display text-[2.6rem] leading-[1.05] font-normal tracking-[-0.03em] text-balance sm:text-5xl lg:text-[3.4rem]">
              Your business earned a great reputation.{" "}
              <span className="italic text-[#3F3F3C]">Your website should look like it.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#3F3F3C]">
              Modern website redesigns for local businesses, capped at $500. We build a custom homepage preview before you pay anything.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/audit"
                className="inline-flex items-center justify-center rounded-full bg-[#0A0A0B] px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#1E3A8A]"
              >
                Get your free preview
              </Link>
              <a
                href="#work"
                className="inline-flex items-center justify-center rounded-full border border-[#E5E5E3] bg-white px-6 py-3.5 text-sm font-medium text-[#0A0A0B] hover:border-[#0A0A0B]"
              >
                See live previews
              </a>
            </div>
          </div>
          <ConceptCompare />
        </section>

        <section className="border-t border-[#E5E5E3]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-28">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#8A8A86] uppercase">The gap</p>
            <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.1] font-normal tracking-[-0.03em] text-balance sm:text-5xl">
              A dated site does not just look old. It sends the call somewhere else.
            </h2>
            <div className="mt-12 grid border border-[#E5E5E3] bg-[#E5E5E3] md:grid-cols-2 md:gap-px">
              <article className="bg-[#FAFAF9] p-7 sm:p-10">
                <h3 className="font-sans text-sm font-medium tracking-[-0.02em]">What costs you the call</h3>
                <ul className="mt-8 space-y-8">
                  {GAP.costs.map((item, index) => (
                    <li key={item.title}>
                      <div className="font-display text-2xl text-[#8A8A86]">{String(index + 1).padStart(2, "0")}</div>
                      <h4 className="mt-2 font-sans text-lg font-medium tracking-[-0.02em]">{item.title}</h4>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5C5C59]">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </article>
              <article className="bg-white p-7 sm:p-10">
                <h3 className="font-sans text-sm font-medium tracking-[-0.02em] text-[#1E3A8A]">What Ryvia builds</h3>
                <ul className="mt-8 space-y-8">
                  {GAP.builds.map((item, index) => (
                    <li key={item.title}>
                      <div className="font-display text-2xl text-[#1E3A8A]">{String(index + 1).padStart(2, "0")}</div>
                      <h4 className="mt-2 font-sans text-lg font-medium tracking-[-0.02em]">{item.title}</h4>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#5C5C59]">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-28 border-t border-[#E5E5E3]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-28">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#8A8A86] uppercase">Work</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.1] font-normal tracking-[-0.03em] sm:text-5xl">
              Open a homepage.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5C5C59]">{getShowcaseHeading()}</p>
            <ul className="mt-12 grid gap-px border border-[#E5E5E3] bg-[#E5E5E3] sm:grid-cols-2">
              {showcaseEntries.map((entry) => {
                const preview = getPreview(entry.slug)
                return (
                  <li key={entry.id} className="bg-[#FAFAF9]">
                    <Link href={`/preview/${entry.slug}`} className="group flex h-full flex-col p-7 transition-colors hover:bg-white sm:p-8">
                      <p className="text-[11px] font-medium tracking-[0.16em] text-[#8A8A86] uppercase">
                        {entry.trade} · {entry.location}
                      </p>
                      <h3 className="mt-6 font-display text-3xl leading-tight font-normal tracking-[-0.03em] text-balance">
                        {entry.name}
                      </h3>
                      {preview ? (
                        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5C5C59]">{preview.tagline}</p>
                      ) : null}
                      {entry.kind === "concept" ? (
                        <p className="mt-4 text-[11px] font-medium tracking-[0.14em] text-[#8A8A86] uppercase">
                          Sample Redesign Concept
                        </p>
                      ) : entry.result ? (
                        <p className="mt-4 text-sm text-[#1E3A8A]">{entry.result}</p>
                      ) : null}
                      <span className="mt-auto pt-8 text-sm font-medium text-[#0A0A0B] underline-offset-4 group-hover:underline">
                        Open preview
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <section id="process" className="scroll-mt-28 border-t border-[#E5E5E3]">
          <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-28">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#8A8A86] uppercase">Process</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-[1.1] font-normal tracking-[-0.03em] sm:text-5xl">
              Three steps. No proposal deck.
            </h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3">
              {STEPS.map((step) => (
                <li key={step.n} className="border-t border-[#0A0A0B] pt-6">
                  <div className="font-display text-4xl font-normal tracking-[-0.03em]">{step.n}</div>
                  <h3 className="mt-4 font-sans text-xl font-medium tracking-[-0.03em]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5C59]">{step.body}</p>
                  <p className="mt-5 text-[11px] font-medium tracking-[0.16em] text-[#1E3A8A] uppercase">{step.time}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-28 border-t border-[#E5E5E3] bg-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-28">
            <div>
              <p className="text-[11px] font-medium tracking-[0.18em] text-[#8A8A86] uppercase">Pricing</p>
              <h2 className="mt-4 font-display text-4xl leading-[1.05] font-normal tracking-[-0.03em] sm:text-5xl">
                One number. It does not move.
              </h2>
              <p className="mt-8 font-display text-7xl leading-none font-normal tracking-[-0.04em] sm:text-8xl">$500</p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C5C59]">
                A flat cap for the redesign. One time. You see the homepage before you agree to it.
              </p>
            </div>
            <div>
              <p className="text-sm font-medium">Included</p>
              <ul className="mt-4 border-t border-[#E5E5E3]">
                {INCLUDED.map((item) => (
                  <li key={item} className="border-b border-[#E5E5E3] py-4 text-base tracking-[-0.02em]">
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 border border-[#E5E5E3] bg-[#FAFAF9] p-6">
                <p className="text-sm font-medium">Optional care</p>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5C59]">
                  Simple updates after launch, scoped when you need them. Not a monthly retainer.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="scroll-mt-28 border-t border-[#E5E5E3]">
          <div className="mx-auto max-w-3xl px-5 py-20 sm:px-6 md:py-28">
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#8A8A86] uppercase">FAQ</p>
            <h2 className="mt-4 font-display text-4xl font-normal tracking-[-0.03em] sm:text-5xl">Practical answers.</h2>
            <div className="mt-10 border-b border-[#E5E5E3]">
              {FAQS.map((item) => (
                <details key={item.q} className="group border-t border-[#E5E5E3]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-medium tracking-[-0.02em] [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span className="font-display text-2xl leading-none font-normal text-[#8A8A86] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[#5C5C59]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#0A0A0B] text-white">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6 md:py-32">
            <h2 className="max-w-3xl font-display text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-balance sm:text-6xl">
              Send the site you have. We will show you the one you should have.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70">
              Free custom homepage preview. No card. No follow-up sequence.
            </p>
            <Link
              href="/audit"
              className="mt-10 inline-flex rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[#0A0A0B] transition-colors hover:bg-[#E7E5E4]"
            >
              Get your free preview
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
