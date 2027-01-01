"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "hicks-page"
const TEL = "tel:+18063645090"
const HOURS_LINE = "Call for service"

const THEME: ConsultTheme = {
  ink: "#12262C",
  paper: "#E7E1D4",
  accent: "#C4783A",
  muted: "#3E5258",
  surface: "#F4EFE4",
  field: "#E7E1D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "drill", label: "Drilling & excavation" },
  { id: "pump", label: "Pumps, tanks & lines" },
  { id: "care", label: "Care, testing & close" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Well drilling": {
    category: "drill",
    icon: "drill",
    note: "Well drilling from Hicks Well Service in Hereford.",
  },
  Excavation: {
    category: "drill",
    icon: "excavate",
    note: "Excavation as part of the well and water-line work.",
  },
  "Pump installation": {
    category: "pump",
    icon: "pump",
    note: "Pump installation for wells served from Hereford.",
  },
  "Pressure tank installation": {
    category: "pump",
    icon: "tank",
    note: "Pressure tank installation.",
  },
  "Water line installation and repair": {
    category: "pump",
    icon: "line",
    note: "Water line installation and repair.",
  },
  "Well maintenance and inspection": {
    category: "care",
    icon: "inspect",
    note: "Well maintenance and inspection.",
  },
  "Water testing and filtration": {
    category: "care",
    icon: "test",
    note: "Water testing and filtration.",
  },
  "Well abandonment": {
    category: "care",
    icon: "abandon",
    note: "Well abandonment.",
  },
}

type IconName = "drill" | "excavate" | "pump" | "tank" | "line" | "inspect" | "test" | "abandon"

export function HicksWellServiceHerefordPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const hours = lead.hours ?? HOURS_LINE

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
        ...(SERVICE_META[name] ?? { category: "drill" as const, icon: "drill" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div
      className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E7E1D4] text-[#12262C] selection:bg-[#C4783A]/30 ${reduced ? "" : "pv-on"}`}
    >
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4783A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#12262C" foreground="#E7E1D4" accent="#C4783A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4783A]/25 bg-[#12262C]/94 shadow-[0_12px_40px_rgba(8,16,20,0.32)] backdrop-blur-md"
            : "border-white/10 bg-[#12262C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E7E1D4] sm:text-[1.35rem]`}>
              Hicks Well Service
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.2em] text-[#C4783A] uppercase">Hereford · Since 1982</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E7E1D4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4783A]">
              Services
            </a>
            <a href="#reach" className="transition-colors hover:text-[#C4783A]">
              Reach
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4783A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4783A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E7E1D4] uppercase"
            >
              Note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4783A] px-3.5 text-[13px] font-semibold text-[#12262C] transition hover:bg-[#D4894C] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#12262C] text-[#E7E1D4]">
          <div className="hicks-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div className="hicks-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-10 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block"
            aria-hidden
          >
            <WellSectionMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4783A] uppercase">
                Water well drilling & pump service · Hereford, TX
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,9vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                From drilling
                <span className="mt-1 block italic text-[#D4A06A]">to water lines.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#E7E1D4]/78">{lead.tagline}</p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm font-semibold tracking-[0.04em] text-[#D4A06A]">{hours}</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4783A] px-6 text-base font-semibold tracking-tight text-[#12262C] transition hover:-translate-y-0.5 hover:bg-[#D4894C]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E7E1D4]/30 px-6 text-base font-semibold tracking-tight text-[#E7E1D4] transition hover:-translate-y-0.5 hover:border-[#C4783A] hover:text-[#D4A06A]"
                >
                  Prepare a service note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4783A]/35 bg-[#1A333A]/82 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4783A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4783A] uppercase">In business since</p>
              <p className={`${display} mt-3 text-5xl tracking-[-0.05em]`}>1982</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E7E1D4]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E7E1D4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#D4A06A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#E7E1D4]/55 uppercase">Owner</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#12262C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.03em] text-[#E7E1D4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="hicks-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5428] uppercase">The work</p>
              <h2 id="hicks-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Eight verified well and water services.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E5258]">
                Filter by the kind of job. Every service listed here is taken from Hicks Well Service.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Well service groups">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`hicks-tab-${tab.id}`}
                    aria-controls="hicks-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#12262C] text-[#E7E1D4]"
                        : "border border-[#12262C]/15 bg-[#F4EFE4] hover:border-[#C4783A]/60"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="hicks-panel"
              role="tabpanel"
              aria-labelledby={`hicks-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#12262C]/10 bg-[#F4EFE4] p-5 shadow-[0_10px_30px_rgba(18,38,44,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C4783A]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4783A]/40 bg-[#E7E1D4] text-[#8A5428] transition group-hover:bg-[#12262C] group-hover:text-[#D4A06A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5428] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E5258]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="reach" aria-labelledby="hicks-reach" className="scroll-mt-24 bg-[#1A333A] text-[#E7E1D4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4783A] uppercase">Service area</p>
              <h2 id="hicks-reach" className={`${display} mt-3 max-w-xl text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Hereford and communities within about 80 miles.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#E7E1D4]/75">
                Full-service well work from drilling to water lines across a roughly 80-mile radius of Hereford. {hours}.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="border border-white/10 bg-[#12262C] p-7">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4783A] uppercase">On staff</p>
              <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Owner, plus shop roles</p>
              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#E7E1D4]/80">
                <li>Owned by Harold McNutt. The chamber lists Harold and Karen McNutt as owners.</li>
                <li>A general manager, administrator and superintendent are on staff.</li>
              </ul>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="hicks-consult" className="bg-[#E7E1D4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5428] uppercase">Service</p>
              <h2 id="hicks-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call for service, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E5258]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Hicks Well Service.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#12262C] px-5 text-sm font-semibold text-[#E7E1D4]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#12262C]/20 px-5 text-sm font-semibold"
                >
                  Open service drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="hicks-contact" className="scroll-mt-24 border-t border-[#12262C]/10 bg-[#F4EFE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5428] uppercase">Hereford, TX</p>
              <h2 id="hicks-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                Call the shop on 25 Mile Ave.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#12262C]/10 bg-[#E7E1D4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5428] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E5258]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#12262C]/10 bg-[#12262C] p-6 text-[#E7E1D4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4783A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#D4A06A]">
                    {lead.phone}
                  </a>
                  <p className="mt-3 text-sm text-[#E7E1D4]/70">{hours}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#12262C]/10 bg-[#E7E1D4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5428] uppercase">Established</p>
                  <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{lead.established ?? "In business since 1982."}</p>
                  {lead.principal ? <p className="mt-3 text-sm text-[#3E5258]">Owner {lead.principal}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#12262C] text-[#E7E1D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Hicks Well Service</p>
            <p className="mt-2 text-sm text-[#E7E1D4]/65">Hereford, TX · In business since 1982</p>
          </div>
          <PreviewCredit
            slug={lead.slug}
            className="max-w-md text-xs leading-7 text-[#E7E1D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Service preview note"
      />
    </div>
  )
}

function WellSectionMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4783A]/32" fill="none" aria-hidden>
      <path d="M70 118h280" stroke="currentColor" strokeWidth="1.3" />
      <path d="M188 118v210h44V118" stroke="currentColor" strokeWidth="1.6" />
      <path d="M176 328h68" stroke="currentColor" strokeWidth="1.4" />
      <path d="M210 70v48" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="210" cy="62" r="10" stroke="currentColor" strokeWidth="1.3" />
      <path d="M120 168h56M244 198h70M120 248h56M244 278h70" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    drill: (
      <>
        <path d="M12 4v12" />
        <path d="M8 16h8l-1 4H9l-1-4Z" />
        <path d="M9 8h6" />
      </>
    ),
    excavate: <path d="M4 17h10l6-8h-5l-2 3H8" />,
    pump: (
      <>
        <rect x="8" y="5" width="8" height="14" rx="1.5" />
        <path d="M10 9h4M10 13h4" />
      </>
    ),
    tank: (
      <>
        <ellipse cx="12" cy="7" rx="6" ry="2.4" />
        <path d="M6 7v10c0 1.4 2.7 2.4 6 2.4s6-1 6-2.4V7" />
      </>
    ),
    line: <path d="M4 12h6l2-4 2 8 2-4h4" />,
    inspect: (
      <>
        <circle cx="11" cy="11" r="5" />
        <path d="M15 15l4 4" />
      </>
    ),
    test: (
      <>
        <path d="M9 4h6v5l3 9H6l3-9V4Z" />
        <path d="M9 14h6" />
      </>
    ),
    abandon: (
      <>
        <path d="M7 7h10v10H7z" />
        <path d="M8 16 16 8" />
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
.hicks-page { color-scheme: light; }
.hicks-grid {
  background-image:
    linear-gradient(rgba(196,120,58,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,120,58,0.08) 1px, transparent 1px);
  background-size: 42px 42px;
}
.hicks-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
