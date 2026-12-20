"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "rhein-page"

const THEME: ConsultTheme = {
  ink: "#2A2118",
  paper: "#F7F1E6",
  accent: "#7A4E2A",
  muted: "#4A4036",
  surface: "#FFFCF6",
  field: "#F7F1E6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "tax", label: "Tax" },
  { id: "business", label: "Business" },
  { id: "advisory", label: "Advisory" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Tax preparation": { category: "tax", icon: "tax" },
  "Tax planning": { category: "tax", icon: "plan" },
  "Audit representation": { category: "tax", icon: "audit" },
  "Business strategy and planning": { category: "business", icon: "strategy" },
  "Entity formation": { category: "business", icon: "entity" },
  "Financial statement preparation": { category: "business", icon: "statement" },
  "Debt management": { category: "advisory", icon: "debt" },
  "Financial counseling": { category: "advisory", icon: "counsel" },
  "Estate planning": { category: "advisory", icon: "estate" },
  "Fiduciary/trust accounting": { category: "advisory", icon: "trust" },
}

type IconName = "tax" | "plan" | "audit" | "strategy" | "entity" | "statement" | "debt" | "counsel" | "estate" | "trust"

export function RheinheimerAssociatesPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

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
        ...(SERVICE_META[name] ?? { category: "tax" as const, icon: "tax" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F1E6] text-[#2A2118] selection:bg-[#C9B48A]/40 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#7A4E2A]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A2118" foreground="#F7F1E6" accent="#C9B48A" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-[#2A2118]/10 bg-[#F7F1E6]/94 backdrop-blur-md" : "border-[#2A2118]/10 bg-[#F7F1E6]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em]`}>Rheinheimer</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#7A4E2A] uppercase">& Associates · Oakland</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A2118]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#7A4E2A]">Services</a>
            <a href="#practice" className="hover:text-[#7A4E2A]">The practice</a>
            <a href="#contact" className="hover:text-[#7A4E2A]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#2A2118]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#2A2118] px-3.5 text-[13px] font-semibold text-[#F7F1E6] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="rhein-rules pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <LedgerMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#7A4E2A] uppercase">Oakland, California · East Bay</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.04em]`}>Tax preparation and consulting, year-round.</h1>
            <p className={`${display} pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-2xl leading-snug italic`}>{lead.tagline}</p>
            {lead.principal ? <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#4A4036]">{lead.principal}</p> : null}
            {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-2 max-w-xl text-sm leading-relaxed text-[#4A4036]">{lead.established}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#2A2118] px-6 text-base font-semibold text-[#F7F1E6]">Call {lead.phone}</a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#2A2118]/20 px-6 text-base font-semibold">Prepare an inquiry</button>
            </div>
          </div>
        </section>

        <section id="practice" className="bg-[#2A2118] text-[#F7F1E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9B48A] uppercase">The practice</p>
              <h2 className={`${display} mt-3 max-w-3xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>A locally owned East Bay tax practice.</h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-white/10 px-5 py-4 text-sm leading-relaxed text-[#F7F1E6]/84">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" aria-labelledby="rhein-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7A4E2A] uppercase">Client work</p>
              <h2 id="rhein-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Tax, business, and financial counsel.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`rhein-tab-${tab.id}`} aria-controls="rhein-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#2A2118] text-[#F7F1E6]" : "border border-[#2A2118]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="rhein-panel" role="tabpanel" aria-labelledby={`rhein-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 50} as="article" className="flex gap-4 border border-[#2A2118]/10 bg-white p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C9B48A]/50 bg-[#F7F1E6] text-[#7A4E2A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.25rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="rhein-consult" className="bg-[#EFE6D6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7A4E2A] uppercase">Inquiry</p>
              <h2 id="rhein-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the office, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4036]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the office number to speak with Rheinheimer & Associates directly.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 className={`${display} text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-4 text-base text-[#4A4036]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#2A2118]/10 bg-[#F7F1E6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7A4E2A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#2A2118]/10 bg-[#2A2118] p-6 text-[#F7F1E6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9B48A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2118] text-[#F7F1E6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Rheinheimer & Associates</p>
            <p className="mt-2 text-sm text-[#F7F1E6]/65">Oakland, CA · East Bay</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F1E6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Office inquiry" />
    </div>
  )
}

function LedgerMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#7A4E2A]/25" fill="none" aria-hidden>
      <rect x="58" y="40" width="124" height="160" stroke="currentColor" strokeWidth="1.4" />
      <path d="M78 80h84M78 110h84M78 140h60" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    tax: <path d="M7 5h10v14H7zM10 9h4M10 13h4" />,
    plan: <path d="M5 19V7l7-3 7 3v12H5Z" />,
    audit: <><circle cx="11" cy="11" r="6" /><path d="m16 16 4 4" /></>,
    strategy: <path d="M5 17 12 5l7 12H5Z" />,
    entity: <path d="M5 20V8h6v12M13 20V4h6v16" />,
    statement: <path d="M6 5h12v14H6zM9 9h6M9 13h6" />,
    debt: <path d="M5 12h14M8 8h8M8 16h8" />,
    counsel: <path d="M6 18c2-8 10-8 12 0M12 6v4" />,
    estate: <path d="M4 19V9l8-5 8 5v10H4Z" />,
    trust: <path d="M6 6h12v12H6zM9 10h6" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.rhein-page { color-scheme: light; }
.rhein-rules {
  background-image: linear-gradient(rgba(122,78,42,0.06) 1px, transparent 1px);
  background-size: 100% 28px;
}
`
