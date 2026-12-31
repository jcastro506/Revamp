"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "hyatt-page"
const TEL = "tel:+17063438033"

const THEME: ConsultTheme = {
  ink: "#1B2A24",
  paper: "#F3EDE3",
  accent: "#9A6B2F",
  muted: "#3E4C46",
  surface: "#FBF7F0",
  field: "#F3EDE3",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All coverage" },
  { id: "personal", label: "Personal" },
  { id: "property", label: "Home & water" },
  { id: "business", label: "Business & extra" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Auto insurance": {
    category: "personal",
    icon: "auto",
    note: "Auto insurance from The Hyatt Agency, LLC in Augusta.",
  },
  "Home insurance": {
    category: "property",
    icon: "home",
    note: "Home insurance from the independent Augusta agency.",
  },
  "Commercial insurance": {
    category: "business",
    icon: "biz",
    note: "Commercial insurance from The Hyatt Agency, LLC.",
  },
  "Life insurance": {
    category: "personal",
    icon: "life",
    note: "Life insurance from the owner-led agency.",
  },
  "Umbrella insurance": {
    category: "business",
    icon: "umbrella",
    note: "Umbrella insurance from The Hyatt Agency, LLC.",
  },
  "Motorcycle insurance": {
    category: "personal",
    icon: "moto",
    note: "Motorcycle insurance from the Augusta agency.",
  },
  "Boat insurance": {
    category: "property",
    icon: "boat",
    note: "Boat insurance from The Hyatt Agency, LLC.",
  },
}

type IconName = "auto" | "home" | "biz" | "life" | "umbrella" | "moto" | "boat"

const COMMUNITY = [
  "Athens Humane Society",
  "Augusta GreenJackets",
  "Local Little League",
] as const

export function TheHyattAgencyLlcAugustaPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const services = useMemo(
    () =>
      lead.services.map((name) => ({
        name,
        ...(SERVICE_META[name] ?? { category: "personal" as const, icon: "home" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EDE3] text-[#1B2A24] selection:bg-[#C4A36A]/35 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A36A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1B2A24" foreground="#F3EDE3" accent="#C4A36A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A36A]/25 bg-[#1B2A24]/94 shadow-[0_12px_40px_rgba(12,22,18,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1B2A24]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#F3EDE3] sm:text-[1.3rem]`}>The Hyatt Agency</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A36A] uppercase">Independent · Augusta, GA</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EDE3]/78 lg:flex" aria-label="Preview sections">
            <a href="#coverage" className="transition-colors hover:text-[#C4A36A]">
              Coverage
            </a>
            <a href="#agency" className="transition-colors hover:text-[#C4A36A]">
              Agency
            </a>
            <a href="#community" className="transition-colors hover:text-[#C4A36A]">
              Community
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A36A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A36A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EDE3] uppercase transition hover:border-[#C4A36A] hover:bg-[#C4A36A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A36A] px-3.5 text-[13px] font-semibold tracking-tight whitespace-nowrap text-[#1B2A24] transition hover:bg-[#D4B57A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1B2A24] text-[#F3EDE3]">
          <div className="hyatt-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="hyatt-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <PolicyMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A36A] uppercase">
                Independent insurance agency · Augusta, GA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Owner-led coverage
                <span className="mt-2 block italic text-[#E4D2B0]">for Augusta and Athens.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EDE3]/78">
                The Hyatt Agency, LLC is an independent insurance agency in Augusta. Kevin Hyatt is a licensed agent in
                Georgia, South Carolina and additional states. The agency serves Augusta, Athens and the surrounding areas.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-lg text-sm leading-relaxed text-[#F3EDE3]/70">
                Progressive and Geico agent. Owner-led personal service.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A36A] px-6 text-base font-semibold tracking-tight text-[#1B2A24] transition hover:-translate-y-0.5 hover:bg-[#D4B57A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EDE3]/30 px-6 text-base font-semibold tracking-tight text-[#F3EDE3] transition hover:-translate-y-0.5 hover:border-[#C4A36A] hover:text-[#C4A36A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A36A]/35 bg-[#24362E]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A36A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A36A] uppercase">Agency hours</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Weekdays 9–5</p>
              {lead.hours ? <p className="mt-2 text-sm leading-relaxed text-[#F3EDE3]/75">{lead.hours}</p> : null}
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE3]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A36A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE3]/55 uppercase">Owner</dt>
                  <dd className="mt-1">{lead.principal}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE3]/55 uppercase">Licensed</dt>
                  <dd className="mt-1">Georgia, South Carolina and additional states</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1B2A24] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EDE3]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="coverage" aria-labelledby="hyatt-coverage" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A6B2F] uppercase">Coverage</p>
              <h2 id="hyatt-coverage" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Auto, home, commercial, and the rest of the list.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4C46]">
                Filter the published coverage. Every line here is a service named for The Hyatt Agency, LLC.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Coverage categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`hyatt-tab-${tab.id}`}
                    aria-controls="hyatt-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1B2A24] text-[#F3EDE3]" : "border border-[#1B2A24]/15 bg-[#FBF7F0] hover:border-[#C4A36A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="hyatt-panel" role="tabpanel" aria-labelledby={`hyatt-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1B2A24]/10 bg-[#FBF7F0] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4A36A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A36A]/40 bg-[#F3EDE3] text-[#9A6B2F] transition group-hover:bg-[#1B2A24] group-hover:text-[#C4A36A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4C46]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="agency" aria-labelledby="hyatt-agency" className="scroll-mt-24 bg-[#1B2A24] text-[#F3EDE3]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A36A] uppercase">The agency</p>
              <h2 id="hyatt-agency" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Kevin Hyatt, licensed in Georgia and South Carolina.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3EDE3]/78">
                Owner-led personal service from an independent agency. Kevin Hyatt is a licensed agent in Georgia, South
                Carolina and additional states.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/12 bg-[#24362E] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A36A] uppercase">Independent agency</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Progressive and Geico agent</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE3]/72">
                  The Hyatt Agency, LLC is a Progressive and Geico agent. Those names appear here as text only.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#24362E] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A36A] uppercase">Service area</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE3]/72">
                  Serves Augusta, Athens and the surrounding areas.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="community" aria-labelledby="hyatt-community" className="scroll-mt-24 bg-[#E7DCC8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A6B2F] uppercase">Local community</p>
              <h2 id="hyatt-community" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Active local community supporter.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4C46]">
                The Hyatt Agency, LLC supports the Athens Humane Society, the Augusta GreenJackets and local Little League.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {COMMUNITY.map((item, index) => (
                <Reveal
                  key={item}
                  delay={reduced ? 0 : index * 80}
                  as="li"
                  className="border border-[#1B2A24]/10 bg-[#FBF7F0] p-6"
                >
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9A6B2F] uppercase">Supported locally</p>
                  <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{item}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="hyatt-consult" className="bg-[#F3EDE3]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A6B2F] uppercase">Call the agency</p>
              <h2 id="hyatt-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call The Hyatt Agency, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4C46]">
                This preview form does not send a request to a server. Call {lead.phone} to reach The Hyatt Agency, LLC
                directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1B2A24] px-5 text-sm font-semibold text-[#F3EDE3]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="hyatt-contact" className="scroll-mt-24 border-t border-[#1B2A24]/10 bg-[#FBF7F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A6B2F] uppercase">Augusta, GA</p>
              <h2 id="hyatt-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Call the agency.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1B2A24]/10 bg-[#F3EDE3] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9A6B2F] uppercase">Location</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.location}</p>
                  <p className="mt-4 text-sm text-[#3E4C46]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              {lead.hours ? (
                <Reveal delay={reduced ? 0 : 70}>
                  <article className="h-full border border-[#1B2A24]/10 bg-[#F3EDE3] p-6">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9A6B2F] uppercase">Hours</p>
                    <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.hours}</p>
                  </article>
                </Reveal>
              ) : null}
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1B2A24]/10 bg-[#1B2A24] p-6 text-[#F3EDE3]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A36A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A36A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F3EDE3]/65">The Hyatt Agency, LLC</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1B2A24] text-[#F3EDE3]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>The Hyatt Agency, LLC</p>
            <p className="mt-2 text-sm text-[#F3EDE3]/65">Augusta, GA · Independent insurance agency</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EDE3]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Agency preview note" />
    </div>
  )
}

function PolicyMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A36A]/28" fill="none" aria-hidden>
      <rect x="92" y="58" width="236" height="304" stroke="currentColor" strokeWidth="1.4" />
      <path d="M124 118h172M124 158h172M124 198h120" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="268" cy="292" r="36" stroke="currentColor" strokeWidth="1.3" />
      <path d="M252 292h32M268 276v32" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    auto: (
      <>
        <path d="M4 14h16l-1.5-5H5.5L4 14Z" />
        <path d="M6 14v3M18 14v3" />
        <circle cx="7.5" cy="17.5" r="1.2" />
        <circle cx="16.5" cy="17.5" r="1.2" />
      </>
    ),
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    biz: (
      <>
        <rect x="4" y="8" width="16" height="11" />
        <path d="M8 8V5h8v3" />
      </>
    ),
    life: (
      <>
        <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9Z" />
      </>
    ),
    umbrella: (
      <>
        <path d="M4 12a8 8 0 0 1 16 0H4Z" />
        <path d="M12 12v6a2 2 0 0 0 4 0" />
      </>
    ),
    moto: (
      <>
        <circle cx="6.5" cy="16.5" r="2.5" />
        <circle cx="17.5" cy="16.5" r="2.5" />
        <path d="M9 16.5h5l2-5h3M11 11.5 9 8h4" />
      </>
    ),
    boat: (
      <>
        <path d="M4 16c3 3 13 3 16 0" />
        <path d="M12 6v8" />
        <path d="M12 6 18 14H6L12 6Z" />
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
.hyatt-page { color-scheme: light; }
.hyatt-wash {
  background:
    radial-gradient(circle at 82% 8%, rgba(196,163,106,0.2), transparent 30%),
    linear-gradient(180deg, #1B2A24 0%, #14201C 100%);
}
.hyatt-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
