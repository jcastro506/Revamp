"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "coffey-page"

const THEME: ConsultTheme = {
  ink: "#0E1A2B",
  paper: "#F3EEE4",
  accent: "#C4923A",
  muted: "#3C4A5C",
  surface: "#FFFcf7",
  field: "#F3EEE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "plumbing", label: "Plumbing" },
  { id: "heating", label: "Heating" },
  { id: "lines", label: "Lines & systems" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Repair leaks": { category: "plumbing", icon: "leak" },
  "Water heater change out": { category: "plumbing", icon: "heater" },
  "Tankless water heaters": { category: "plumbing", icon: "tankless" },
  "Sump pumps and pressure tanks": { category: "plumbing", icon: "sump" },
  "New construction plumbing": { category: "plumbing", icon: "build" },
  "Remodels and replumbing homes": { category: "plumbing", icon: "remodel" },
  "Replace toilets, tubs/showers and sinks": { category: "plumbing", icon: "fixture" },
  "Hydronic heating": { category: "heating", icon: "hydro" },
  "Boiler installation and change out": { category: "heating", icon: "boiler" },
  "Medical gas lines": { category: "lines", icon: "gas" },
  "Back-flow prevention": { category: "lines", icon: "backflow" },
  "Air line systems": { category: "lines", icon: "air" },
  "Sewer/water line excavation": { category: "lines", icon: "sewer" },
}

type IconName =
  | "leak"
  | "heater"
  | "tankless"
  | "sump"
  | "build"
  | "remodel"
  | "fixture"
  | "hydro"
  | "boiler"
  | "gas"
  | "backflow"
  | "air"
  | "sewer"

export function CoffeyPlumbingPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 22)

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
        ...(SERVICE_META[name] ?? { category: "plumbing" as const, icon: "leak" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EEE4] text-[#0E1A2B] selection:bg-[#C4923A]/35 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4923A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#0E1A2B" foreground="#F3EEE4" accent="#C4923A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4923A]/25 bg-[#0E1A2B]/94 shadow-[0_12px_40px_rgba(8,16,28,0.28)] backdrop-blur-md" : "border-white/10 bg-[#0E1A2B]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3EEE4] sm:text-[1.35rem]`}>
              Jim Coffey & Son
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4923A] uppercase">Plumbing and Heating · Jackson</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EEE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C4923A]">
              Services
            </a>
            <a href="#shop" className="hover:text-[#C4923A]">
              The shop
            </a>
            <a href="#contact" className="hover:text-[#C4923A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4923A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EEE4] uppercase"
            >
              Estimate
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C4923A] px-3.5 text-[13px] font-semibold text-[#0E1A2B] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#0E1A2B] text-[#F3EEE4]">
          <div className="coffey-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div className="coffey-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-12 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <PipeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] md:items-end md:pt-16">
            <p className={`${display} pv-hero-in text-[clamp(5.4rem,18vw,9.2rem)] leading-[0.8] tracking-[-0.06em] text-[#C4923A] tabular-nums`}>
              {lead.foundedYear}
            </p>
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4923A] uppercase">
                Plumbing and heating · Jackson, MI
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.94] tracking-[-0.04em]`}>
                {lead.legalName ?? lead.businessName}
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-5 max-w-lg text-lg leading-relaxed text-[#F3EEE4]/78">
                Full-service industrial, commercial, and residential plumbing and heating. Free estimates. Master Plumbers
                or Journeymen on the work.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C4923A] px-6 text-base font-semibold text-[#0E1A2B]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EEE4]/30 px-6 text-base font-semibold"
                >
                  Request a free estimate
                </button>
              </div>
            </div>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {lead.serviceArea.map((place) => (
              <li key={place} className="bg-[#0E1A2B] px-5 py-4 text-[12px] font-semibold tracking-[0.12em] text-[#F3EEE4]/88 uppercase">
                {place}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="coffey-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Shop work</p>
              <h2 id="coffey-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Thirteen published plumbing and heating services.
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
                    id={`coffey-tab-${tab.id}`}
                    aria-controls="coffey-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#0E1A2B] text-[#F3EEE4]" : "border border-[#0E1A2B]/15 bg-white text-[#0E1A2B] hover:border-[#C4923A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="coffey-panel" role="tabpanel" aria-labelledby={`coffey-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="group h-full border border-[#0E1A2B]/10 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C4923A]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4923A]/40 bg-[#F3EEE4] text-[#8A6230] transition group-hover:bg-[#0E1A2B] group-hover:text-[#C4923A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="coffey-shop" className="bg-[#0E1A2B] text-[#F3EEE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4923A] uppercase">The shop</p>
              <h2 id="coffey-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Since 1955 in Jackson.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 50} as="li" className="border border-white/10 px-4 py-4 text-sm leading-relaxed text-[#F3EEE4]/84">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="coffey-consult" className="bg-[#F3EEE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Free estimates</p>
              <h2 id="coffey-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call for a free estimate.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3C4A5C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with Jim Coffey & Son directly.
              </p>
              <a href={tel} className="mt-6 inline-flex min-h-12 items-center bg-[#0E1A2B] px-5 text-sm font-semibold text-[#F3EEE4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="coffey-contact" className="border-t border-[#0E1A2B]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Jackson, MI</p>
              <h2 id="coffey-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Shop, phone, fax, and email.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#0E1A2B]/10 bg-[#F3EEE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#0E1A2B]/10 bg-[#0E1A2B] p-6 text-[#F3EEE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4923A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4923A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#0E1A2B]/10 bg-[#F3EEE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">Fax and email</p>
                  {lead.fax ? (
                    <>
                      <p className="mt-3 text-2xl font-semibold tracking-tight">{lead.fax}</p>
                      <p className="mt-1 text-sm text-[#3C4A5C]">Fax</p>
                    </>
                  ) : null}
                  <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all text-base underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0E1A2B] text-[#F3EEE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Jim Coffey & Son Plumbing and Heating, LLC</p>
            <p className="mt-2 text-sm text-[#F3EEE4]/65">Jackson, MI · Since 1955</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EEE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Free estimate" />
    </div>
  )
}

function PipeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4923A]/30" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="168" stroke="currentColor" strokeWidth="1" />
      <path d="M90 210h90v-70h80v140h70" stroke="currentColor" strokeWidth="2.2" />
      <rect x="188" y="188" width="44" height="44" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    leak: <path d="M12 4c4 6 6 8 6 11a6 6 0 1 1-12 0c0-3 2-5 6-11Z" />,
    heater: (
      <>
        <rect x="7" y="4" width="10" height="16" rx="2" />
        <path d="M10 9h4M10 13h4" />
      </>
    ),
    tankless: <path d="M6 7h12v10H6zM9 17v3M15 17v3" />,
    sump: (
      <>
        <path d="M6 18h12l-2-8H8L6 18Z" />
        <path d="M12 6v4" />
      </>
    ),
    build: <path d="M4 19V9l8-5 8 5v10H4Z" />,
    remodel: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    fixture: <path d="M5 10h8a4 4 0 0 1 4 4v1M9 10V6h4" />,
    hydro: <path d="M5 16c3-6 11-6 14 0M8 8h8v5H8z" />,
    boiler: (
      <>
        <rect x="6" y="5" width="12" height="14" rx="1" />
        <path d="M9 9h6M9 13h6" />
      </>
    ),
    gas: <path d="M12 4v6M8 20h8M9 10h6l2 10H7l2-10Z" />,
    backflow: <path d="M5 12h10l-3-3M19 12H9l3 3" />,
    air: <path d="M4 12h6l2-4 2 8 2-4h4" />,
    sewer: (
      <>
        <path d="M4 16c3-6 13-6 16 0" />
        <path d="M7 16v3h10v-3" />
      </>
    ),
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.coffey-page { color-scheme: light; }
.coffey-grid {
  background-image:
    linear-gradient(rgba(196,146,58,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,146,58,0.08) 1px, transparent 1px);
  background-size: 42px 42px;
}
.coffey-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
