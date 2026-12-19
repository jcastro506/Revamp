"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "tarleton-page"

const THEME: ConsultTheme = {
  ink: "#2A241C",
  paper: "#F6F1E8",
  accent: "#8C3D2F",
  muted: "#4A4036",
  surface: "#FFFcf7",
  field: "#F6F1E8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All shop work" },
  { id: "inspect", label: "Inspection" },
  { id: "maintain", label: "Maintenance" },
  { id: "repair", label: "Repair" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Virginia State Inspections and speedometer calibrations": { category: "inspect", icon: "inspect" },
  "Oil changes, trip checks, and preventative maintenance": { category: "maintain", icon: "oil" },
  "Brake and rotor repairs, steering, and suspension": { category: "repair", icon: "brake" },
  "New and used tires and tire repairs": { category: "repair", icon: "tire" },
  "Engine and transmission diagnostics, timing belts, and AC/heating repair": { category: "repair", icon: "engine" },
}

type IconName = "inspect" | "oil" | "brake" | "tire" | "engine"

export function TarletonOakPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "repair" as const, icon: "engine" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6F1E8] text-[#2A241C] selection:bg-[#E4D3C0] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8C3D2F]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A241C" foreground="#F6F1E8" accent="#8C3D2F" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#2A241C]/10 bg-[#F6F1E8]/94 shadow-[0_10px_30px_rgba(42,36,28,0.08)] backdrop-blur-md" : "border-[#2A241C]/12 bg-[#F6F1E8]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em]`}>Tarleton Oak</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#8C3D2F] uppercase">Service Center · Charlottesville</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A241C]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#8C3D2F]">
              Shop work
            </a>
            <a href="#hours" className="hover:text-[#8C3D2F]">
              Hours
            </a>
            <a href="#contact" className="hover:text-[#8C3D2F]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#2A241C]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#8C3D2F] px-3.5 text-[13px] font-semibold text-[#F6F1E8] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="tarleton-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-4 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <OakMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-12 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#8C3D2F] uppercase">Charlottesville, Virginia</p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 text-[clamp(2.8rem,10vw,5.6rem)] leading-[0.88] tracking-[-0.04em]`}>
                Tarleton Oak
                <span className="mt-2 block text-[0.38em] tracking-[0.16em] uppercase">Service Center</span>
              </h1>
              <p className={`${display} pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-2xl leading-snug italic`}>{lead.tagline}</p>
              {lead.principal ? <p className="pv-hero-in pv-hero-in-3 mt-3 text-base text-[#4A4036]">{lead.principal}</p> : null}
              {lead.established ? <p className="pv-hero-in pv-hero-in-3 mt-1 text-base text-[#4A4036]">{lead.established}</p> : null}
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#8C3D2F] px-6 text-base font-semibold text-[#F6F1E8]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#2A241C]/20 px-6 text-base font-semibold"
                >
                  Prepare a shop note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 border border-[#8C3D2F]/30 bg-white/80 p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8C3D2F] uppercase">East High Street</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>{lead.address}</p>
              {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#4A4036]">{lead.hours}</p> : null}
            </aside>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" aria-label="Hours" className="bg-[#2A241C] text-[#F6F1E8]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F6F1E8]/70 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="tarleton-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C3D2F] uppercase">Shop work</p>
              <h2 id="tarleton-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Inspection, maintenance, and repair.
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
                    id={`tarleton-tab-${tab.id}`}
                    aria-controls="tarleton-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#2A241C] text-[#F6F1E8]" : "border border-[#2A241C]/15 bg-white hover:border-[#8C3D2F]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="tarleton-panel" role="tabpanel" aria-labelledby={`tarleton-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#2A241C]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#8C3D2F]/30 bg-[#F6F1E8] text-[#8C3D2F]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="The shop" className="bg-[#EFE4D6]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <ul className="grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#2A241C]/10 bg-[#F6F1E8] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="tarleton-consult" className="bg-[#F6F1E8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C3D2F] uppercase">Request</p>
              <h2 id="tarleton-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4036]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with Tarleton Oak Service Center directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="tarleton-contact" className="border-t border-[#2A241C]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <h2 id="tarleton-contact" className={`${display} text-3xl tracking-[-0.03em]`}>
                {lead.serviceArea.join(" · ")}
              </h2>
              <a href={tel} className="mt-5 inline-flex min-h-11 items-center text-xl font-semibold underline-offset-4 hover:underline">
                {lead.phone}
              </a>
              <a href={`mailto:${lead.email}`} className="mt-2 block break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A241C] text-[#F6F1E8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Tarleton Oak Service Center</p>
            <p className="mt-2 text-sm text-[#F6F1E8]/65">Charlottesville, VA</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6F1E8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop request" />
    </div>
  )
}

function OakMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#8C3D2F]/25" fill="none" aria-hidden>
      <path d="M120 200V90" stroke="currentColor" strokeWidth="2" />
      <path d="M120 110c-30-10-48-36-46-62 28 4 46 24 46 62Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M120 110c30-10 48-36 46-62-28 4-46 24-46 62Z" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    inspect: <path d="M6 5h12v14H6zM9 9h6M9 13h6" />,
    oil: <path d="M12 4c4 6 6 8 6 11a6 6 0 1 1-12 0c0-3 2-5 6-11Z" />,
    brake: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    tire: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    engine: <path d="M5 10h4l2-3h4l2 3h2v8H5v-8Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.tarleton-page { color-scheme: light; }
.tarleton-wash {
  background:
    radial-gradient(circle at 86% 8%, rgba(140,61,47,0.12), transparent 30%),
    linear-gradient(180deg, #F6F1E8 0%, #EFE4D6 100%);
}
`
