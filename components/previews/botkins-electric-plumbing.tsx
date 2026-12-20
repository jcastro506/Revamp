"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "botkins-page"

const THEME: ConsultTheme = {
  ink: "#1C2430",
  paper: "#F4F1EA",
  accent: "#C9842A",
  muted: "#3E4650",
  surface: "#FFFCF6",
  field: "#F4F1EA",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "trade", label: "Electrical & plumbing" },
  { id: "store", label: "Hardware store" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Commercial electrical and plumbing": { category: "trade", icon: "commercial" },
  "Residential electrical and plumbing": { category: "trade", icon: "home" },
  "New construction": { category: "trade", icon: "build" },
  "Hardware merchandise": { category: "store", icon: "hardware" },
  "Key cutting": { category: "store", icon: "key" },
  "Rug Doctor rental": { category: "store", icon: "rental" },
}

type IconName = "commercial" | "home" | "build" | "hardware" | "key" | "rental"

export function BotkinsElectricPlumbingPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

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
        ...(SERVICE_META[name] ?? { category: "trade" as const, icon: "home" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F1EA] text-[#1C2430] selection:bg-[#C9842A]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C9842A]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2430" foreground="#F4F1EA" accent="#C9842A" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-white/10 bg-[#1C2430]/94 backdrop-blur-md" : "border-white/10 bg-[#1C2430]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#F4F1EA] sm:text-[1.3rem]`}>Botkins Electric</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C9842A] uppercase">& Plumbing · Botkins</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4F1EA]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C9842A]">Services</a>
            <a href="#hours" className="hover:text-[#C9842A]">Hours</a>
            <a href="#contact" className="hover:text-[#C9842A]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#C9842A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4F1EA] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C9842A] px-3.5 text-[13px] font-semibold text-[#1C2430] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2430] text-[#F4F1EA]">
          <div className="botkins-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <TradeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-14 sm:px-8 md:grid-cols-2 md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C9842A] uppercase">Botkins, Ohio · Since 1951</p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>Electrical, plumbing, and a hardware counter.</h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4F1EA]/78">{lead.tagline}</p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C9842A] px-6 text-base font-semibold text-[#1C2430]">Call {lead.phone}</a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#F4F1EA]/30 px-6 text-base font-semibold">Prepare a shop note</button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 border border-[#C9842A]/35 bg-[#243040] p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9842A] uppercase">Ohio license</p>
              <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>#21992</p>
              <p className="mt-4 text-sm leading-relaxed text-[#F4F1EA]/75">Family owned, insured, and a Better Business Bureau member. Serving Botkins and north central Shelby County.</p>
            </aside>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="bg-[#C9842A] text-[#1C2430]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="botkins-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A18] uppercase">The shop</p>
              <h2 id="botkins-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Contractor work and hardware services.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`botkins-tab-${tab.id}`} aria-controls="botkins-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#1C2430] text-[#F4F1EA]" : "border border-[#1C2430]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="botkins-panel" role="tabpanel" aria-labelledby={`botkins-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 60} as="article" className="h-full border border-[#1C2430]/10 bg-white p-5">
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C9842A]/40 bg-[#F4F1EA] text-[#8A5A18]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 60} as="li" className="border border-[#1C2430]/10 bg-[#F4F1EA] px-4 py-3 text-sm">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="botkins-consult" className="bg-[#E8E2D4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A18] uppercase">Request</p>
              <h2 id="botkins-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the shop, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4650]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop number to speak with Botkins Electric & Plumbing Co., Inc. directly.</p>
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
              <p className="mt-4 text-base text-[#3E4650]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#1C2430]/10 bg-[#F4F1EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5A18] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#1C2430]/10 bg-[#1C2430] p-6 text-[#F4F1EA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9842A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2430] text-[#F4F1EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Botkins Electric & Plumbing Co., Inc.</p>
            <p className="mt-2 text-sm text-[#F4F1EA]/65">Botkins, OH · Since 1951</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F1EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop inquiry" />
    </div>
  )
}

function TradeMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C9842A]/35" fill="none" aria-hidden>
      <path d="M70 170 120 50l50 120" stroke="currentColor" strokeWidth="1.6" />
      <path d="M90 130h60" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="120" cy="120" r="78" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    commercial: <path d="M5 20V8h6v12M13 20V4h6v16" />,
    home: <path d="M4 11 12 4l8 7v9H4z" />,
    build: <path d="M4 20V10l8-6 8 6v10H4Z" />,
    hardware: <path d="M7 7h10v10H7zM10 10h4" />,
    key: <path d="M8 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm4 0h8v3" />,
    rental: <path d="M6 16h12l-2-8H8L6 16Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.botkins-page { color-scheme: light; }
.botkins-grid {
  background-image:
    linear-gradient(rgba(201,132,42,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(201,132,42,0.08) 1px, transparent 1px);
  background-size: 36px 36px;
}
`
