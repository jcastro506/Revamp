"use client"

import { useEffect, useMemo, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "dbr-page"

const THEME: ConsultTheme = {
  ink: "#1A3330",
  paper: "#EDE8DF",
  accent: "#C45C26",
  muted: "#3E4A46",
  surface: "#FBF7F1",
  field: "#EDE8DF",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "repair", label: "Repair" },
  { id: "water", label: "Water & pumps" },
  { id: "lines", label: "Sewer & drain" },
  { id: "build", label: "Build & dig" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Plumbing repair": { category: "repair", icon: "wrench" },
  "Water heaters & sump pumps": { category: "water", icon: "heater" },
  "Sewer & drain": { category: "lines", icon: "drain" },
  "Construction plumbing": { category: "build", icon: "build" },
  Excavation: { category: "build", icon: "dig" },
  "Same day & emergency service": { category: "repair", icon: "clock" },
}

type IconName = "wrench" | "heater" | "drain" | "build" | "dig" | "clock"

export function DbrPlumbingPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)
  const license = lead.differentiators.find((point) => point.toLowerCase().includes("license")) ?? "Master Plumber's License #403"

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
        ...(SERVICE_META[name] ?? { category: "repair" as const, icon: "wrench" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EDE8DF] text-[#1A3330] selection:bg-[#C45C26]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C45C26]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1A3330" foreground="#EDE8DF" accent="#C45C26" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C45C26]/25 bg-[#1A3330]/95 shadow-[0_12px_40px_rgba(16,28,26,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1A3330]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#EDE8DF] sm:text-[1.35rem]`}>
              DBR Plumbing
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-[#E0A07A] uppercase">Mechanical · Syracuse</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EDE8DF]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#E0A07A]">
              Services
            </a>
            <a href="#license" className="hover:text-[#E0A07A]">
              License
            </a>
            <a href="#contact" className="hover:text-[#E0A07A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E0A07A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EDE8DF] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C45C26] px-3.5 text-[13px] font-semibold text-[#FBF7F1] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A3330] text-[#EDE8DF]">
          <div className="dbr-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div className="dbr-grain pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E0A07A] uppercase">
                Plumbing & mechanical · Syracuse, NY
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8.4vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Locally owned plumbing and mechanical work.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EDE8DF]/78">
                {lead.tagline}. DBR Plumbing & Mechanical offers same day service and emergency service 7 days a week,
                with calls taken by 10:00 PM.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C45C26] px-6 text-base font-semibold text-[#FBF7F1]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EDE8DF]/30 px-6 text-base font-semibold"
                >
                  Prepare a request
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 relative border border-[#C45C26]/40 bg-[#223C38] p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C45C26]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0A07A] uppercase">Master plumber</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em] sm:text-4xl`}>{license}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDE8DF]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDE8DF]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={tel} className="text-lg font-semibold hover:text-[#E0A07A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="license" aria-labelledby="dbr-license" className="relative overflow-hidden border-b border-[#1A3330]/10 bg-[#FBF7F1]">
          <div className="pointer-events-none absolute top-4 right-4 hidden h-40 w-40 md:block" aria-hidden>
            <TrenchMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C26] uppercase">Published particulars</p>
              <h2 id="dbr-license" className={`${display} mt-3 max-w-3xl text-[clamp(2rem,4.5vw,3.1rem)] leading-[0.98] tracking-[-0.04em]`}>
                Same day service, with emergency calls 7 days a week.
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 60} as="li" className="border border-[#1A3330]/10 bg-[#EDE8DF] px-5 py-4 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" aria-labelledby="dbr-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C26] uppercase">The work</p>
              <h2 id="dbr-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Repair, mechanical, and excavation.
              </h2>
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
                    id={`dbr-tab-${tab.id}`}
                    aria-controls="dbr-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1A3330] text-[#EDE8DF]" : "border border-[#1A3330]/15 bg-[#FBF7F1] hover:border-[#C45C26]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="dbr-panel" role="tabpanel" aria-labelledby={`dbr-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border-l-4 border-[#C45C26] bg-[#FBF7F1] p-5 shadow-[0_10px_30px_rgba(26,51,48,0.05)] transition hover:-translate-y-1"
                >
                  <span className="flex h-11 w-11 items-center justify-center bg-[#1A3330] text-[#E0A07A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="dbr-area" className="bg-[#1A3330] text-[#EDE8DF]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E0A07A] uppercase">Service area</p>
              <h2 id="dbr-area" className={`${display} mt-3 text-[clamp(2rem,4.5vw,3.1rem)] leading-[0.98] tracking-[-0.04em]`}>
                {lead.serviceArea.join(" · ")}
              </h2>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="dbr-consult" className="bg-[#EDE8DF]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C26] uppercase">Call today</p>
              <h2 id="dbr-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call {lead.phone} today.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A46]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with DBR Plumbing & Mechanical directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="dbr-contact" className="border-t border-[#1A3330]/10 bg-[#FBF7F1]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C26] uppercase">Erie Blvd E</p>
              <h2 id="dbr-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <a href={`mailto:${lead.email}`} className="mt-4 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A3330] text-[#EDE8DF]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>DBR Plumbing & Mechanical</p>
            <p className="mt-2 text-sm text-[#EDE8DF]/65">DBR Plumbing Inc. · Syracuse, NY</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EDE8DF]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Plumbing request" />
    </div>
  )
}

function TrenchMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C45C26]/25" fill="none" aria-hidden>
      <path d="M40 280h340" stroke="currentColor" strokeWidth="2" />
      <path d="M90 280 150 160h120l60 120" stroke="currentColor" strokeWidth="2.2" />
      <path d="M170 210h80" stroke="currentColor" strokeWidth="6" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    wrench: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
    heater: (
      <>
        <rect x="7" y="4" width="10" height="16" rx="2" />
        <path d="M10 9h4M10 13h4" />
      </>
    ),
    drain: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
    build: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    dig: <path d="M4 18h16M7 18 12 6l5 12" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l3 2" />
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
.dbr-page { color-scheme: light; }
.dbr-grid {
  background-image:
    linear-gradient(rgba(196,92,38,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,92,38,0.08) 1px, transparent 1px);
  background-size: 48px 48px;
}
.dbr-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
