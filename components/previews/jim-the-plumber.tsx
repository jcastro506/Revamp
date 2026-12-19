"use client"

import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const MAIN_TEL = "tel:5137310602"
const ALT_TEL = "tel:5133152805"

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "repairs", label: "Repairs & Drains" },
  { id: "water", label: "Water Heaters & Lines" },
  { id: "remodel", label: "Remodeling" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Plumbing service and repairs": { category: "repairs", icon: "wrench" },
  "Faucet repair or replacement": { category: "repairs", icon: "faucet" },
  "Drain cleaning (conventional or high pressure jet)": { category: "repairs", icon: "drain" },
  "Sewer line cleaning and inspection": { category: "repairs", icon: "sewer" },
  "Drain and vent line installation and replacement": { category: "repairs", icon: "vent" },
  "Water heater replacement (standard or tankless)": { category: "water", icon: "heater" },
  "Water line replacement": { category: "water", icon: "line" },
  "Complete or partial plumbing replacement": { category: "water", icon: "replace" },
  "Sump pump and battery backup systems": { category: "water", icon: "sump" },
  "Tile and stone installation / complete remodeling": { category: "remodel", icon: "tile" },
  "Kitchen and bathroom remodeling": { category: "remodel", icon: "remodel" },
}

type IconName =
  | "wrench"
  | "faucet"
  | "drain"
  | "sewer"
  | "vent"
  | "heater"
  | "line"
  | "replace"
  | "sump"
  | "tile"
  | "remodel"

const CREDENTIALS = [
  "OH Lic #44846",
  "Serving Cincinnati Since 2004",
  "Upfront Cost Before Work Begins",
  "No Subs or Temps",
] as const

const HOW_JIM_WORKS = [
  {
    step: "01",
    title: "Free consultation",
    body: "Call for a free consultation. Jim The Plumber LLC looks at the job before any work begins.",
  },
  {
    step: "02",
    title: "Complete cost, given first",
    body: "You receive the complete cost before any work is done. No surprise total after the fact.",
  },
  {
    step: "03",
    title: "No subs or temps",
    body: "The work stays with Jim The Plumber LLC. No subcontractors and no temporary crews.",
  },
] as const

export function JimThePlumberPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 22)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)

  useEffect(() => {
    setMotionReady(!reduced)
  }, [reduced])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const services = useMemo(() => {
    return lead.services.map((name) => ({
      name,
      ...(SERVICE_META[name] ?? { category: "repairs" as const, icon: "wrench" as const }),
    }))
  }, [lead.services])

  const visibleServices = services.filter((service) => category === "all" || service.category === category)
  const license = lead.differentiators.find((point) => point.startsWith("OH Lic")) ?? "OH Lic #44846"
  const offer = lead.differentiators.find((point) => point.includes("$20 off"))
  const promises = lead.differentiators.filter((point) => point !== license && point !== offer)

  return (
    <div className={`jtp-page min-h-dvh overflow-x-clip bg-[#F4EFE6] text-[#122033] selection:bg-[#C6A15B]/35 ${motionReady ? "jtp-motion" : ""}`}>
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C6A15B]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#0B1624" foreground="#F4EFE6" accent="#C6A15B" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C6A15B]/25 bg-[#0B1624]/94 shadow-[0_12px_40px_rgba(8,16,28,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#0B1624]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F4EFE6] sm:text-[1.35rem]`}>
              Jim The Plumber
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C6A15B] uppercase">LLC · Cincinnati</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4EFE6]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C6A15B]">
              Services
            </a>
            <a href="#how-jim-works" className="transition-colors hover:text-[#C6A15B]">
              How Jim works
            </a>
            <a href="#offer" className="transition-colors hover:text-[#C6A15B]">
              $20 offer
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C6A15B]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C6A15B]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4EFE6] uppercase transition hover:border-[#C6A15B] hover:bg-[#C6A15B]/10 sm:px-3.5 sm:text-[12px]"
            >
              <span className="sm:hidden">Consult</span>
              <span className="hidden sm:inline">Consultation</span>
            </button>
            <a
              href={MAIN_TEL}
              className="hidden min-h-11 items-center bg-[#C6A15B] px-3.5 text-[13px] font-semibold tracking-tight text-[#0B1624] transition hover:bg-[#D4B36E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EFE6] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#0B1624] text-[#F4EFE6]">
          <div className="jtp-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div className="jtp-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-16 -right-10 hidden h-[34rem] w-[34rem] will-change-transform md:block"
            aria-hidden
          >
            <BlueprintMark />
          </div>

          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-24 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="jtp-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C6A15B] uppercase">
                Plumbing · Cincinnati, OH
              </p>
              <h1 className={`${display} jtp-hero-in mt-4 max-w-xl text-[clamp(3.1rem,9vw,6.1rem)] leading-[0.9] tracking-[-0.045em]`}>
                The complete cost, before any work begins.
              </h1>
              <p className="jtp-hero-in mt-6 max-w-lg text-lg leading-relaxed text-[#F4EFE6]/78">
                Jim The Plumber LLC serves Cincinnati with licensed plumbing, free consultations, and a complete cost
                given before any work is done. No subs or temps are used.
              </p>
              <p className="jtp-hero-in mt-4 max-w-lg text-base leading-relaxed text-[#C6A15B]/90 italic">
                “That’s the idea I had when I left a larger plumbing firm in 2004.”
              </p>
              <div className="jtp-hero-in mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={MAIN_TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C6A15B] px-6 text-base font-semibold tracking-tight text-[#0B1624] transition hover:-translate-y-0.5 hover:bg-[#D4B36E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4EFE6]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4EFE6]/30 px-6 text-base font-semibold tracking-tight text-[#F4EFE6] transition hover:-translate-y-0.5 hover:border-[#C6A15B] hover:text-[#C6A15B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C6A15B]"
                >
                  Request a free consultation
                </button>
              </div>
            </div>

            <aside className="jtp-hero-in relative border border-[#C6A15B]/35 bg-[#122033]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C6A15B]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C6A15B] uppercase">Licensed in Ohio</p>
              <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>{license}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE6]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE6]/55 uppercase">Main phone</dt>
                  <dd className="mt-1">
                    <a href={MAIN_TEL} className="text-lg font-semibold tracking-tight hover:text-[#C6A15B]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE6]/55 uppercase">Established</dt>
                  <dd className="mt-1">Founded in 2004</dd>
                </div>
              </dl>
            </aside>
          </div>

          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {CREDENTIALS.map((item) => (
              <li key={item} className="bg-[#0B1624] px-5 py-4 text-[12px] font-semibold tracking-[0.12em] text-[#F4EFE6]/88 uppercase sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="jim-services" className="relative">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">The work</p>
              <h2 id="jim-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Eleven verified plumbing services.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4C5C]">
                Filter by the kind of job. Every service listed here is taken from Jim The Plumber LLC’s published work.
              </p>
            </Reveal>

            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`tab-${tab.id}`}
                    aria-controls="service-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#0B1624] text-[#F4EFE6]"
                        : "border border-[#122033]/15 bg-white/70 text-[#122033] hover:border-[#C6A15B] hover:text-[#8A6230]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div id="service-panel" role="tabpanel" aria-labelledby={`tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visibleServices.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#122033]/10 bg-white p-5 shadow-[0_10px_30px_rgba(18,32,51,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C6A15B]/70 hover:shadow-[0_18px_40px_rgba(18,32,51,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C6A15B]/40 bg-[#F4EFE6] text-[#8A6230] transition group-hover:bg-[#0B1624] group-hover:text-[#C6A15B]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="how-jim-works" aria-labelledby="jim-process" className="bg-[#0B1624] text-[#F4EFE6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C6A15B] uppercase">How Jim works</p>
              <h2 id="jim-process" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Upfront pricing. Zero subs.
              </h2>
            </Reveal>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {HOW_JIM_WORKS.map((item, index) => (
                <Reveal
                  key={item.step}
                  delay={reduced ? 0 : index * 90}
                  as="li"
                  className="h-full border border-white/10 bg-[#122033] p-6 transition hover:border-[#C6A15B]/50"
                >
                  <p className={`${display} text-4xl text-[#C6A15B]`}>{item.step}</p>
                  <h3 className={`${display} mt-4 text-2xl tracking-[-0.03em]`}>{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4EFE6]/72">{item.body}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-8">
              <ul className="grid gap-3 sm:grid-cols-2">
                {promises.map((point) => (
                  <li key={point} className="border border-white/10 px-4 py-3 text-sm leading-relaxed text-[#F4EFE6]/82">
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section id="offer" aria-labelledby="jim-offer" className="relative overflow-hidden bg-[#EFE4D2]">
          <div className="jtp-grain pointer-events-none absolute inset-0 opacity-70" aria-hidden />
          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <div className="grid items-stretch gap-0 border border-[#8A6230]/30 bg-[#F7F1E6] shadow-[0_24px_60px_rgba(90,60,20,0.08)] md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
                <div className="flex flex-col justify-center border-b border-dashed border-[#8A6230]/35 p-7 md:border-r md:border-b-0 md:p-10">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Mention the ad</p>
                  <p className={`${display} mt-5 text-[clamp(4.2rem,12vw,7rem)] leading-none tracking-[-0.06em] text-[#0B1624]`}>
                    $20
                  </p>
                  <p className="mt-3 text-lg text-[#3E4C5C]">Off your next service</p>
                </div>
                <div className="p-7 md:p-10">
                  <h2 id="jim-offer" className={`${display} text-[clamp(2rem,4vw,3.1rem)] leading-[0.98] tracking-[-0.04em]`}>
                    $20 off your next service when you mention the ad.
                  </h2>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-[#3E4C5C]">
                    Jim The Plumber LLC publishes this offer for the next service. Call the main line and mention the ad
                    when you schedule.
                  </p>
                  <a
                    href={MAIN_TEL}
                    className="mt-7 inline-flex min-h-12 items-center bg-[#0B1624] px-5 text-sm font-semibold tracking-wide text-[#F4EFE6] transition hover:bg-[#17304A]"
                  >
                    Call {lead.phone} to mention the ad
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="jim-consult" className="bg-[#F4EFE6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Free consultation</p>
              <h2 id="jim-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Ask for a callback, or call now.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4C5C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with Jim The Plumber LLC directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={MAIN_TEL} className="inline-flex min-h-12 items-center justify-center bg-[#0B1624] px-5 text-sm font-semibold text-[#F4EFE6]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#122033]/20 px-5 text-sm font-semibold"
                >
                  Open consultation drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <ConsultationForm lead={lead} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="jim-contact" className="border-t border-[#122033]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Cincinnati, OH</p>
              <h2 id="jim-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Visit, call, or write.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#122033]/10 bg-[#F4EFE6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4C5C]">Serving Cincinnati, OH</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#122033]/10 bg-[#0B1624] p-6 text-[#F4EFE6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C6A15B] uppercase">Phone</p>
                  <a href={MAIN_TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C6A15B]">
                    {lead.phone}
                  </a>
                  <p className="mt-1 text-sm text-[#F4EFE6]/65">Main</p>
                  <a href={ALT_TEL} className="mt-5 inline-flex min-h-11 items-center text-xl font-semibold tracking-tight hover:text-[#C6A15B]">
                    513-315-2805
                  </a>
                  <p className="mt-1 text-sm text-[#F4EFE6]/65">Alternate</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#122033]/10 bg-[#F4EFE6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">Fax and email</p>
                  {lead.fax ? (
                    <>
                      <p className="mt-3 text-2xl font-semibold tracking-tight">{lead.fax}</p>
                      <p className="mt-1 text-sm text-[#3E4C5C]">Fax</p>
                    </>
                  ) : null}
                  <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all text-base underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B1624] text-[#F4EFE6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Jim The Plumber LLC</p>
            <p className="mt-2 text-sm text-[#F4EFE6]/65">{license} · Cincinnati, OH</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EFE6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <ConsultationDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} />
    </div>
  )
}

function ConsultationDrawer({
  open,
  onClose,
  lead,
}: {
  open: boolean
  onClose: () => void
  lead: LeadPreview
}) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[80] flex justify-end">
      <button type="button" className="absolute inset-0 bg-[#0B1624]/55" aria-label="Close consultation drawer" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex h-full w-full max-w-md min-w-0 flex-col overflow-x-hidden overflow-y-auto bg-[#F7F1E6] p-6 shadow-[-20px_0_60px_rgba(8,16,28,0.28)] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8A6230] uppercase">Preview demo</p>
            <h2 id={titleId} className={`${display} mt-2 text-3xl tracking-[-0.03em]`}>
              Free consultation
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center border border-[#122033]/15 text-xl"
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[#3E4C5C]">
          This drawer is part of the homepage preview. It does not submit to a live booking system. Call{" "}
          <a href={MAIN_TEL} className="font-semibold underline-offset-4 hover:underline">
            {lead.phone}
          </a>{" "}
          or email Jim The Plumber LLC directly.
        </p>
        <div className="mt-6 min-w-0">
          <ConsultationForm lead={lead} />
        </div>
      </div>
    </div>
  )
}

function ConsultationForm({ lead, compact = false }: { lead: LeadPreview; compact?: boolean }) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [service, setService] = useState(lead.services[0] ?? "")
  const [note, setNote] = useState("")
  const [ready, setReady] = useState(false)

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Consultation request for ${lead.legalName ?? lead.businessName}`)
    const body = encodeURIComponent(
      [`Name: ${name || "(not given)"}`, `Phone: ${phone || "(not given)"}`, `Service: ${service}`, note ? `Note: ${note}` : ""]
        .filter(Boolean)
        .join("\n"),
    )
    return `mailto:${lead.email}?subject=${subject}&body=${body}`
  }, [lead.businessName, lead.email, lead.legalName, name, note, phone, service])

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setReady(true)
  }

  return (
    <form onSubmit={onSubmit} className={`w-full min-w-0 max-w-full border border-[#122033]/10 bg-white p-5 ${compact ? "shadow-[0_16px_40px_rgba(18,32,51,0.06)]" : ""}`}>
      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">Preview demo form</p>
      <div className="mt-4 grid min-w-0 gap-3">
        <label className="grid min-w-0 gap-1.5 text-sm">
          Name
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="box-border min-h-12 w-full min-w-0 max-w-full border border-[#122033]/15 bg-[#F7F1E6] px-3 text-base outline-none focus:border-[#C6A15B]"
            autoComplete="name"
          />
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm">
          Phone
          <input
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            className="box-border min-h-12 w-full min-w-0 max-w-full border border-[#122033]/15 bg-[#F7F1E6] px-3 text-base outline-none focus:border-[#C6A15B]"
            autoComplete="tel"
            inputMode="tel"
          />
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm">
          Service
          <select
            value={service}
            onChange={(event) => setService(event.target.value)}
            className="box-border min-h-12 w-full min-w-0 max-w-full border border-[#122033]/15 bg-[#F7F1E6] px-3 text-base outline-none focus:border-[#C6A15B]"
          >
            {lead.services.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="grid min-w-0 gap-1.5 text-sm">
          Note
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={3}
            className="box-border w-full min-w-0 max-w-full border border-[#122033]/15 bg-[#F7F1E6] px-3 py-2 text-base outline-none focus:border-[#C6A15B]"
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center bg-[#0B1624] px-4 text-sm font-semibold text-[#F4EFE6] transition hover:bg-[#17304A]"
      >
        Prepare call or email
      </button>
      {ready ? (
        <div className="mt-4 border border-[#C6A15B]/40 bg-[#F7F1E6] p-4 text-sm leading-relaxed" role="status">
          <p>This preview does not send the form. Continue with a direct call or email.</p>
          <div className="mt-3 flex flex-col gap-2">
            <a href={MAIN_TEL} className="inline-flex min-h-11 items-center font-semibold underline-offset-4 hover:underline">
              Call {lead.phone}
            </a>
            <a href={mailto} className="inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
              Email {lead.email}
            </a>
          </div>
        </div>
      ) : null}
    </form>
  )
}

function BlueprintMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C6A15B]/35" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="168" stroke="currentColor" strokeWidth="1" />
      <circle cx="210" cy="210" r="118" stroke="currentColor" strokeWidth="1" />
      <path d="M70 210h280M210 70v280" stroke="currentColor" strokeWidth="1" />
      <path d="M118 118h78v46h-46v78h92v-46h60" stroke="currentColor" strokeWidth="2.2" />
      <path d="M148 292h86v-54h54" stroke="currentColor" strokeWidth="2.2" />
      <rect x="188" y="188" width="44" height="44" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    wrench: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
    faucet: (
      <>
        <path d="M5 10h8a4 4 0 0 1 4 4v1" />
        <path d="M9 10V6h4" />
        <path d="M17 15v3" />
        <path d="M15 20h4" />
      </>
    ),
    drain: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
    sewer: (
      <>
        <path d="M4 16c3-6 13-6 16 0" />
        <path d="M7 16v3h10v-3" />
        <path d="M12 7v4" />
      </>
    ),
    vent: (
      <>
        <path d="M8 19V8l4-3 4 3v11" />
        <path d="M8 12h8" />
      </>
    ),
    heater: (
      <>
        <rect x="7" y="4" width="10" height="16" rx="2" />
        <path d="M10 9h4M10 13h4" />
      </>
    ),
    line: <path d="M4 12h6l2-4 2 8 2-4h4" />,
    replace: (
      <>
        <path d="M7 7h10v10H7z" />
        <path d="M4 12h3M17 12h3" />
      </>
    ),
    sump: (
      <>
        <path d="M6 18h12l-2-8H8L6 18Z" />
        <path d="M12 6v4" />
      </>
    ),
    tile: (
      <>
        <rect x="4" y="4" width="7" height="7" />
        <rect x="13" y="4" width="7" height="7" />
        <rect x="4" y="13" width="7" height="7" />
        <rect x="13" y="13" width="7" height="7" />
      </>
    ),
    remodel: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.jtp-page { color-scheme: light; }
.jtp-page input,
.jtp-page select,
.jtp-page textarea {
  box-sizing: border-box;
  max-width: 100%;
}
.jtp-grid {
  background-image:
    linear-gradient(rgba(198,161,91,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(198,161,91,0.08) 1px, transparent 1px);
  background-size: 42px 42px;
}
.jtp-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
.preview-reveal {
  opacity: 1;
  transform: none;
}
.jtp-motion .preview-reveal {
  opacity: 0;
  transform: translate3d(0, 28px, 0);
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--reveal-delay, 0ms);
  will-change: transform, opacity;
}
.jtp-motion .preview-reveal.is-in {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}
.jtp-motion .preview-reveal.is-prep {
  transition: none;
}
.jtp-hero-in {
  animation: jtp-hero-in 0.85s cubic-bezier(0.22, 1, 0.36, 1) both;
}
.jtp-hero-in:nth-child(2) { animation-delay: 80ms; }
.jtp-hero-in:nth-child(3) { animation-delay: 140ms; }
.jtp-hero-in:nth-child(4) { animation-delay: 200ms; }
.jtp-hero-in:nth-child(5) { animation-delay: 260ms; }
@keyframes jtp-hero-in {
  from { opacity: 0; transform: translate3d(0, 22px, 0); }
  to { opacity: 1; transform: translate3d(0, 0, 0); }
}
@media (prefers-reduced-motion: reduce) {
  .preview-reveal,
  .jtp-motion .preview-reveal,
  .jtp-motion .preview-reveal.is-in,
  .jtp-hero-in {
    opacity: 1;
    transform: none;
    animation: none;
    transition: none;
  }
}
`
