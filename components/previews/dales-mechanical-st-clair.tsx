"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "dales-page"
const TEL = "tel:+18103264328"

const THEME: ConsultTheme = {
  ink: "#12202C",
  paper: "#F3EEE4",
  accent: "#C56A32",
  muted: "#3E5160",
  surface: "#FBF7F0",
  field: "#F3EEE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All HVAC" },
  { id: "place", label: "Home & commercial" },
  { id: "climate", label: "Heating & cooling" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Residential HVAC": {
    category: "place",
    icon: "home",
    note: "Residential HVAC from Dale's Mechanical Heating & Cooling in St. Clair.",
  },
  "Commercial HVAC": {
    category: "place",
    icon: "building",
    note: "Commercial HVAC for St. Clair and St. Clair County.",
  },
  Heating: {
    category: "climate",
    icon: "heat",
    note: "Heating service from the St. Clair shop.",
  },
  "Air conditioning": {
    category: "climate",
    icon: "cool",
    note: "Air conditioning from Dale's Mechanical Heating & Cooling.",
  },
}

type IconName = "home" | "building" | "heat" | "cool"

const HOURS_ROWS = [
  { day: "Monday–Friday", time: "9 AM–6 PM" },
  { day: "Saturday–Sunday", time: "Closed" },
] as const

export function DalesMechanicalStClairPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "place" as const, icon: "home" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EEE4] text-[#12202C] selection:bg-[#C56A32]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C56A32]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#12202C" foreground="#F3EEE4" accent="#C56A32" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C56A32]/25 bg-[#12202C]/94 shadow-[0_12px_40px_rgba(10,18,28,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#12202C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3EEE4] sm:text-[1.35rem]`}>
              Dale&apos;s Mechanical
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C56A32] uppercase">Heating & Cooling · St. Clair</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EEE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C56A32]">
              Services
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C56A32]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C56A32]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C56A32]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EEE4] uppercase transition hover:border-[#C56A32] hover:bg-[#C56A32]/10 sm:px-3.5 sm:text-[12px]"
            >
              Consult
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C56A32] px-3.5 text-[13px] font-semibold tracking-tight text-[#12202C] transition hover:bg-[#D47A42] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#12202C] text-[#F3EEE4]">
          <div className="dales-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
          <div className="dales-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-10 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <ClimateDial />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-28 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C56A32] uppercase">
                Heating & cooling · St. Clair, MI
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.5vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Heat and cool,
                <span className="mt-1 block italic text-[#E8C4A4]">kept local since 2002.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EEE4]/78">
                {lead.tagline}
                {lead.principal ? ` Owner: ${lead.principal}.` : ""}
              </p>
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#F3EEE4]/68">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C56A32] px-6 text-base font-semibold tracking-tight text-[#12202C] transition hover:-translate-y-0.5 hover:bg-[#D47A42]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EEE4]/30 px-6 text-base font-semibold tracking-tight text-[#F3EEE4] transition hover:-translate-y-0.5 hover:border-[#C56A32] hover:text-[#C56A32]"
                >
                  Prepare a service note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C56A32]/35 bg-[#1B2C3A]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C56A32]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C56A32] uppercase">St. Clair County</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Since {lead.foundedYear}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C56A32]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#12202C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EEE4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#C56A32] text-[#12202C]">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#12202C] uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {HOURS_ROWS.map((row, index) => (
                  <Reveal key={row.day} delay={reduced ? 0 : index * 60} as="li" className="border border-[#12202C]/15 bg-[#F3EEE4]/35 px-5 py-4">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase">{row.day}</p>
                    <p className={`${display} mt-2 text-2xl leading-snug`}>{row.time}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="bg-[#1B2C3A] text-[#F3EEE4]">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 py-12 sm:px-8 md:grid-cols-2">
            <Reveal className="border border-white/10 bg-[#12202C] p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C56A32] uppercase">Heating</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Heating for St. Clair homes and businesses.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="border border-white/10 bg-[#12202C] p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#7EB4C8] uppercase">Air conditioning</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Air conditioning across St. Clair County.</p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="dales-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C56A32] uppercase">The work</p>
              <h2 id="dales-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Residential HVAC, commercial HVAC, heating, and air conditioning.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E5160]">
                Filter the published work. Every service listed here is taken from Dale&apos;s Mechanical Heating & Cooling.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="HVAC service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`dales-tab-${tab.id}`}
                    aria-controls="dales-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#12202C] text-[#F3EEE4]"
                        : "border border-[#12202C]/15 bg-white text-[#12202C] hover:border-[#C56A32] hover:text-[#C56A32]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="dales-panel" role="tabpanel" aria-labelledby={`dales-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#12202C]/10 bg-white p-5 shadow-[0_10px_30px_rgba(18,32,44,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C56A32]/70 hover:shadow-[0_18px_40px_rgba(18,32,44,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C56A32]/40 bg-[#F3EEE4] text-[#C56A32] transition group-hover:bg-[#12202C] group-hover:text-[#C56A32]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C56A32] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E5160]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="dales-area" className="bg-[#E7EEF2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C56A32] uppercase">Service area</p>
              <h2 id="dales-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                St. Clair and St. Clair County.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {lead.serviceArea.map((area, index) => (
                <Reveal
                  key={area}
                  delay={reduced ? 0 : index * 70}
                  as="li"
                  className="border border-[#12202C]/10 bg-[#FBF7F0] p-6"
                >
                  <p className={`${display} text-3xl tracking-[-0.03em]`}>{area}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E5160]">Serving {area} from 1441 S Range Rd.</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="dales-consult" className="bg-[#F3EEE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C56A32] uppercase">Request</p>
              <h2 id="dales-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Dale&apos;s Mechanical, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E5160]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Dale&apos;s Mechanical
                Heating & Cooling in St. Clair.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#12202C] px-5 text-sm font-semibold text-[#F3EEE4]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-[#12202C]/20 px-5 text-sm font-semibold">
                  Open request drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="dales-contact" className="scroll-mt-24 border-t border-[#12202C]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C56A32] uppercase">St. Clair, MI</p>
              <h2 id="dales-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Visit or call the shop.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#12202C]/10 bg-[#E7EEF2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C56A32] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E5160]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#12202C]/10 bg-[#12202C] p-6 text-[#F3EEE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C56A32] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C56A32]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#12202C]/10 bg-[#E7EEF2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C56A32] uppercase">Hours</p>
                  {lead.hours ? <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.hours}</p> : null}
                  {lead.foundedYear ? <p className="mt-4 text-sm text-[#3E5160]">Since {lead.foundedYear}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#12202C] text-[#F3EEE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Dale&apos;s Mechanical Heating & Cooling</p>
            <p className="mt-2 text-sm text-[#F3EEE4]/65">St. Clair, MI · Locally owned and operated</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EEE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="HVAC preview note" />
    </div>
  )
}

function ClimateDial() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="168" stroke="#C56A32" strokeWidth="1" opacity="0.35" />
      <circle cx="210" cy="210" r="112" stroke="#7EB4C8" strokeWidth="1" opacity="0.28" />
      <path d="M210 78v36M210 306v36M78 210h36M306 210h36" stroke="#C56A32" strokeWidth="1.4" opacity="0.45" />
      <path d="M168 168c18-28 66-28 84 0" stroke="#C56A32" strokeWidth="2" opacity="0.55" />
      <path d="M168 252c18 28 66 28 84 0" stroke="#7EB4C8" strokeWidth="2" opacity="0.55" />
      <circle cx="210" cy="210" r="16" stroke="#F3EEE4" strokeWidth="1.4" opacity="0.35" />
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
    building: (
      <>
        <rect x="5" y="4" width="14" height="16" rx="1" />
        <path d="M9 8h2M13 8h2M9 12h2M13 12h2M9 16h6" />
      </>
    ),
    heat: <path d="M12 4c2 4-2 5 0 9 3-2 5 1 4 4a6 6 0 1 1-10-1c1-3 4-4 6-12Z" />,
    cool: (
      <>
        <path d="M12 4v16M5 8l14 8M5 16l14-8" />
        <circle cx="12" cy="12" r="2" />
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
.dales-page { color-scheme: light; }
.dales-grid {
  background-image:
    radial-gradient(circle at 78% 18%, rgba(197,106,50,0.18), transparent 28%),
    radial-gradient(circle at 12% 80%, rgba(126,180,200,0.12), transparent 26%),
    linear-gradient(rgba(197,106,50,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(197,106,50,0.08) 1px, transparent 1px);
  background-size: auto, auto, 42px 42px, 42px 42px;
}
.dales-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
