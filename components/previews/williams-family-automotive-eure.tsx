"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "williams-auto-page"
const TEL = "tel:+12523580010"

const THEME: ConsultTheme = {
  ink: "#1A1C1E",
  paper: "#EDE8DF",
  accent: "#B4532A",
  muted: "#4A4E52",
  surface: "#F7F3EC",
  field: "#EDE8DF",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All shop work" },
  { id: "drive", label: "Engine & transmission" },
  { id: "diesel", label: "Diesel" },
  { id: "climate", label: "Air conditioning" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Engine repair": {
    category: "drive",
    icon: "engine",
    note: "Engine repair at Williams Family Automotive LLC in Eure.",
  },
  "Transmission repair": {
    category: "drive",
    icon: "trans",
    note: "Transmission repair from the Eure shop.",
  },
  "Light-duty diesel service": {
    category: "diesel",
    icon: "diesel",
    note: "Light-duty diesel service, listed as a shop differentiator.",
  },
  "Automotive air conditioning service": {
    category: "climate",
    icon: "ac",
    note: "Automotive air conditioning service in Eure and Gates County.",
  },
}

type IconName = "engine" | "trans" | "diesel" | "ac"

const WEEK = [
  { day: "Mon", open: false, label: "Closed" },
  { day: "Tue", open: true, label: "8am–5pm" },
  { day: "Wed", open: true, label: "8am–5pm" },
  { day: "Thu", open: true, label: "8am–5pm" },
  { day: "Fri", open: true, label: "8am–5pm" },
  { day: "Sat", open: false, label: "Closed" },
  { day: "Sun", open: false, label: "Closed" },
] as const

export function WilliamsFamilyAutomotiveEurePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "drive" as const, icon: "engine" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EDE8DF] text-[#1A1C1E] selection:bg-[#B4532A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B4532A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1C1E" foreground="#EDE8DF" accent="#B4532A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#B4532A]/25 bg-[#1A1C1E]/94 shadow-[0_12px_40px_rgba(10,12,14,0.3)] backdrop-blur-md"
            : "border-white/10 bg-[#1A1C1E]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#EDE8DF] sm:text-[1.3rem]`}>
              Williams Family
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-[#B4532A] uppercase">Automotive · Eure, NC</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EDE8DF]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#B4532A]">
              Services
            </a>
            <a href="#hours" className="transition-colors hover:text-[#B4532A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#B4532A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#B4532A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EDE8DF] uppercase transition hover:border-[#B4532A] hover:bg-[#B4532A]/10 sm:px-3.5 sm:text-[12px]"
            >
              Consult
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B4532A] px-3.5 text-[13px] font-semibold tracking-tight text-[#EDE8DF] transition hover:bg-[#C4633A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1C1E] text-[#EDE8DF]">
          <div className="williams-bay pointer-events-none absolute inset-0" aria-hidden />
          <div className="williams-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <GarageMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-24 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#B4532A] uppercase">
                Auto repair · Eure, NC
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8.2vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Family-run repair
                <span className="mt-1 block italic text-[#E0B39A]">on Highway 13 South.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EDE8DF]/78">
                {lead.tagline}
                {lead.principal ? ` Family-run by ${lead.principal}.` : ""}
              </p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#EDE8DF]/68">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#B4532A] px-6 text-base font-semibold tracking-tight text-[#EDE8DF] transition hover:-translate-y-0.5 hover:bg-[#C4633A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EDE8DF]/30 px-6 text-base font-semibold tracking-tight text-[#EDE8DF] transition hover:-translate-y-0.5 hover:border-[#B4532A] hover:text-[#B4532A]"
                >
                  Prepare a shop note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#B4532A]/35 bg-[#24272A]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B4532A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B4532A] uppercase">Eure shop</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Formed {lead.foundedYear}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDE8DF]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDE8DF]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#B4532A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#EDE8DF]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1C1E] px-5 py-4 text-[13px] leading-relaxed text-[#EDE8DF]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#B4532A] text-[#EDE8DF]">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
              <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                {WEEK.map((row, index) => (
                  <Reveal
                    key={row.day}
                    delay={reduced ? 0 : index * 40}
                    as="li"
                    className={`border px-3 py-4 text-center ${
                      row.open ? "border-[#EDE8DF]/30 bg-[#1A1C1E]/20" : "border-[#EDE8DF]/15 bg-[#1A1C1E]/10 opacity-80"
                    }`}
                  >
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase">{row.day}</p>
                    <p className={`${display} mt-2 text-lg leading-snug`}>{row.label}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="williams-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4532A] uppercase">The shop</p>
              <h2 id="williams-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Engine, transmission, light-duty diesel, and air conditioning.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4E52]">
                Filter the published work. Every service listed here is taken from Williams Family Automotive LLC.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`williams-tab-${tab.id}`}
                    aria-controls="williams-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1A1C1E] text-[#EDE8DF]"
                        : "border border-[#1A1C1E]/15 bg-white text-[#1A1C1E] hover:border-[#B4532A] hover:text-[#B4532A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="williams-panel" role="tabpanel" aria-labelledby={`williams-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A1C1E]/10 bg-white p-5 shadow-[0_10px_30px_rgba(26,28,30,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#B4532A]/70 hover:shadow-[0_18px_40px_rgba(26,28,30,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#B4532A]/40 bg-[#EDE8DF] text-[#B4532A] transition group-hover:bg-[#1A1C1E] group-hover:text-[#B4532A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#B4532A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4E52]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="williams-area" className="bg-[#1A1C1E] text-[#EDE8DF]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4532A] uppercase">Service area</p>
              <h2 id="williams-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Eure and Gates County.
              </h2>
              {lead.established ? <p className="mt-4 max-w-xl text-base leading-relaxed text-[#EDE8DF]/72">{lead.established}</p> : null}
            </Reveal>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {lead.serviceArea.map((area, index) => (
                <Reveal key={area} delay={reduced ? 0 : index * 70} as="li" className="border border-white/10 bg-[#24272A] p-6">
                  <p className={`${display} text-3xl tracking-[-0.03em]`}>{area}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="williams-consult" className="bg-[#EDE8DF]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4532A] uppercase">Call the shop</p>
              <h2 id="williams-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Williams Family Automotive, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4E52]">
                This preview form does not send a request to a server. Call {lead.phone} to reach the Eure shop.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#1A1C1E] px-5 text-sm font-semibold text-[#EDE8DF]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1A1C1E]/20 px-5 text-sm font-semibold"
                >
                  Open request drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="williams-contact" className="scroll-mt-24 border-t border-[#1A1C1E]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4532A] uppercase">Eure, NC</p>
              <h2 id="williams-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Visit or call the shop.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1A1C1E]/10 bg-[#EDE8DF] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B4532A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A4E52]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1C1E]/10 bg-[#1A1C1E] p-6 text-[#EDE8DF]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B4532A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#B4532A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1A1C1E]/10 bg-[#EDE8DF] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B4532A] uppercase">Hours</p>
                  {lead.hours ? <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.hours}</p> : null}
                  {lead.foundedYear ? <p className="mt-4 text-sm text-[#4A4E52]">Formed in {lead.foundedYear}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1C1E] text-[#EDE8DF]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Williams Family Automotive LLC</p>
            <p className="mt-2 text-sm text-[#EDE8DF]/65">Eure, NC · Family-run by Jeremy and Jessie Williams</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EDE8DF]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Auto shop preview note"
      />
    </div>
  )
}

function GarageMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full" fill="none" aria-hidden>
      <rect x="86" y="148" width="248" height="148" stroke="#B4532A" strokeWidth="1.4" opacity="0.4" />
      <path d="M86 148 210 78l124 70" stroke="#B4532A" strokeWidth="1.4" opacity="0.4" />
      <path d="M126 296v-88h168v88" stroke="#E0B39A" strokeWidth="1.3" opacity="0.35" />
      <circle cx="168" cy="268" r="16" stroke="#E0B39A" strokeWidth="1.2" opacity="0.35" />
      <circle cx="252" cy="268" r="16" stroke="#E0B39A" strokeWidth="1.2" opacity="0.35" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    engine: (
      <>
        <rect x="6" y="8" width="12" height="10" rx="1" />
        <path d="M9 8V6h6v2M4 12h2M18 12h2" />
      </>
    ),
    trans: (
      <>
        <circle cx="8" cy="12" r="3" />
        <circle cx="16" cy="12" r="3" />
        <path d="M11 12h2" />
      </>
    ),
    diesel: <path d="M8 5h6l3 4v10H8V5Zm6 0v4h3" />,
    ac: (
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
.williams-auto-page { color-scheme: light; }
.williams-bay {
  background:
    radial-gradient(circle at 78% 16%, rgba(180,83,42,0.2), transparent 28%),
    linear-gradient(rgba(180,83,42,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(180,83,42,0.08) 1px, transparent 1px);
  background-size: auto, 40px 40px, 40px 40px;
}
.williams-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
