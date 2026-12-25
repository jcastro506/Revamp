"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "azza-page"

const THEME: ConsultTheme = {
  ink: "#2A2420",
  paper: "#EDE6DA",
  accent: "#3D4F45",
  muted: "#4A433C",
  surface: "#F7F2EA",
  field: "#EDE6DA",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "hair", label: "Hair" },
  { id: "spa", label: "Spa & skin" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Hair color": { category: "hair", icon: "color" },
  Haircuts: { category: "hair", icon: "cut" },
  "Hair extensions": { category: "hair", icon: "extend" },
  "Hair smoothing": { category: "hair", icon: "smooth" },
  "Scalp treatments": { category: "spa", icon: "scalp" },
  "Skin care treatments": { category: "spa", icon: "skin" },
  Waxing: { category: "spa", icon: "wax" },
}

type IconName = "color" | "cut" | "extend" | "smooth" | "scalp" | "skin" | "wax"

export function AzzaSalonAndDaySpaPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 10)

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
        ...(SERVICE_META[name] ?? { category: "hair" as const, icon: "cut" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EDE6DA] text-[#2A2420] selection:bg-[#C9B79A]/40 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#3D4F45]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A2420" foreground="#EDE6DA" accent="#C9B79A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#2A2420]/10 bg-[#EDE6DA]/94 backdrop-blur-md" : "border-[#2A2420]/8 bg-[#EDE6DA]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.25rem] leading-none tracking-[-0.03em]`}>Azza</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.24em] text-[#3D4F45] uppercase">Salon and Day Spa · Oswego</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A2420]/72 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#3D4F45]">
              Services
            </a>
            <a href="#contact" className="hover:text-[#3D4F45]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#2A2420]/18 px-3 text-[11px] font-semibold tracking-[0.14em] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#2A2420] px-3.5 text-[13px] font-semibold text-[#EDE6DA] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="azza-stone pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-14 right-10 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <StemMark />
          </div>
          <div className="relative mx-auto max-w-4xl px-5 pt-16 pb-16 text-center sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.3em] text-[#3D4F45] uppercase">Downtown Oswego, Illinois</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 text-[clamp(3.2rem,12vw,6.2rem)] leading-[0.88] tracking-[-0.03em]`}>
              Azza
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-3 text-[15px] font-medium tracking-[0.22em] uppercase">Salon and Day Spa</p>
            <div className="mx-auto mt-6 h-px w-16 bg-[#3D4F45]" aria-hidden />
            <p className={`${display} pv-hero-in pv-hero-in-4 mx-auto mt-6 max-w-lg text-xl leading-snug text-[#4A433C] italic md:text-2xl`}>
              {lead.tagline}
            </p>
            <p className="pv-hero-in pv-hero-in-4 mx-auto mt-4 max-w-md text-sm text-[#4A433C]">Call to confirm hours.</p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a href={tel} className="inline-flex min-h-14 w-full items-center justify-center bg-[#2A2420] px-6 text-base font-semibold text-[#EDE6DA] sm:w-auto">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 w-full items-center justify-center border border-[#2A2420]/18 px-6 text-base font-semibold sm:w-auto"
              >
                Prepare an appointment note
              </button>
            </div>
          </div>
        </section>

        <section className="bg-[#3D4F45] text-[#EDE6DA]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9B79A] uppercase">The salon</p>
              <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug md:text-3xl`}>
                Full-service hair and skin salon. Bilingual stylist available.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="azza-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-center text-[11px] font-semibold tracking-[0.22em] text-[#3D4F45] uppercase">In the chair</p>
              <h2 id="azza-services" className={`${display} mt-3 text-center text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Hair, scalp, skin, and waxing.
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
                    id={`azza-tab-${tab.id}`}
                    aria-controls="azza-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#2A2420] text-[#EDE6DA]" : "border border-[#2A2420]/12 bg-[#F7F2EA]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="azza-panel" role="tabpanel" aria-labelledby={`azza-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#2A2420]/10 bg-[#F7F2EA] p-6 text-center"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center border border-[#3D4F45]/30 text-[#3D4F45]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal
                  key={point}
                  delay={reduced ? 0 : index * 70}
                  as="li"
                  className="border border-[#2A2420]/10 bg-[#EDE6DA] p-5 text-center text-sm leading-relaxed"
                >
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="azza-consult" className="bg-[#E4D9C8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D4F45] uppercase">Inquiry</p>
              <h2 id="azza-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the salon, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A433C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the salon
                number to speak with Azza Salon and Day Spa directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#2A2420]/10 bg-[#F7F2EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D4F45] uppercase">Oswego, IL</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#4A433C]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm text-[#4A433C]">Call to confirm hours.</p>
              <div className="mt-6 flex flex-col items-center">
                <a href={tel} className="inline-flex min-h-11 items-center text-xl font-semibold">
                  {lead.phone}
                </a>
                <a href={`mailto:${lead.email}`} className="inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                  {lead.email}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2420] text-[#EDE6DA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Azza Salon and Day Spa</p>
            <p className="mt-2 text-sm text-[#EDE6DA]/65">Oswego, IL</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EDE6DA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Appointment note" />
    </div>
  )
}

function StemMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#3D4F45]/25" fill="none" aria-hidden>
      <path d="M120 200V70" stroke="currentColor" strokeWidth="1.4" />
      <path d="M120 110c-28-8-40-28-36-48 24 4 40 22 36 48Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M120 128c28-8 40-28 36-48-24 4-40 22-36 48Z" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    color: <path d="M8 6h8v4H8zM7 10h10v8H7z" />,
    cut: <path d="M7 7l10 10M17 7 7 17M8 8a2 2 0 1 0 0 .1M16 16a2 2 0 1 0 0 .1" />,
    extend: <path d="M8 5c0 8 8 8 8 14M12 5c0 8 4 8 4 14" />,
    smooth: <path d="M6 12c4-6 8-6 12 0-4 6-8 6-12 0Z" />,
    scalp: <path d="M12 5c4 0 7 4 7 8 0 5-3 8-7 8s-7-3-7-8c0-4 3-8 7-8Z" />,
    skin: <path d="M8 8h8v10H8zM10 11h4" />,
    wax: <path d="M7 16h10M9 16V8h6v8" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.azza-page { color-scheme: light; }
.azza-stone {
  background:
    radial-gradient(circle at 50% 0%, rgba(201,183,154,0.35), transparent 42%),
    linear-gradient(180deg, #EDE6DA 0%, #E6DCCE 100%);
}
`
