"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "psi-page"

const THEME: ConsultTheme = {
  ink: "#0E2A32",
  paper: "#F3EEE4",
  accent: "#C46A2D",
  muted: "#3E4C52",
  surface: "#FFF9F1",
  field: "#F3EEE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "service", label: "Service" },
  { id: "lines", label: "Lines & excavation" },
  { id: "build", label: "Residential & commercial" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Plumbing repair and maintenance": { category: "service", icon: "wrench" },
  "Drain cleaning": { category: "service", icon: "drain" },
  "Water heaters": { category: "service", icon: "heater" },
  "Sewer and water service installation": { category: "lines", icon: "line" },
  "Plumbing excavation": { category: "lines", icon: "excavate" },
  "Residential plumbing": { category: "build", icon: "home" },
  "Commercial plumbing and construction": { category: "build", icon: "build" },
  "Facility/property maintenance": { category: "build", icon: "facility" },
}

type IconName = "wrench" | "drain" | "heater" | "line" | "excavate" | "home" | "build" | "facility"

export function PlumbingSystemsPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)

  useEffect(() => {
    setMotionReady(!reduced)
  }, [reduced])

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
        ...(SERVICE_META[name] ?? { category: "service" as const, icon: "wrench" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EEE4] text-[#0E2A32] selection:bg-[#C46A2D]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C46A2D]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#0E2A32" foreground="#F3EEE4" accent="#C46A2D" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${scrolled ? "border-[#C46A2D]/25 bg-[#0E2A32]/94 shadow-[0_12px_40px_rgba(8,16,28,0.28)] backdrop-blur-md" : "border-white/10 bg-[#0E2A32]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3EEE4] sm:text-[1.35rem]`}>Plumbing Systems</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C46A2D] uppercase">Inc. · Lexington</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EEE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C46A2D]">Services</a>
            <a href="#license" className="hover:text-[#C46A2D]">License</a>
            <a href="#contact" className="hover:text-[#C46A2D]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#C46A2D]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EEE4] uppercase">
              Consult
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C46A2D] px-3.5 text-[13px] font-semibold text-[#0E2A32] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#0E2A32] text-[#F3EEE4]">
          <div className="psi-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-12 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <PipeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C46A2D] uppercase">Plumbing · Lexington, KY</p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Full-service plumbing, locally owned since 2005.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EEE4]/78">
                Plumbing Systems, Inc. serves Lexington and surrounding counties with residential and commercial plumbing, drain cleaning, water heaters, and sewer and water service installation.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C46A2D] px-6 text-base font-semibold text-[#0E2A32]">Call {lead.phone}</a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#F3EEE4]/30 px-6 text-base font-semibold">
                  Prepare a service note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 relative border border-[#C46A2D]/35 bg-[#14343C]/80 p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C46A2D]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C46A2D] uppercase">Master Plumbing License</p>
              <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>M6813</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Office</dt>
                  <dd className="mt-1">
                    <a href={tel} className="text-lg font-semibold hover:text-[#C46A2D]">{lead.phone}</a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#0E2A32] px-5 py-4 text-[12px] font-semibold tracking-[0.12em] text-[#F3EEE4]/88 uppercase sm:px-6">{item}</li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="psi-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A1E] uppercase">The work</p>
              <h2 id="psi-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>Repair, lines, and construction plumbing.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`psi-tab-${tab.id}`} aria-controls="psi-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#0E2A32] text-[#F3EEE4]" : "border border-[#0E2A32]/15 bg-white/70"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="psi-panel" role="tabpanel" aria-labelledby={`psi-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 70} as="article" className="h-full border border-[#0E2A32]/10 bg-white p-5">
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C46A2D]/40 bg-[#F3EEE4] text-[#8A4A1E]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.35rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="license" className="bg-[#0E2A32] text-[#F3EEE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C46A2D] uppercase">Coverage</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>{lead.serviceArea.join(" · ")}</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F3EEE4]/75">Financing is offered. Call the office to talk through a residential or commercial job.</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="psi-consult" className="bg-[#F3EEE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A1E] uppercase">Request</p>
              <h2 id="psi-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the office, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4C52]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the office number to speak with Plumbing Systems, Inc. directly.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="border-t border-[#0E2A32]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A1E] uppercase">Lexington, KY</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#0E2A32]/10 bg-[#F3EEE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A4A1E] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#0E2A32]/10 bg-[#0E2A32] p-6 text-[#F3EEE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C46A2D] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0E2A32] text-[#F3EEE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Plumbing Systems, Inc.</p>
            <p className="mt-2 text-sm text-[#F3EEE4]/65">Master Plumbing License M6813 · Lexington, KY</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EEE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Service note" />
    </div>
  )
}

function PipeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C46A2D]/35" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="168" stroke="currentColor" strokeWidth="1" />
      <path d="M90 210h90v-70h70v140h80" stroke="currentColor" strokeWidth="2.2" />
      <rect x="188" y="188" width="44" height="44" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    wrench: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
    drain: <><circle cx="12" cy="12" r="7" /><path d="M12 8v8M8 12h8" /></>,
    heater: <><rect x="7" y="4" width="10" height="16" rx="2" /><path d="M10 9h4M10 13h4" /></>,
    line: <path d="M4 12h6l2-4 2 8 2-4h4" />,
    excavate: <path d="M4 18h16M7 18V9l5-4 5 4v9" />,
    home: <path d="M4 11 12 4l8 7v9H4z" />,
    build: <path d="M5 20V8h6v12M13 20V4h6v16" />,
    facility: <path d="M4 20V9l8-5 8 5v11H4Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.psi-page { color-scheme: light; }
.psi-grid {
  background-image:
    linear-gradient(rgba(196,106,45,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,106,45,0.08) 1px, transparent 1px);
  background-size: 42px 42px;
}
`
