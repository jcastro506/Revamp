"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "santana-page"

const THEME: ConsultTheme = {
  ink: "#2A2A28",
  paper: "#F2F0EB",
  accent: "#C45A22",
  muted: "#4A4844",
  surface: "#FBFaf7",
  field: "#F2F0EB",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "structure", label: "Foundations & flatwork" },
  { id: "finish", label: "Finish & seal" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Residential concrete foundations and flatwork": { category: "structure", icon: "home" },
  "Commercial concrete foundations and flatwork": { category: "structure", icon: "commercial" },
  "Custom homes": { category: "structure", icon: "custom" },
  "Stamped concrete": { category: "finish", icon: "stamp" },
  "Color concrete": { category: "finish", icon: "color" },
  "Epoxy sealant": { category: "finish", icon: "seal" },
}

type IconName = "home" | "commercial" | "custom" | "stamp" | "color" | "seal"

export function SantanaConcretePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "structure" as const, icon: "home" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F2F0EB] text-[#2A2A28] selection:bg-[#C45A22]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C45A22]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A2A28" foreground="#F2F0EB" accent="#C45A22" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-white/10 bg-[#2A2A28]/94 backdrop-blur-md" : "border-white/10 bg-[#2A2A28]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F2F0EB]`}>Santana Concrete</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C45A22] uppercase">Inc · Riverside</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F2F0EB]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C45A22]">Work</a>
            <a href="#capacity" className="hover:text-[#C45A22]">Capacity</a>
            <a href="#contact" className="hover:text-[#C45A22]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#C45A22]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F2F0EB] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C45A22] px-3.5 text-[13px] font-semibold text-[#F2F0EB] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A2A28] text-[#F2F0EB]">
          <div className="santana-slab pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <SlabMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C45A22] uppercase">Concrete · Riverside, CA · Since 1995</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>Foundations, flatwork, and finished concrete.</h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F2F0EB]/78">{lead.tagline}</p>
            <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C45A22] px-6 text-base font-semibold text-[#F2F0EB]">Call {lead.phone}</a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#F2F0EB]/30 px-6 text-base font-semibold">Prepare a project note</button>
            </div>
          </div>
        </section>

        <section id="capacity" className="border-b border-[#2A2A28]/10 bg-[#E6E2DA]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 60} as="li" className="border border-[#2A2A28]/10 bg-[#F2F0EB] p-5 text-sm leading-relaxed">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" aria-labelledby="santana-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3E16] uppercase">The pour</p>
              <h2 id="santana-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Residential, commercial, and finish work.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`santana-tab-${tab.id}`} aria-controls="santana-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#2A2A28] text-[#F2F0EB]" : "border border-[#2A2A28]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="santana-panel" role="tabpanel" aria-labelledby={`santana-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 60} as="article" className="h-full border border-[#2A2A28]/10 bg-white p-5">
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C45A22]/40 bg-[#F2F0EB] text-[#8A3E16]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="santana-consult" className="bg-[#F2F0EB]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3E16] uppercase">Request</p>
              <h2 id="santana-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the office, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4844]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the office number to speak with Santana Concrete Inc directly.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="border-t border-[#2A2A28]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 className={`${display} text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-4 text-base text-[#4A4844]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#2A2A28]/10 bg-[#F2F0EB] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A3E16] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#2A2A28]/10 bg-[#2A2A28] p-6 text-[#F2F0EB]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C45A22] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2A28] text-[#F2F0EB]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Santana Concrete Inc</p>
            <p className="mt-2 text-sm text-[#F2F0EB]/65">Riverside, CA · Since 1995</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F2F0EB]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Project note" />
    </div>
  )
}

function SlabMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C45A22]/35" fill="none" aria-hidden>
      <rect x="40" y="70" width="160" height="100" stroke="currentColor" strokeWidth="1.6" />
      <path d="M40 120h160M120 70v100" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    home: <path d="M4 11 12 4l8 7v9H4z" />,
    commercial: <path d="M5 20V8h6v12M13 20V4h6v16" />,
    custom: <path d="M4 20V10l8-6 8 6v10H4Z" />,
    stamp: <><rect x="4" y="4" width="7" height="7" /><rect x="13" y="4" width="7" height="7" /><rect x="4" y="13" width="7" height="7" /><rect x="13" y="13" width="7" height="7" /></>,
    color: <path d="M6 16c2-8 10-8 12 0M12 6v4" />,
    seal: <path d="M5 12h14v6H5zM8 12V8h8v4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.santana-page { color-scheme: light; }
.santana-slab {
  background:
    repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 18px),
    linear-gradient(180deg, #2A2A28 0%, #3A3A36 100%);
}
`
