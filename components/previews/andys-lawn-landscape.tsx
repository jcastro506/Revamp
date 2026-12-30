"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "andys-page"
const TEL = "tel:+16609880148"

const THEME: ConsultTheme = {
  ink: "#1C2A1A",
  paper: "#F2F0E4",
  accent: "#3F6B32",
  muted: "#3E4A38",
  surface: "#FBFAF3",
  field: "#F2F0E4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "grounds", label: "Grounds" },
  { id: "design", label: "Landscape" },
  { id: "season", label: "Trees & winter" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Lawn care": {
    category: "grounds",
    icon: "lawn",
    note: "Lawn care for commercial and residential customers.",
  },
  "Lawn applications": {
    category: "grounds",
    icon: "apply",
    note: "Lawn applications from Andy's Lawn & Landscape.",
  },
  "Property maintenance": {
    category: "grounds",
    icon: "maintain",
    note: "Property maintenance year round.",
  },
  Landscaping: {
    category: "design",
    icon: "land",
    note: "Landscaping in Kirksville and nearby towns.",
  },
  "Landscape design": {
    category: "design",
    icon: "design",
    note: "Landscape design. Andy studied landscape design and horticulture.",
  },
  "Tree removal and pruning": {
    category: "season",
    icon: "tree",
    note: "Tree removal and pruning.",
  },
  "Snow removal": {
    category: "season",
    icon: "snow",
    note: "Snow removal as part of year-round service.",
  },
}

type IconName = "lawn" | "apply" | "maintain" | "land" | "design" | "tree" | "snow"

const HOURS_ROWS = [
  { day: "Monday–Friday", time: "8 AM–5:30 PM" },
  { day: "Saturday–Sunday", time: "Closed" },
] as const

export function AndysLawnLandscapePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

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
        ...(SERVICE_META[name] ?? { category: "grounds" as const, icon: "lawn" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F2F0E4] text-[#1C2A1A] selection:bg-[#C4A035]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A035]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2A1A" foreground="#F2F0E4" accent="#C4A035" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A035]/25 bg-[#1C2A1A]/94 shadow-[0_12px_40px_rgba(16,24,14,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1C2A1A]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#F2F0E4] sm:text-[1.3rem]`}>
              Andy&apos;s Lawn & Landscape
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A035] uppercase">Kirksville · Since 2007</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F2F0E4]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#C4A035]">
              Work
            </a>
            <a href="#andy" className="transition-colors hover:text-[#C4A035]">
              Andy
            </a>
            <a href="#towns" className="transition-colors hover:text-[#C4A035]">
              Towns
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A035]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A035]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F2F0E4] uppercase transition hover:border-[#C4A035] hover:bg-[#C4A035]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A035] px-3.5 text-[13px] font-semibold tracking-tight text-[#1C2A1A] transition hover:bg-[#D4B24A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2A1A] text-[#F2F0E4]">
          <div className="andys-field pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-10 right-4 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <SeasonMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A035] uppercase">
                Lawn care & landscaping · Kirksville, MO
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Year-round grounds.
                <span className="mt-2 block italic text-[#D7E3C8]">Since 2007.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F2F0E4]/78">
                Andy&apos;s Lawn & Landscape serves commercial and residential customers year round from Kirksville. The
                company is licensed and insured.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A035] px-6 text-base font-semibold tracking-tight text-[#1C2A1A] transition hover:-translate-y-0.5 hover:bg-[#D4B24A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F2F0E4]/30 px-6 text-base font-semibold tracking-tight text-[#F2F0E4] transition hover:-translate-y-0.5 hover:border-[#C4A035] hover:text-[#C4A035]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A035]/35 bg-[#243322]/82 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A035]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A035] uppercase">Serving since 2007</p>
              <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>2007</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F2F0E4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C4A035]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F2F0E4]/55 uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F2F0E4]/55 uppercase">Mailing address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                  <dd className="mt-2 text-xs leading-relaxed text-[#F2F0E4]/62">PO Box mailing address. Call to arrange service.</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C2A1A] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F2F0E4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="andys-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3F6B32] uppercase">The work</p>
              <h2 id="andys-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Lawn, landscape, trees, and snow.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4A38]">
                Filter by the kind of job. Every service listed here is named for Andy&apos;s Lawn & Landscape.
              </p>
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
                    id={`andys-tab-${tab.id}`}
                    aria-controls="andys-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#1C2A1A] text-[#F2F0E4]"
                        : "border border-[#1C2A1A]/15 bg-[#FBFAF3] text-[#1C2A1A] hover:border-[#C4A035]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="andys-panel"
              role="tabpanel"
              aria-labelledby={`andys-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C2A1A]/10 bg-[#FBFAF3] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C4A035]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A035]/40 bg-[#F2F0E4] text-[#3F6B32] transition group-hover:bg-[#1C2A1A] group-hover:text-[#C4A035]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4A38]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="andy" aria-labelledby="andys-founder" className="scroll-mt-24 bg-[#1C2A1A] text-[#F2F0E4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A035] uppercase">Founded in 2007</p>
              <h2 id="andys-founder" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Founded by Andy.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F2F0E4]/74">
                Andy founded Andy&apos;s Lawn & Landscape in 2007. He studied landscape design and horticulture and later
                worked as a Kirksville firefighter.
              </p>
            </Reveal>
            <div className="grid gap-4">
              <Reveal className="border border-white/10 bg-[#243322] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Landscape design</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F2F0E4]/72">Andy studied landscape design and horticulture.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/10 bg-[#243322] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Kirksville firefighter</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F2F0E4]/72">Andy later worked as a Kirksville firefighter.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="towns" aria-labelledby="andys-towns" className="relative overflow-hidden bg-[#E4E8D6]">
          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3F6B32] uppercase">Service area</p>
              <h2 id="andys-towns" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Kirksville and nearby Missouri towns.
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {lead.serviceArea.map((town, index) => (
                <Reveal
                  key={town}
                  delay={reduced ? 0 : index * 60}
                  as="li"
                  className="border border-[#1C2A1A]/10 bg-[#FBFAF3] px-4 py-5 text-center"
                >
                  <p className={`${display} text-xl tracking-[-0.03em]`}>{town.replace(", MO", "")}</p>
                  <p className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-[#3F6B32] uppercase">Missouri</p>
                </Reveal>
              ))}
            </ul>
            <div className="mt-8 overflow-hidden border border-[#1C2A1A]/12 bg-[#FBFAF3]">
              {HOURS_ROWS.map((row) => (
                <div key={row.day} className="flex items-center justify-between gap-4 border-b border-[#1C2A1A]/8 px-5 py-4 last:border-b-0">
                  <p className="text-sm font-semibold">{row.day}</p>
                  <p className={`${display} text-xl tracking-[-0.03em]`}>{row.time}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="andys-consult" className="bg-[#F2F0E4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3F6B32] uppercase">Preview note</p>
              <h2 id="andys-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Andy&apos;s, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A38]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Andy&apos;s Lawn &
                Landscape.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#1C2A1A] px-5 text-sm font-semibold text-[#F2F0E4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="andys-contact" className="scroll-mt-24 border-t border-[#1C2A1A]/10 bg-[#FBFAF3]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3F6B32] uppercase">Kirksville, MO</p>
              <h2 id="andys-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Call for lawn and landscape work.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C2A1A]/10 bg-[#F2F0E4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#3F6B32] uppercase">Mailing address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4A38]">PO Box mailing address. This is not a walk-in location.</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C2A1A]/10 bg-[#1C2A1A] p-6 text-[#F2F0E4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A035] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4A035]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#F2F0E4]/68">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2A1A] text-[#F2F0E4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Andy&apos;s Lawn & Landscape</p>
            <p className="mt-2 text-sm text-[#F2F0E4]/65">Kirksville, MO · Serving customers since 2007</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F2F0E4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Lawn and landscape preview note" />
    </div>
  )
}

function SeasonMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="120" cy="120" r="78" stroke="#C4A035" strokeWidth="1.2" opacity="0.45" />
      <path d="M120 52c18 28 18 52 0 80-18-28-18-52 0-80Z" stroke="#D7E3C8" strokeWidth="1.4" opacity="0.7" />
      <path d="M78 148h84" stroke="#C4A035" strokeWidth="1.2" opacity="0.5" />
      <path d="M96 168h48" stroke="#D7E3EA" strokeWidth="1.2" opacity="0.55" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    lawn: <path d="M4 16c4-6 6-6 8 0 2-6 4-6 8 0M5 19h14" />,
    apply: <path d="M12 5v8M8 17h8M9 13h6l1 4H8l1-4Z" />,
    maintain: <path d="M5 18h14M7 18V9l5-4 5 4v9" />,
    land: <path d="M4 17c4-8 12-8 16 0M8 17V11M16 17v-4" />,
    design: <path d="M5 19 12 5l7 14H5Z" />,
    tree: <path d="M12 20v-6M8 14h8l-4-8-4 8Z" />,
    snow: <path d="M12 4v16M6 8l12 8M18 8 6 16" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.andys-page { color-scheme: light; }
.andys-field {
  background:
    radial-gradient(circle at 80% 16%, rgba(196,160,53,0.18), transparent 30%),
    radial-gradient(circle at 12% 82%, rgba(63,107,50,0.28), transparent 34%),
    repeating-linear-gradient(180deg, rgba(215,227,200,0.04) 0 2px, transparent 2px 18px),
    linear-gradient(180deg, #1C2A1A 0%, #152014 100%);
}
`
