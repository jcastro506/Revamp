"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "alt-page"

const THEME: ConsultTheme = {
  ink: "#1C2420",
  paper: "#F2F0EA",
  accent: "#8A4B2F",
  muted: "#3E433C",
  surface: "#FFFcf7",
  field: "#F2F0EA",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "plumbing", label: "Plumbing" },
  { id: "construction", label: "Construction" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "New plumbing, service work, sewers, water mains, and winterizing": { category: "plumbing", icon: "pipe" },
  "Water heaters, pressure tanks, faucets, and toilets": { category: "plumbing", icon: "heater" },
  "New construction, kitchen and bathroom remodels, and finished basements": { category: "construction", icon: "remodel" },
  "Decks, home additions, siding, and roofing": { category: "construction", icon: "build" },
}

type IconName = "pipe" | "heater" | "remodel" | "build"

export function AlternativePlumbingPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)
  const cell = lead.extraPhones?.find((line) => line.label === "Cell")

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
        ...(SERVICE_META[name] ?? { category: "plumbing" as const, icon: "pipe" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F2F0EA] text-[#1C2420] selection:bg-[#DDD4C4] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8A4B2F]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2420" foreground="#F2F0EA" accent="#8A4B2F" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#8A4B2F]/25 bg-[#1C2420]/94 shadow-[0_12px_40px_rgba(20,28,24,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1C2420]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F2F0EA]`}>Alternative</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A36A] uppercase">Plumbing & Construction · Saint Helen</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F2F0EA]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C4A36A]">
              Two trades
            </a>
            <a href="#lead" className="hover:text-[#C4A36A]">
              Leadership
            </a>
            <a href="#contact" className="hover:text-[#C4A36A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A36A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F2F0EA] uppercase"
            >
              Estimate
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#8A4B2F] px-3.5 text-[13px] font-semibold text-[#F2F0EA] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2420] text-[#F2F0EA]">
          <div className="alt-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div className="alt-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <BuildMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-14 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A36A] uppercase">{lead.location}</p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.4rem,7vw,4.4rem)] leading-[0.96] tracking-[-0.04em]`}>
                {lead.businessName}
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-5 max-w-lg text-lg leading-relaxed text-[#F2F0EA]/78">{lead.tagline}</p>
              {lead.principal ? <p className={`${display} pv-hero-in pv-hero-in-3 mt-4 text-3xl tracking-[-0.03em]`}>{lead.principal}</p> : null}
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#8A4B2F] px-6 text-base font-semibold text-[#F2F0EA]">
                  Call {lead.phone}
                </a>
                {cell ? (
                  <a href={toTelHref(cell.phone)} className="inline-flex min-h-14 items-center justify-center border border-[#F2F0EA]/30 px-6 text-base font-semibold">
                    Cell {cell.phone}
                  </a>
                ) : null}
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 border border-[#C4A36A]/35 bg-[#24302A]/80 p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A36A] uppercase">Two trades</p>
              <p className={`${display} mt-3 text-3xl leading-snug`}>Plumbing and construction under one contractor.</p>
            </aside>
          </div>
        </section>

        <section id="services" aria-labelledby="alt-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4B2F] uppercase">The work</p>
              <h2 id="alt-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Plumbing and construction.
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
                    id={`alt-tab-${tab.id}`}
                    aria-controls="alt-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1C2420] text-[#F2F0EA]" : "border border-[#1C2420]/15 bg-white hover:border-[#8A4B2F]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="alt-panel" role="tabpanel" aria-labelledby={`alt-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#1C2420]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#8A4B2F]/35 bg-[#F2F0EA] text-[#8A4B2F]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="lead" aria-labelledby="alt-lead" className="bg-[#1C2420] text-[#F2F0EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="alt-lead" className={`${display} text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                Led by a licensed builder and Master Plumber.
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-white/10 p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="alt-consult" className="bg-[#F2F0EA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4B2F] uppercase">Estimate</p>
              <h2 id="alt-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Keith, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E433C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap a listed
                number to speak with Alternative Plumbing and Construction, LLC directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="alt-contact" className="border-t border-[#1C2420]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="alt-contact" className={`${display} text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                Phone, cell, and email.
              </h2>
              <p className="mt-4 text-lg">{lead.serviceArea.join(" · ")}</p>
              {lead.address ? <p className="mt-3 text-base text-[#3E433C]">{lead.address}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full bg-[#1C2420] p-6 text-[#F2F0EA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A36A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold hover:text-[#C4A36A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C2420]/10 bg-[#F2F0EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A4B2F] uppercase">Cell</p>
                  {cell ? (
                    <a href={toTelHref(cell.phone)} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold underline-offset-4 hover:underline">
                      {cell.phone}
                    </a>
                  ) : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1C2420]/10 bg-[#F2F0EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A4B2F] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2420] text-[#F2F0EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Alternative Plumbing and Construction, LLC</p>
            <p className="mt-2 text-sm text-[#F2F0EA]/65">Saint Helen, MI</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F2F0EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Estimate request" />
    </div>
  )
}

function BuildMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A36A]/28" fill="none" aria-hidden>
      <path d="M80 300V180l130-80 130 80v120" stroke="currentColor" strokeWidth="2" />
      <path d="M150 300v-80h120v80" stroke="currentColor" strokeWidth="1.6" />
      <path d="M90 210h90v-70h80" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    pipe: <path d="M4 12h6l2-4 2 8 2-4h4" />,
    heater: (
      <>
        <rect x="7" y="4" width="10" height="16" rx="2" />
        <path d="M10 9h4M10 13h4" />
      </>
    ),
    remodel: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    build: <path d="M4 19V9l8-5 8 5v10H4Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.alt-page { color-scheme: light; }
.alt-grid {
  background-image:
    linear-gradient(rgba(196,163,106,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(138,75,47,0.08) 1px, transparent 1px);
  background-size: 42px 42px;
}
.alt-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
