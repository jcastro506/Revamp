"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "finn-page"
const TEL = "tel:+15419296270"

const THEME: ConsultTheme = {
  ink: "#1C2418",
  paper: "#EFE8DC",
  accent: "#8B4A2B",
  muted: "#4A5344",
  surface: "#F7F1E6",
  field: "#EFE8DC",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "homes", label: "Homes" },
  { id: "rooms", label: "Remodel" },
  { id: "cabinets", label: "Cabinetry" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Custom homes": {
    category: "homes",
    icon: "home",
    note: "Custom homes from Finn Construction & Cabinetry in Philomath.",
  },
  Additions: {
    category: "homes",
    icon: "addition",
    note: "Additions from the Philomath builder.",
  },
  Remodeling: {
    category: "rooms",
    icon: "remodel",
    note: "Remodeling by Finn Construction & Cabinetry.",
  },
  Kitchens: {
    category: "rooms",
    icon: "kitchen",
    note: "Kitchens from the Philomath shop.",
  },
  Bathrooms: {
    category: "rooms",
    icon: "bath",
    note: "Bathrooms from Finn Construction & Cabinetry.",
  },
  "Custom cabinetry": {
    category: "cabinets",
    icon: "cabinet",
    note: "Custom cabinetry. Finn Construction & Cabinetry is a custom home builder, remodeler and cabinet maker.",
  },
  "Commercial cabinets": {
    category: "cabinets",
    icon: "commercial",
    note: "Commercial cabinets from the Philomath cabinet maker.",
  },
  "Garage storage": {
    category: "cabinets",
    icon: "garage",
    note: "Garage storage from Finn Construction & Cabinetry.",
  },
}

type IconName = "home" | "addition" | "remodel" | "kitchen" | "bath" | "cabinet" | "commercial" | "garage"

export function FinnConstructionCabinetryPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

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
        ...(SERVICE_META[name] ?? { category: "homes" as const, icon: "home" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EFE8DC] text-[#1C2418] selection:bg-[#8B4A2B]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A574]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2418" foreground="#EFE8DC" accent="#C4A574" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A574]/25 bg-[#1C2418]/94 shadow-[0_12px_40px_rgba(16,22,14,0.3)] backdrop-blur-md" : "border-white/10 bg-[#1C2418]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#EFE8DC] sm:text-[1.35rem]`}>Finn</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">Construction & Cabinetry · Philomath</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EFE8DC]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4A574]">
              Work
            </a>
            <a href="#shop" className="transition-colors hover:text-[#C4A574]">
              The shop
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A574]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A574]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EFE8DC] uppercase transition hover:border-[#C4A574] hover:bg-[#C4A574]/10"
            >
              Preview form
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#C4A574] px-3.5 text-[13px] font-semibold text-[#1C2418] transition hover:bg-[#D4B584] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2418] text-[#EFE8DC]">
          <div className="finn-grainwood pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-6 -right-6 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <JoineryMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.22em] text-[#C4A574] uppercase">
                Custom homes & cabinetry · Philomath, OR · Since 1979
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8.4vw,5.7rem)] leading-[0.9] tracking-[-0.045em]`}>
                Homes, rooms,
                <span className="mt-1 block italic text-[#E4D2B0]">and the cabinets inside.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EFE8DC]/78">{lead.tagline}</p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#EFE8DC]/70">Owner-operated by {lead.principal}.</p>
              ) : null}
              {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm text-[#C4A574]">{lead.established}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A574] px-6 text-base font-semibold text-[#1C2418] transition hover:-translate-y-0.5 hover:bg-[#D4B584]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EFE8DC]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#C4A574] hover:text-[#C4A574]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#C4A574]/35 bg-[#24301E]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A574]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">Main Street</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>201 Main Street</p>
              <p className="mt-2 text-sm leading-relaxed text-[#EFE8DC]/75">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE8DC]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A574]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE8DC]/55 uppercase">In business</dt>
                  <dd className="mt-1">Since 1979</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C2418] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EFE8DC]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="finn-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4A2B] uppercase">The work</p>
              <h2 id="finn-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Custom homes, remodeling, and cabinetry.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5344]">
                Finn Construction & Cabinetry is a custom home builder, remodeler and cabinet maker.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Work categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`finn-tab-${tab.id}`}
                    aria-controls="finn-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1C2418] text-[#EFE8DC]" : "border border-[#1C2418]/15 bg-[#F7F1E6] hover:border-[#8B4A2B]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="finn-panel"
              role="tabpanel"
              aria-labelledby={`finn-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C2418]/10 bg-[#F7F1E6] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B4A2B]/55"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#8B4A2B]/35 bg-[#EFE8DC] text-[#8B4A2B] transition group-hover:bg-[#1C2418] group-hover:text-[#C4A574]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5344]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="finn-shop" className="scroll-mt-24 bg-[#3D4A32] text-[#EFE8DC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A574] uppercase">Owner-operated</p>
              <h2 id="finn-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Peter Finn, and a long-serving staff.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#EFE8DC]/78">
                Daily project leader visits to job sites. Serving Philomath, Corvallis, and the Willamette Valley.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {lead.serviceArea.map((area, index) => (
                <Reveal key={area} delay={reduced ? 0 : index * 80} className="border border-white/15 bg-[#33402A] p-6">
                  <p className={`${display} text-2xl tracking-[-0.03em]`}>{area}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="finn-consult" className="bg-[#E2D6C4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4A2B] uppercase">Call the shop</p>
              <h2 id="finn-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Finn Construction, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5344]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Finn Construction & Cabinetry directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1C2418] px-5 text-sm font-semibold text-[#EFE8DC]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="finn-contact" className="scroll-mt-24 border-t border-[#1C2418]/10 bg-[#F7F1E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4A2B] uppercase">Philomath, OR</p>
              <h2 id="finn-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                201 Main Street.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C2418]/10 bg-[#EFE8DC] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B4A2B] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A5344]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C2418]/10 bg-[#1C2418] p-6 text-[#EFE8DC]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A574]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#EFE8DC]/65">Finn Construction & Cabinetry</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2418] text-[#EFE8DC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Finn Construction & Cabinetry</p>
            <p className="mt-2 text-sm text-[#EFE8DC]/65">Philomath, OR · In business since 1979</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EFE8DC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop preview note" />
    </div>
  )
}

function JoineryMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A574]/28" fill="none" aria-hidden>
      <path d="M70 300 210 90l140 210" stroke="currentColor" strokeWidth="1.6" />
      <path d="M120 300h180" stroke="currentColor" strokeWidth="1.4" />
      <rect x="168" y="188" width="84" height="112" stroke="currentColor" strokeWidth="1.4" />
      <path d="M168 244h84M210 188v112" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    addition: (
      <>
        <path d="M4 19V9l6-4 6 4v10" />
        <path d="M16 12h4v7h-4" />
      </>
    ),
    remodel: (
      <>
        <path d="M5 19V8h14v11" />
        <path d="M9 19v-6h6v6" />
      </>
    ),
    kitchen: (
      <>
        <path d="M5 6h14v4H5z" />
        <path d="M7 10v9M17 10v9M7 15h10" />
      </>
    ),
    bath: (
      <>
        <path d="M5 12h14v3a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" />
        <path d="M8 12V8h3" />
      </>
    ),
    cabinet: (
      <>
        <rect x="6" y="4" width="12" height="16" />
        <path d="M12 4v16M9 12h.01M15 12h.01" />
      </>
    ),
    commercial: (
      <>
        <rect x="4" y="8" width="16" height="11" />
        <path d="M8 8V5h8v3" />
      </>
    ),
    garage: (
      <>
        <path d="M4 11 12 5l8 6v8H4z" />
        <path d="M8 19v-5h8v5" />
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
.finn-page { color-scheme: light; }
.finn-grainwood {
  background:
    radial-gradient(circle at 80% 10%, rgba(196,165,116,0.16), transparent 28%),
    repeating-linear-gradient(90deg, rgba(196,165,116,0.05) 0 2px, transparent 2px 18px),
    linear-gradient(180deg, #1C2418 0%, #151C12 100%);
}
`
