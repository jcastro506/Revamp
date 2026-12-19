"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "studiob-page"

const THEME: ConsultTheme = {
  ink: "#1C1816",
  paper: "#F8F5F0",
  accent: "#6B3038",
  muted: "#3A342C",
  surface: "#FFFcf8",
  field: "#F8F5F0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "cut", label: "Cuts" },
  { id: "color", label: "Color" },
  { id: "treat", label: "Treatments" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Precision haircuts and styling": { category: "cut", icon: "cut" },
  "Hair color and highlighting": { category: "color", icon: "color" },
  "Full-service salon treatments": { category: "treat", icon: "treat" },
}

type IconName = "cut" | "color" | "treat"

export function StudioBSalonPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "cut" as const, icon: "cut" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F8F5F0] text-[#1C1816] selection:bg-[#E8D5D4] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#6B3038]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C1816" foreground="#F8F5F0" accent="#6B3038" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#1C1816]/10 bg-[#F8F5F0]/94 shadow-[0_10px_30px_rgba(28,24,22,0.08)] backdrop-blur-md" : "border-[#1C1816]/10 bg-[#F8F5F0]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.25rem] leading-none tracking-[-0.03em]`}>Studio B</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#6B3038] uppercase">Salon · Shreveport</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1C1816]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#6B3038]">
              In the chair
            </a>
            <a href="#hours" className="hover:text-[#6B3038]">
              Hours
            </a>
            <a href="#contact" className="hover:text-[#6B3038]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1C1816]/20 px-3 text-[11px] font-semibold tracking-[0.14em] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#6B3038] px-3.5 text-[13px] font-semibold text-[#F8F5F0] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="studiob-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <CombMark />
          </div>
          <div className="relative mx-auto max-w-4xl px-5 pt-14 pb-12 text-center sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#6B3038] uppercase">Shreveport, Louisiana</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 text-[clamp(3.4rem,14vw,6.4rem)] leading-[0.88] tracking-[-0.03em]`}>Studio B</h1>
            <p className="pv-hero-in pv-hero-in-3 mt-3 text-[15px] font-medium tracking-[0.22em] uppercase">Salon</p>
            <div className="mx-auto mt-6 h-px w-16 bg-[#6B3038]" aria-hidden />
            <p className={`${display} pv-hero-in pv-hero-in-4 mx-auto mt-6 max-w-lg text-xl leading-snug text-[#3A342C] italic md:text-2xl`}>{lead.tagline}</p>
            {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mx-auto mt-5 max-w-md text-sm leading-relaxed text-[#3A342C]">{lead.hours}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#6B3038] px-6 text-base font-semibold text-[#F8F5F0]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#1C1816]/20 px-6 text-base font-semibold"
              >
                Prepare an appointment note
              </button>
            </div>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" aria-label="Hours" className="bg-[#1C1816] text-[#F8F5F0]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F8F5F0]/70 uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="studiob-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-center text-[11px] font-semibold tracking-[0.22em] text-[#6B3038] uppercase">In the chair</p>
              <h2 id="studiob-services" className={`${display} mt-3 text-center text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Cuts, color, and treatments.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`studiob-tab-${tab.id}`}
                    aria-controls="studiob-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1C1816] text-[#F8F5F0]" : "border border-[#1C1816]/15 bg-white hover:border-[#6B3038]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="studiob-panel" role="tabpanel" aria-labelledby={`studiob-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#1C1816]/10 bg-white p-5 text-center"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center border border-[#6B3038]/30 text-[#6B3038]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="The salon" className="bg-[#EFE6E2]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <ul className="grid gap-3 md:grid-cols-1">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#1C1816]/10 bg-[#F8F5F0] p-5 text-center text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="studiob-consult" className="bg-[#F8F5F0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B3038] uppercase">Inquiry</p>
              <h2 id="studiob-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the salon, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3A342C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the salon
                number to speak with Studio B Salon directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="studiob-contact" className="border-t border-[#1C1816]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 text-center sm:px-8">
            <Reveal>
              <h2 id="studiob-contact" className="text-[11px] font-semibold tracking-[0.22em] uppercase">
                The salon
              </h2>
              <p className={`${display} mt-4 text-2xl leading-relaxed`}>{lead.address}</p>
              <p className="mt-2 text-sm tracking-[0.08em] text-[#3A342C]">{lead.serviceArea.join(" · ")}</p>
              <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C1816] text-[#F8F5F0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Studio B Salon</p>
            <p className="mt-2 text-sm text-[#F8F5F0]/65">Shreveport, LA</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F8F5F0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Salon inquiry" />
    </div>
  )
}

function CombMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#6B3038]/25" fill="none" aria-hidden>
      <rect x="70" y="50" width="100" height="28" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M82 78v90M98 78v90M114 78v90M130 78v90M146 78v90M162 78v90" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cut: <path d="M7 7l10 10M17 7 7 17M6 18h4M14 18h4" />,
    color: <path d="M8 18c0-6 8-6 8 0M12 6v6" />,
    treat: <path d="M6 16c2-8 10-8 12 0M9 10h6" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.studiob-page { color-scheme: light; }
.studiob-wash {
  background:
    radial-gradient(circle at 50% 0%, rgba(107,48,56,0.1), transparent 36%),
    linear-gradient(180deg, #F8F5F0 0%, #EFE6E2 100%);
}
`
