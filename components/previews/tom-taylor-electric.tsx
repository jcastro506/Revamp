"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "taylor-page"

const THEME: ConsultTheme = {
  ink: "#1A1C1E",
  paper: "#F3F1EC",
  accent: "#B56A3A",
  muted: "#4A4742",
  surface: "#FFFcf8",
  field: "#F3F1EC",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "home", label: "Home" },
  { id: "business", label: "Business" },
  { id: "old", label: "Old homes" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Full service electrical installations and repair": { category: "home", icon: "install" },
  "Residential electrical service": { category: "home", icon: "home" },
  "Light commercial electrical service": { category: "business", icon: "shop" },
  "Old home electrical servicing": { category: "old", icon: "old" },
}

type IconName = "install" | "home" | "shop" | "old"

export function TomTaylorElectricPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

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
        ...(SERVICE_META[name] ?? { category: "home" as const, icon: "install" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)
  const oldHomes = lead.differentiators.find((point) => point.toLowerCase().includes("old homes"))

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3F1EC] text-[#1A1C1E] selection:bg-[#B56A3A]/30 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B56A3A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1C1E" foreground="#F3F1EC" accent="#B56A3A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#B56A3A]/30 bg-[#1A1C1E]/95 shadow-[0_12px_40px_rgba(16,16,18,0.3)] backdrop-blur-md" : "border-white/10 bg-[#1A1C1E]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F3F1EC] sm:text-[1.4rem]`}>
              Tom Taylor Electric
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#B56A3A] uppercase">Syracuse, NY</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3F1EC]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#B56A3A]">
              Work
            </a>
            <a href="#homes" className="hover:text-[#B56A3A]">
              Old homes
            </a>
            <a href="#contact" className="hover:text-[#B56A3A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#B56A3A]/55 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3F1EC] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#B56A3A] px-3.5 text-[13px] font-semibold text-[#1A1C1E] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1C1E] text-[#F3F1EC]">
          <div className="taylor-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden />
          <div className="taylor-grain pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-y-0 left-0 w-1.5 bg-[#B56A3A]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 right-0 hidden h-[28rem] w-[28rem] will-change-transform md:block" aria-hidden>
            <CircuitMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#B56A3A] uppercase">Electrical · Syracuse, NY</p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3.1rem,9vw,6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Fair and friendly — for your home or business.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3F1EC]/78">
                Tom Taylor Electric provides full-service electrical installations and repair in Syracuse, with 29 years
                of experience and special care for old homes.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#B56A3A] px-6 text-base font-semibold text-[#1A1C1E]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3F1EC]/30 px-6 text-base font-semibold"
                >
                  Prepare a request
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 border border-[#B56A3A]/40 bg-[#23262A]/85 p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B56A3A] uppercase">Experience</p>
              <p className={`${display} mt-3 text-5xl tracking-[-0.04em]`}>29 years</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3F1EC]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3F1EC]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={tel} className="text-lg font-semibold hover:text-[#B56A3A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {oldHomes ? (
          <section id="homes" aria-labelledby="taylor-homes" className="border-b border-[#1A1C1E]/10 bg-white">
            <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B56A3A] uppercase">Old homes</p>
                <h2 id="taylor-homes" className={`${display} mt-3 max-w-3xl text-[clamp(2rem,4.5vw,3.2rem)] leading-[0.98] tracking-[-0.04em]`}>
                  {oldHomes}
                </h2>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="taylor-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B56A3A] uppercase">The work</p>
              <h2 id="taylor-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Four published electrical services.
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
                    id={`taylor-tab-${tab.id}`}
                    aria-controls="taylor-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1A1C1E] text-[#F3F1EC]" : "border border-[#1A1C1E]/15 bg-white hover:border-[#B56A3A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="taylor-panel" role="tabpanel" aria-labelledby={`taylor-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group border border-[#1A1C1E]/10 bg-white p-6 transition hover:-translate-y-1 hover:border-[#B56A3A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B56A3A]/40 bg-[#F3F1EC] text-[#B56A3A] transition group-hover:bg-[#1A1C1E]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.55rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="taylor-notes" className="bg-[#1A1C1E] text-[#F3F1EC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B56A3A] uppercase">Particulars</p>
              <h2 id="taylor-notes" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                What the shop publishes.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 60} as="li" className="border border-white/10 px-5 py-4 text-sm leading-relaxed text-[#F3F1EC]/84">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="taylor-consult" className="bg-[#F3F1EC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B56A3A] uppercase">Request</p>
              <h2 id="taylor-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Tom Taylor Electric.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4742]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with Tom Taylor Electric directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="taylor-contact" className="border-t border-[#1A1C1E]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B56A3A] uppercase">Syracuse, NY</p>
              <h2 id="taylor-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-4 text-base text-[#4A4742]">Syracuse, NY</p>
              <a href={`mailto:${lead.email}`} className="mt-4 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1C1E] text-[#F3F1EC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Tom Taylor Electric</p>
            <p className="mt-2 text-sm text-[#F3F1EC]/65">Syracuse, NY</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3F1EC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Electrical request" />
    </div>
  )
}

function CircuitMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#B56A3A]/30" fill="none" aria-hidden>
      <path d="M70 120h120v80h80v-60h80" stroke="currentColor" strokeWidth="2" />
      <path d="M90 280h90v-50h140" stroke="currentColor" strokeWidth="2" />
      <circle cx="190" cy="120" r="8" stroke="currentColor" />
      <circle cx="270" cy="200" r="8" stroke="currentColor" />
      <circle cx="180" cy="230" r="8" stroke="currentColor" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    install: <path d="M13 3 6 13h6l-1 8 8-12h-6l0-6Z" />,
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    shop: <path d="M4 10h16v9H4zM7 10V7h10v3" />,
    old: <path d="M5 19V8l7-4 7 4v11H5Zm4-6h6" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.taylor-page { color-scheme: light; }
.taylor-grid {
  background-image:
    linear-gradient(rgba(181,106,58,0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(181,106,58,0.1) 1px, transparent 1px);
  background-size: 36px 36px;
}
.taylor-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
