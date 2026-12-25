"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "kirchner-page"

const THEME: ConsultTheme = {
  ink: "#1E2A26",
  paper: "#F4F1EA",
  accent: "#5F7468",
  muted: "#3E4A44",
  surface: "#FBFAF6",
  field: "#F4F1EA",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All care" },
  { id: "adjust", label: "Adjustments" },
  { id: "clinic", label: "Clinic" },
  { id: "visit", label: "Visit" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Chiropractic adjustments": { category: "adjust", icon: "spine" },
  "Headache, back pain, sciatica and whiplash care": { category: "adjust", icon: "care" },
  "Custom orthotics (Foot Levelers)": { category: "clinic", icon: "orthotic" },
  "X-rays": { category: "clinic", icon: "xray" },
  "Free consultation": { category: "visit", icon: "consult" },
}

type IconName = "spine" | "care" | "orthotic" | "xray" | "consult"

export function KirchnerChiropracticPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "clinic" as const, icon: "care" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F1EA] text-[#1E2A26] selection:bg-[#8A9A86]/28 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#5F7468]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2C3D38" foreground="#F4F1EA" accent="#8A9A86" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#1E2A26]/10 bg-[#F4F1EA]/94 backdrop-blur-md" : "border-[#1E2A26]/8 bg-[#F4F1EA]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em]`}>Kirchner Chiropractic</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#5F7468] uppercase">Burlington, Kansas</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1E2A26]/72 lg:flex" aria-label="Preview sections">
            <a href="#care" className="hover:text-[#5F7468]">
              Care
            </a>
            <a href="#hours" className="hover:text-[#5F7468]">
              Hours
            </a>
            <a href="#contact" className="hover:text-[#5F7468]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1E2A26]/18 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Visit note
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#2C3D38] px-3.5 text-[13px] font-semibold text-[#F4F1EA] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="kirchner-alabaster pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-12 right-8 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <LeafMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#5F7468] uppercase">
              Burlington, KS · Family practice since {lead.foundedYear}
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(2.8rem,8vw,5.4rem)] leading-[0.94] tracking-[-0.04em]`}>
              Calm, careful
              <span className="mt-2 block italic text-[#5F7468]">chiropractic care.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#3E4A44]">{lead.tagline}</p>
            <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-2xl text-base leading-relaxed text-[#3E4A44]">
              Opened in 1967 by Dr. Opal Kirchner McMillen. Today Dr. R. Wayne Kirchner, practicing in Burlington since 1979, and
              Dr. Hollee Kirchner Bea, a fourth-generation chiropractor, see patients.
            </p>
            {lead.hours ? (
              <p className="pv-hero-in pv-hero-in-5 mt-5 max-w-2xl border border-[#8A9A86]/35 bg-white/70 px-4 py-3 text-sm leading-relaxed">
                {lead.hours}
              </p>
            ) : null}
            <div className="pv-hero-in pv-hero-in-6 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#2C3D38] px-6 text-base font-semibold text-[#F4F1EA]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#1E2A26]/18 px-6 text-base font-semibold"
              >
                Prepare an appointment note
              </button>
            </div>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#2C3D38] text-[#F4F1EA]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C5D0C4] uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section className="bg-[#D9E0D6]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#2C3D38] uppercase">Appointments</p>
              <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug md:text-3xl`}>
                Free consultation. Medicare, insurance, and cash accepted.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="care" aria-labelledby="kirchner-care" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#5F7468] uppercase">Clinic care</p>
              <h2 id="kirchner-care" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.96] tracking-[-0.04em]`}>
                Adjustments, imaging, orthotics, and a first conversation.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Care categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`kirchner-tab-${tab.id}`}
                    aria-controls="kirchner-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#2C3D38] text-[#F4F1EA]" : "border border-[#1E2A26]/12 bg-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="kirchner-panel" role="tabpanel" aria-labelledby={`kirchner-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#1E2A26]/10 bg-white p-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#8A9A86]/40 bg-[#F4F1EA] text-[#5F7468]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.35rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#1E2A26]/10 bg-[#F4F1EA] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="kirchner-consult" className="bg-[#E7EBE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#5F7468] uppercase">Visit</p>
              <h2 id="kirchner-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the clinic, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A44]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the clinic
                number to speak with Kirchner Chiropractic directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#5F7468] uppercase">Burlington, KS</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-4 text-base text-[#3E4A44]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#1E2A26]/10 bg-[#F4F1EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#5F7468] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#1E2A26]/10 bg-[#2C3D38] p-6 text-[#F4F1EA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C5D0C4] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2C3D38] text-[#F4F1EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Kirchner Chiropractic</p>
            <p className="mt-2 text-sm text-[#F4F1EA]/65">Burlington, KS · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F1EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Appointment note" />
    </div>
  )
}

function LeafMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#5F7468]/28" fill="none" aria-hidden>
      <path d="M120 36c48 28 64 72 48 112-28 8-64-8-80-40 8-32 20-56 32-72Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M120 52v132" stroke="currentColor" strokeWidth="1.2" />
      <path d="M120 92c-16 8-28 20-34 36M120 118c16 8 28 20 34 36" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    spine: <path d="M12 4v16M9 7h6M9 12h6M9 17h6" />,
    care: <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9Z" />,
    orthotic: <path d="M8 18c0-6 2-10 4-12 2 2 4 6 4 12H8Z" />,
    xray: <path d="M6 6h12v12H6zM9 9h6v6H9z" />,
    consult: <path d="M6 7h12v8H9l-3 3V7Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.kirchner-page { color-scheme: light; }
.kirchner-alabaster {
  background:
    radial-gradient(circle at 80% 12%, rgba(138,154,134,0.18), transparent 32%),
    linear-gradient(180deg, #F4F1EA 0%, #EEF1EA 100%);
}
`
