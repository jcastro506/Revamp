"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "river-page"

const THEME: ConsultTheme = {
  ink: "#2A3338",
  paper: "#E6E1D6",
  accent: "#C4922A",
  muted: "#4A555A",
  surface: "#F3EFE6",
  field: "#E6E1D6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "septic", label: "Septic & Aerobic Systems" },
  { id: "civil", label: "Water, Sewer & Excavation" },
  { id: "site", label: "Commercial & Snow Removal" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { categories: CategoryId[]; icon: IconName; note: string }> = {
  "Septic pumping and maintenance": {
    categories: ["septic"],
    icon: "pump",
    note: "Septic pumping and maintenance for residential and commercial service.",
  },
  "Septic inspections": {
    categories: ["septic"],
    icon: "inspect",
    note: "Septic inspections from River City Septic & Excavating.",
  },
  "Septic installation and repairs": {
    categories: ["septic"],
    icon: "install",
    note: "Septic installation and repairs across Central Illinois.",
  },
  "Aerobic system service": {
    categories: ["septic"],
    icon: "aerobic",
    note: "Aerobic system service from the Chillicothe and Lacon locations.",
  },
  "Water and sewer lines": {
    categories: ["civil"],
    icon: "lines",
    note: "Water and sewer lines for Central Illinois properties.",
  },
  Excavation: {
    categories: ["civil"],
    icon: "excavate",
    note: "Excavation work from River City Septic & Excavating.",
  },
  "Snow removal": {
    categories: ["site"],
    icon: "snow",
    note: "Snow removal alongside the company’s septic and excavation work.",
  },
}

type IconName = "pump" | "inspect" | "install" | "aerobic" | "lines" | "excavate" | "snow" | "site"

export function RiverCitySepticAndExcavatingPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("septic")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const tel = toTelHref(lead.phone)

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
        ...(SERVICE_META[name] ?? { categories: ["septic"] as CategoryId[], icon: "pump" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.categories.includes(category))
  const locations = lead.locations ?? []

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E6E1D6] text-[#2A3338] selection:bg-[#C4922A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4922A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A3338" foreground="#E6E1D6" accent="#C4922A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4922A]/25 bg-[#2A3338]/94 shadow-[0_12px_40px_rgba(20,24,26,0.3)] backdrop-blur-md" : "border-white/10 bg-[#2A3338]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#E6E1D6] sm:text-[1.25rem]`}>
              River City
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4922A] uppercase">Septic & Excavating</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E6E1D6]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#C4922A]">
              Work
            </a>
            <a href="#yards" className="transition-colors hover:text-[#C4922A]">
              Locations
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4922A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4922A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E6E1D6] uppercase transition hover:border-[#C4922A] hover:bg-[#C4922A]/10"
            >
              Preview form
            </button>
            <a
              href={tel}
              className="hidden min-h-11 items-center bg-[#C4922A] px-3.5 text-[13px] font-semibold text-[#2A3338] transition hover:bg-[#D4A43A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A3338] text-[#E6E1D6]">
          <div className="river-topo pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-x-0 top-0 h-1.5 bg-[#C4922A]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <RiverMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4922A] uppercase">
              Septic services & excavation · Chillicothe & Lacon, IL
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.7rem,8vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
              River City Septic
              <span className="mt-2 block italic text-[#C9B48A]">& Excavating.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#E6E1D6]/78">{lead.tagline}</p>
            {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#E6E1D6]/68">{lead.established}</p> : null}
            {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-3 max-w-xl text-sm leading-relaxed text-[#E6E1D6]/68">{lead.hours}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={tel}
                className="inline-flex min-h-14 items-center justify-center bg-[#C4922A] px-6 text-base font-semibold text-[#2A3338] transition hover:-translate-y-0.5 hover:bg-[#D4A43A]"
              >
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#E6E1D6]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#C4922A] hover:text-[#C4922A]"
              >
                Preview demo form
              </button>
            </div>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2A3338]/85 px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E6E1D6]/88 sm:px-5">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="river-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A65A3A] uppercase">Field work</p>
              <h2 id="river-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Septic systems, excavation, and snow removal across Central Illinois.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Septic and excavation categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`river-tab-${tab.id}`}
                    aria-controls="river-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#2A3338] text-[#E6E1D6]" : "border border-[#2A3338]/15 bg-[#F3EFE6] hover:border-[#C4922A]/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            {category === "site" ? (
              <Reveal className="mt-6 border border-[#C4922A]/30 bg-[#F3EFE6] p-5 text-sm leading-relaxed text-[#4A555A]">
                Residential and commercial service from two Central Illinois locations. Snow removal is listed below.
              </Reveal>
            ) : null}
            <div
              id="river-panel"
              role="tabpanel"
              aria-labelledby={`river-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length <= 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#2A3338]/10 bg-[#F3EFE6] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4922A]/45"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#A65A3A]/40 text-[#A65A3A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A555A]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="yards" aria-labelledby="river-yards" className="scroll-mt-24 bg-[#2A3338] text-[#E6E1D6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4922A] uppercase">Two locations</p>
              <h2 id="river-yards" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Chillicothe and Lacon, both in Central Illinois.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E6E1D6]/72">
                Family owned and operated. Over 46 years of experience. Fully insured and bonded.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {locations.map((location, index) => (
                <Reveal key={location.label} delay={reduced ? 0 : index * 80} className="border border-white/10 bg-[#323C42] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4922A] uppercase">{location.label}</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{location.address}</p>
                  {location.phone ? (
                    <a href={toTelHref(location.phone)} className="mt-4 inline-flex min-h-11 items-center text-lg font-semibold hover:text-[#C4922A]">
                      {location.phone}
                    </a>
                  ) : (
                    <a href={tel} className="mt-4 inline-flex min-h-11 items-center text-lg font-semibold hover:text-[#C4922A]">
                      Call {lead.phone}
                    </a>
                  )}
                </Reveal>
              ))}
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {lead.serviceArea.map((place, index) => (
                <Reveal key={place} delay={reduced ? 0 : index * 40} as="li" className="border border-white/10 px-4 py-3 text-sm">
                  {place}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="river-consult" className="bg-[#D4CDBE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A65A3A] uppercase">Request</p>
              <h2 id="river-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call River City, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A555A]">
                This preview form does not send a request to a server. Call {lead.phone} to reach River City Septic &
                Excavating directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="river-contact" className="scroll-mt-24 border-t border-[#2A3338]/10 bg-[#F3EFE6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A65A3A] uppercase">Primary location</p>
              <h2 id="river-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Rome West Road, Chillicothe.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#4A555A]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#2A3338]/10 bg-[#E6E1D6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A65A3A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2A3338]/10 bg-[#2A3338] p-6 text-[#E6E1D6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4922A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4922A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A3338] text-[#E6E1D6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>River City Septic & Excavating</p>
            <p className="mt-2 text-sm text-[#E6E1D6]/65">Chillicothe & Lacon, IL · Family owned</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E6E1D6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Septic and excavation preview note" />
    </div>
  )
}

function RiverMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <path d="M20 150c40-30 70-10 100-28s60-8 100 10" stroke="#C4922A" strokeWidth="1.3" opacity="0.5" />
      <path d="M20 172c40-24 70-8 100-22s60-6 100 12" stroke="#E6E1D6" strokeWidth="1.1" opacity="0.28" />
      <path d="M70 90h40v50H70z" stroke="#A65A3A" strokeWidth="1.3" opacity="0.55" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    pump: <path d="M7 16h10v3H7zM9 16V9h6v7M12 9V6" />,
    inspect: <path d="M6 18h12M8 18V8h8v10M10 11h4" />,
    install: <path d="M5 17h14M8 17V9h8v8M12 9V6" />,
    aerobic: <path d="M6 12a6 6 0 1 0 12 0 6 6 0 0 0-12 0Zm6-3v6" />,
    lines: <path d="M4 8h16M4 12h16M4 16h10" />,
    excavate: <path d="M5 17h14M8 17l3-8h4l2 4" />,
    snow: <path d="M12 5v14M6 8l12 8M18 8 6 16" />,
    site: <path d="M5 18V8h14v10M8 18v-5h8v5" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.river-page { color-scheme: light; }
.river-topo {
  background:
    radial-gradient(circle at 80% 16%, rgba(196,146,42,0.18), transparent 30%),
    radial-gradient(circle at 14% 78%, rgba(166,90,58,0.16), transparent 32%),
    repeating-linear-gradient(115deg, rgba(230,225,214,0.05) 0 1px, transparent 1px 18px),
    linear-gradient(180deg, #2A3338 0%, #232B30 100%);
}
`
