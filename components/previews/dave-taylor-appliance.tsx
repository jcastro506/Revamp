"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "dtas-page"

const THEME: ConsultTheme = {
  ink: "#1C2830",
  paper: "#F3F5F6",
  accent: "#C47A2A",
  muted: "#3E4A50",
  surface: "#FBFdfd",
  field: "#F3F5F6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "appliance", label: "Appliances" },
  { id: "hvac", label: "HVAC" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Appliance repair": { category: "appliance", icon: "appliance" },
  "HVAC repair": { category: "hvac", icon: "hvac" },
  "HVAC system sales and installation": { category: "hvac", icon: "install" },
  "After-hours no-heat service": { category: "hvac", icon: "heat" },
}

type IconName = "appliance" | "hvac" | "install" | "heat"

export function DaveTaylorAppliancePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "appliance" as const, icon: "appliance" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3F5F6] text-[#1C2830] selection:bg-[#C47A2A]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C47A2A]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2830" foreground="#F3F5F6" accent="#C47A2A" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-white/10 bg-[#1C2830]/94 backdrop-blur-md" : "border-white/10 bg-[#1C2830]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3F5F6]`}>Dave Taylor</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C47A2A] uppercase">Appliance Service · Gardnerville</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3F5F6]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C47A2A]">Services</a>
            <a href="#hours" className="hover:text-[#C47A2A]">Hours</a>
            <a href="#contact" className="hover:text-[#C47A2A]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#C47A2A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3F5F6] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C47A2A] px-3.5 text-[13px] font-semibold text-[#1C2830] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2830] text-[#F3F5F6]">
          <div className="dtas-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <DialMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C47A2A] uppercase">Appliance repair / HVAC · Gardnerville, NV</p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>Appliance and HVAC service since 1985.</h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3F5F6]/78">{lead.tagline}</p>
              {lead.principal ? <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm text-[#C47A2A]">{lead.principal}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C47A2A] px-6 text-base font-semibold text-[#1C2830]">Call {lead.phone}</a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#F3F5F6]/30 px-6 text-base font-semibold">Prepare a service note</button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 border border-[#C47A2A]/35 bg-[#24343C] p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C47A2A] uppercase">After hours</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>No-heat calls</p>
              <p className="mt-4 text-sm leading-relaxed text-[#F3F5F6]/75">An on-call technician is available for no-heat calls after hours. Call {lead.phone}.</p>
            </aside>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="bg-[#C47A2A] text-[#1C2830]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="dtas-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5418] uppercase">The shop</p>
              <h2 id="dtas-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Repair, HVAC, and after-hours heat.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`dtas-tab-${tab.id}`} aria-controls="dtas-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#1C2830] text-[#F3F5F6]" : "border border-[#1C2830]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="dtas-panel" role="tabpanel" aria-labelledby={`dtas-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 60} as="article" className="flex gap-4 border border-[#1C2830]/10 bg-white p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C47A2A]/40 bg-[#F3F5F6] text-[#8A5418]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 60} as="li" className="border border-[#1C2830]/10 bg-white px-4 py-3 text-sm">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="dtas-consult" className="bg-[#E6EAEC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5418] uppercase">Request</p>
              <h2 id="dtas-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the shop, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A50]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop number to speak with Dave Taylor Appliance Service, LLC directly.</p>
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
              <p className="mt-4 text-base text-[#3E4A50]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#1C2830]/10 bg-[#F3F5F6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5418] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#1C2830]/10 bg-[#1C2830] p-6 text-[#F3F5F6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C47A2A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2830] text-[#F3F5F6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Dave Taylor Appliance Service, LLC</p>
            <p className="mt-2 text-sm text-[#F3F5F6]/65">Gardnerville, NV · Since 1985</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3F5F6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Service note" />
    </div>
  )
}

function DialMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C47A2A]/35" fill="none" aria-hidden>
      <circle cx="120" cy="120" r="78" stroke="currentColor" strokeWidth="1.4" />
      <path d="M120 120 156 84" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="120" cy="120" r="8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    appliance: <path d="M7 4h10v16H7zM10 8h4" />,
    hvac: <path d="M12 4v16M5 8l14 8M19 8 5 16" />,
    install: <path d="M5 8h14v10H5zM9 18v2h6v-2" />,
    heat: <path d="M8 18c0-6 8-6 8 0M12 6v6" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.dtas-page { color-scheme: light; }
.dtas-grid {
  background-image:
    linear-gradient(rgba(196,122,42,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,122,42,0.08) 1px, transparent 1px);
  background-size: 40px 40px;
}
`
