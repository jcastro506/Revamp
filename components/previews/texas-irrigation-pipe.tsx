"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "tip-page"
const TEL = "tel:+19797323970"

const THEME: ConsultTheme = {
  ink: "#10241F",
  paper: "#EFE6D4",
  accent: "#C4783A",
  muted: "#3D4F48",
  surface: "#F7F1E6",
  field: "#EFE6D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "install", label: "Irrigation" },
  { id: "care", label: "Care & backflow" },
  { id: "water", label: "Water & lighting" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Custom residential and light commercial irrigation": {
    category: "install",
    icon: "home",
    note: "Custom residential and light commercial irrigation from Cat Spring.",
  },
  "Irrigation for schools, parks and sports fields": {
    category: "install",
    icon: "field",
    note: "Irrigation for schools, parks and sports fields.",
  },
  "Irrigation maintenance and repairs": {
    category: "care",
    icon: "repair",
    note: "Irrigation maintenance and repairs from Texas Irrigation & Pipe LLC.",
  },
  "Landscape lighting": {
    category: "water",
    icon: "light",
    note: "Landscape lighting from the Cat Spring shop.",
  },
  "Backflow installation and certification": {
    category: "care",
    icon: "backflow",
    note: "Backflow installation and certification. The company has two licensed backflow testers.",
  },
  "Drip systems": {
    category: "install",
    icon: "drip",
    note: "Drip systems from Texas Irrigation & Pipe LLC.",
  },
  "Water lines": {
    category: "water",
    icon: "line",
    note: "Water lines from the Cat Spring irrigation shop.",
  },
  "Fountain installation": {
    category: "water",
    icon: "fountain",
    note: "Fountain installation from Texas Irrigation & Pipe LLC.",
  },
  "Pond aeration": {
    category: "water",
    icon: "pond",
    note: "Pond aeration from the Cat Spring shop.",
  },
  "Agricultural hose reels": {
    category: "install",
    icon: "reel",
    note: "Agricultural hose reels. The company serves agricultural properties.",
  },
}

type IconName = "home" | "field" | "repair" | "light" | "backflow" | "drip" | "line" | "fountain" | "pond" | "reel"

const HOURS_ROWS = [
  { day: "Monday–Thursday", time: "8am–5pm" },
  { day: "Friday", time: "8am–4pm" },
  { day: "Saturday–Sunday", time: "Closed" },
] as const

const CREW = [
  { count: "Five", label: "licensed irrigators" },
  { count: "One", label: "licensed irrigation technician" },
  { count: "Two", label: "licensed backflow testers" },
] as const

export function TexasIrrigationPipePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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
        ...(SERVICE_META[name] ?? { category: "install" as const, icon: "home" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EFE6D4] text-[#10241F] selection:bg-[#C4783A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4783A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#10241F" foreground="#EFE6D4" accent="#C4783A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4783A]/25 bg-[#10241F]/94 shadow-[0_12px_40px_rgba(8,20,16,0.3)] backdrop-blur-md" : "border-white/10 bg-[#10241F]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#EFE6D4] sm:text-[1.3rem]`}>
              Texas Irrigation & Pipe
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4783A] uppercase">Cat Spring, TX · Since 1983</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EFE6D4]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#C4783A]">
              Work
            </a>
            <a href="#crew" className="transition-colors hover:text-[#C4783A]">
              Crew
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C4783A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4783A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4783A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EFE6D4] uppercase transition hover:border-[#C4783A] hover:bg-[#C4783A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4783A] px-3.5 text-[13px] font-semibold tracking-tight text-[#10241F] transition hover:bg-[#D4894A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#10241F] text-[#EFE6D4]">
          <div className="tip-water pointer-events-none absolute inset-0" aria-hidden />
          <div className="tip-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-6 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <SprayMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4783A] uppercase">
                Irrigation & landscape lighting · Cat Spring, TX
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Water, light,
                <span className="mt-2 block italic text-[#E8C9A0]">and pipe since 1983.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EFE6D4]/78">
                Texas Irrigation & Pipe LLC is family-owned since 1983. Whyman and Carolyn Psencik started the company in
                January 1983. Brian J. Psencik has been CEO since July 2016.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4783A] px-6 text-base font-semibold tracking-tight text-[#10241F] transition hover:-translate-y-0.5 hover:bg-[#D4894A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EFE6D4]/30 px-6 text-base font-semibold tracking-tight text-[#EFE6D4] transition hover:-translate-y-0.5 hover:border-[#C4783A] hover:text-[#C4783A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4783A]/35 bg-[#17332C]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4783A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4783A] uppercase">Frelsburg Road</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>1870 Frelsburg Road</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE6D4]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE6D4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4783A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#EFE6D4]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#10241F] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EFE6D4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="tip-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4E22] uppercase">The work</p>
              <h2 id="tip-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Irrigation, lighting, backflow, and water work.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3D4F48]">
                Filter the published list. Texas Irrigation & Pipe LLC serves homes, schools, parks and agricultural
                properties.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Irrigation categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`tip-tab-${tab.id}`}
                    aria-controls="tip-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#10241F] text-[#EFE6D4]" : "border border-[#10241F]/15 bg-[#F7F1E6] hover:border-[#C4783A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="tip-panel" role="tabpanel" aria-labelledby={`tip-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#10241F]/10 bg-[#F7F1E6] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4783A]/55"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4783A]/35 bg-[#EFE6D4] text-[#8A4E22] transition group-hover:bg-[#10241F] group-hover:text-[#C4783A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3D4F48]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="crew" aria-labelledby="tip-crew" className="scroll-mt-24 bg-[#17332C] text-[#EFE6D4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4783A] uppercase">Licensed crew</p>
              <h2 id="tip-crew" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Over 75 years of combined industry experience.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#EFE6D4]/78">
                Licensed irrigation professionals. Hunter Preferred Platinum contractor — named here in text only.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {CREW.map((row, index) => (
                <Reveal key={row.label} delay={reduced ? 0 : index * 80} className="border border-white/12 bg-[#10241F] p-6">
                  <p className={`${display} text-4xl tracking-[-0.04em] text-[#C4783A]`}>{row.count}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#EFE6D4]/82">{row.label}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4783A] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section id="hours" aria-labelledby="tip-hours" className="scroll-mt-24 bg-[#E4D3B8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4E22] uppercase">Shop hours</p>
              <h2 id="tip-hours" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Weekday hours in Cat Spring.
              </h2>
              {lead.hours ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3D4F48]">{lead.hours}</p> : null}
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {HOURS_ROWS.map((row, index) => (
                <Reveal key={row.day} delay={reduced ? 0 : index * 70} as="li" className="border border-[#10241F]/10 bg-[#F7F1E6] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A4E22] uppercase">{row.day}</p>
                  <p className={`${display} mt-2 text-2xl tracking-[-0.03em]`}>{row.time}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="tip-consult" className="bg-[#EFE6D4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4E22] uppercase">Call the shop</p>
              <h2 id="tip-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Texas Irrigation & Pipe, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3D4F48]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Texas Irrigation & Pipe
                LLC directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#10241F] px-5 text-sm font-semibold text-[#EFE6D4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="tip-contact" className="scroll-mt-24 border-t border-[#10241F]/10 bg-[#F7F1E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4E22] uppercase">Cat Spring, TX</p>
              <h2 id="tip-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                1870 Frelsburg Road.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#10241F]/10 bg-[#EFE6D4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A4E22] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3D4F48]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#10241F]/10 bg-[#10241F] p-6 text-[#EFE6D4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4783A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4783A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#EFE6D4]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#10241F] text-[#EFE6D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Texas Irrigation & Pipe LLC</p>
            <p className="mt-2 text-sm text-[#EFE6D4]/65">Cat Spring, TX · Family-owned since 1983</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EFE6D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Irrigation preview note" />
    </div>
  )
}

function SprayMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4783A]/30" fill="none" aria-hidden>
      <circle cx="210" cy="250" r="18" stroke="currentColor" strokeWidth="1.6" />
      <path d="M210 232V120" stroke="currentColor" strokeWidth="1.6" />
      <path d="M210 140c-40-40-90-20-110 10" stroke="currentColor" strokeWidth="1.2" />
      <path d="M210 140c40-40 90-20 110 10" stroke="currentColor" strokeWidth="1.2" />
      <path d="M210 168c-28-24-70-8-86 16" stroke="currentColor" strokeWidth="1.1" />
      <path d="M210 168c28-24 70-8 86 16" stroke="currentColor" strokeWidth="1.1" />
      <path d="M80 300h260" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    field: (
      <>
        <path d="M4 18h16" />
        <path d="M7 18V9M12 18V6M17 18V10" />
      </>
    ),
    repair: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
    light: (
      <>
        <path d="M9 18h6" />
        <path d="M10 21h4" />
        <path d="M12 3a6 6 0 0 1 4 10c-.6.6-1 1.4-1 2H9c0-.6-.4-1.4-1-2a6 6 0 0 1 4-10Z" />
      </>
    ),
    backflow: (
      <>
        <path d="M4 12h10" />
        <path d="M14 8v8l6-4-6-4Z" />
      </>
    ),
    drip: (
      <>
        <path d="M12 4c4 6 6 8 6 11a6 6 0 1 1-12 0c0-3 2-5 6-11Z" />
      </>
    ),
    line: <path d="M4 12h6l2-4 2 8 2-4h4" />,
    fountain: (
      <>
        <path d="M12 4v6" />
        <path d="M8 10c0 4 8 4 8 0" />
        <path d="M6 20h12l-2-6H8l-2 6Z" />
      </>
    ),
    pond: (
      <>
        <ellipse cx="12" cy="14" rx="8" ry="4" />
        <path d="M8 10c1-3 3-4 4-6 1 2 3 3 4 6" />
      </>
    ),
    reel: (
      <>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M12 5v2M12 17v2" />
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
.tip-page { color-scheme: light; }
.tip-water {
  background:
    radial-gradient(circle at 78% 12%, rgba(196,120,58,0.22), transparent 28%),
    radial-gradient(circle at 18% 80%, rgba(72,140,120,0.18), transparent 32%),
    linear-gradient(180deg, #10241F 0%, #0C1C18 100%);
}
.tip-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
