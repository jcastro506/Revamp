"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "dels-page"

const THEME: ConsultTheme = {
  ink: "#1A1C1E",
  paper: "#F3F1EC",
  accent: "#B4332A",
  muted: "#3E4246",
  surface: "#FBFaf7",
  field: "#F3F1EC",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "maintain", label: "Maintenance" },
  { id: "repair", label: "Repair" },
  { id: "systems", label: "Systems" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Oil and filter service": { category: "maintain", icon: "oil" },
  "Tires and batteries": { category: "maintain", icon: "tire" },
  "Engine repair and rebuilding": { category: "repair", icon: "engine" },
  "Brake repair": { category: "repair", icon: "brake" },
  "Transmission and clutch service": { category: "repair", icon: "trans" },
  "Exhaust repair": { category: "repair", icon: "exhaust" },
  "Check engine diagnostics": { category: "systems", icon: "diag" },
  "Suspension and steering": { category: "systems", icon: "steer" },
  "Air conditioning and heater service": { category: "systems", icon: "ac" },
  "Electrical diagnosis": { category: "systems", icon: "electric" },
  "Timing belt and water pump replacement": { category: "repair", icon: "belt" },
}

type IconName = "oil" | "tire" | "engine" | "brake" | "trans" | "exhaust" | "diag" | "steer" | "ac" | "electric" | "belt"

export function DelsAutomotivePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "repair" as const, icon: "engine" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3F1EC] text-[#1A1C1E] selection:bg-[#B4332A]/20 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B4332A]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1C1E" foreground="#F3F1EC" accent="#B4332A" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-white/10 bg-[#1A1C1E]/94 backdrop-blur-md" : "border-white/10 bg-[#1A1C1E]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F3F1EC]`}>Del’s Automotive</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#B4332A] uppercase">Service · Suquamish</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3F1EC]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#E8B4AE]">Services</a>
            <a href="#shop" className="hover:text-[#E8B4AE]">The shop</a>
            <a href="#contact" className="hover:text-[#E8B4AE]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#B4332A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3F1EC] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#B4332A] px-3.5 text-[13px] font-semibold text-[#F3F1EC] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1C1E] text-[#F3F1EC]">
          <div className="dels-bay pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <WheelMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E8B4AE] uppercase">Auto repair · Suquamish, WA · Since 1980</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>Family-owned repair for Kitsap County.</h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F3F1EC]/78">{lead.tagline} Domestic and foreign cars, light trucks, heavy duty trucks, and classic auto work.</p>
            {lead.principal ? <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm text-[#E8B4AE]">Founded by {lead.principal}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#B4332A] px-6 text-base font-semibold text-[#F3F1EC]">Call {lead.phone}</a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#F3F1EC]/30 px-6 text-base font-semibold">Prepare a shop note</button>
            </div>
          </div>
        </section>

        <section id="shop" className="border-b border-[#1A1C1E]/10">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 60} as="li" className="border border-[#1A1C1E]/10 bg-white p-5 text-sm leading-relaxed">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" aria-labelledby="dels-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4332A] uppercase">The bay</p>
              <h2 id="dels-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Maintenance, repair, and diagnostics.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`dels-tab-${tab.id}`} aria-controls="dels-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#1A1C1E] text-[#F3F1EC]" : "border border-[#1A1C1E]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="dels-panel" role="tabpanel" aria-labelledby={`dels-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 50} as="article" className="h-full border border-[#1A1C1E]/10 bg-white p-5">
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B4332A]/30 bg-[#F3F1EC] text-[#B4332A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.25rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="dels-consult" className="bg-[#E8E4DC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4332A] uppercase">Request</p>
              <h2 id="dels-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the shop, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4246]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop number to speak with Del’s Automotive Service directly.</p>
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
              <p className="mt-4 text-base text-[#3E4246]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#1A1C1E]/10 bg-[#F3F1EC] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B4332A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#1A1C1E]/10 bg-[#1A1C1E] p-6 text-[#F3F1EC]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8B4AE] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1C1E] text-[#F3F1EC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Del’s Automotive Service</p>
            <p className="mt-2 text-sm text-[#F3F1EC]/65">Suquamish, WA · Since 1980</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3F1EC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop inquiry" />
    </div>
  )
}

function WheelMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#B4332A]/35" fill="none" aria-hidden>
      <circle cx="120" cy="120" r="78" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="120" cy="120" r="28" stroke="currentColor" strokeWidth="1.4" />
      <path d="M120 42v50M120 148v50M42 120h50M148 120h50" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    oil: <path d="M8 6h8v4H8zM7 10h10v10H7z" />,
    tire: <><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="3" /></>,
    engine: <path d="M5 10h10v8H5zM15 12h4v4h-4" />,
    brake: <><circle cx="12" cy="12" r="7" /><path d="M12 8v8" /></>,
    trans: <path d="M6 8h12v8H6zM9 8V5h6v3" />,
    exhaust: <path d="M4 14h10l4-4h2M14 14v4" />,
    diag: <path d="M5 7h14v10H5zM8 12h3l2-3 2 6 2-3h3" />,
    steer: <><circle cx="12" cy="12" r="7" /><path d="M12 12 8 8" /></>,
    ac: <path d="M12 4v16M5 8l14 8M19 8 5 16" />,
    electric: <path d="M13 4 7 13h5l-1 7 6-9h-5l1-7Z" />,
    belt: <path d="M6 8h12v8H6zM9 8V6h6v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.dels-page { color-scheme: light; }
.dels-bay {
  background:
    repeating-linear-gradient(90deg, rgba(180,51,42,0.08) 0 2px, transparent 2px 48px),
    linear-gradient(180deg, #1A1C1E 0%, #242628 100%);
}
`
