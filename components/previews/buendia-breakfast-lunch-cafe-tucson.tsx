"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "buendia-page"
const TEL = "tel:+15208498487"

const THEME: ConsultTheme = {
  ink: "#2A1C16",
  paper: "#F6E8D4",
  accent: "#C45C3E",
  muted: "#5A4338",
  surface: "#FBF3E6",
  field: "#F6E8D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the café" },
  { id: "meals", label: "Breakfast & lunch" },
  { id: "drinks", label: "Vegan & coffee" },
  { id: "visit", label: "Dine-in & pickup" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Mexican breakfast": {
    category: "meals",
    icon: "sunrise",
    note: "Mexican breakfast at Buendía Breakfast & Lunch Café in Tucson.",
  },
  "Mexican lunch": {
    category: "meals",
    icon: "plate",
    note: "Mexican lunch at the Tucson café.",
  },
  "Vegan options": {
    category: "drinks",
    icon: "leaf",
    note: "Vegan options at Buendía Breakfast & Lunch Café.",
  },
  "Coffee drinks": {
    category: "drinks",
    icon: "coffee",
    note: "Coffee drinks at the café on N First Ave.",
  },
  "Dine-in": {
    category: "visit",
    icon: "table",
    note: "Dine-in at 2530 N First Ave, Tucson.",
  },
  Pickup: {
    category: "visit",
    icon: "bag",
    note: "Pickup from the Tucson café.",
  },
}

type IconName = "sunrise" | "plate" | "leaf" | "coffee" | "table" | "bag"

const HOURS_ROWS = [
  { day: "Tuesday–Saturday", time: "8 AM–3 PM" },
  { day: "Sunday", time: "8 AM–2 PM" },
  { day: "Monday", time: "Closed" },
] as const

export function BuendiaBreakfastLunchCafeTucsonPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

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
        ...(SERVICE_META[name] ?? { category: "meals" as const, icon: "plate" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6E8D4] text-[#2A1C16] selection:bg-[#C45C3E]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C45C3E]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A1C16" foreground="#F6E8D4" accent="#C45C3E" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C45C3E]/25 bg-[#2A1C16]/94 shadow-[0_12px_40px_rgba(30,16,12,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#2A1C16]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F6E8D4] sm:text-[1.4rem]`}>Buendía</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E0A070] uppercase">Breakfast & Lunch · Tucson</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6E8D4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#E0A070]">
              The café
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E0A070]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E0A070]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C45C3E]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6E8D4] uppercase transition hover:border-[#C45C3E] hover:bg-[#C45C3E]/10 sm:px-3.5 sm:text-[12px]"
            >
              Café note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C45C3E] px-3.5 text-[13px] font-semibold tracking-tight text-[#F6E8D4] transition hover:bg-[#D46C4E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A1C16] text-[#F6E8D4]">
          <div className="buendia-morning pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-6 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <SunMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-28 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#E0A070] uppercase">
                Mexican breakfast & lunch · Tucson, AZ
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.5vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Buendía
                <span className="mt-2 block italic text-[#F0C8A0]">Breakfast and lunch in Tucson.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F6E8D4]/78">{lead.tagline}</p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.04em] text-[#F6E8D4]/72">
                  Family-owned by {lead.principal}.
                </p>
              ) : null}
              {lead.hours ? <p className="pv-hero-in pv-hero-in-5 mt-3 max-w-xl text-sm leading-relaxed text-[#F6E8D4]/68">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-6 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C45C3E] px-6 text-base font-semibold tracking-tight text-[#F6E8D4] transition hover:-translate-y-0.5 hover:bg-[#D46C4E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6E8D4]/30 px-6 text-base font-semibold tracking-tight text-[#F6E8D4] transition hover:-translate-y-0.5 hover:border-[#E0A070] hover:text-[#E0A070]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in relative border border-[#C45C3E]/35 bg-[#3A261E]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C45C3E]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0A070] uppercase">N First Ave</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Tucson café</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E8D4]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E8D4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#E0A070]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F6E8D4]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2A1C16] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F6E8D4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#C45C3E] text-[#F6E8D4]">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F6E8D4]/75 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {HOURS_ROWS.map((row, index) => (
                  <Reveal key={row.day} delay={reduced ? 0 : index * 60} as="li" className="border border-[#F6E8D4]/20 bg-[#2A1C16]/20 px-5 py-4">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase">{row.day}</p>
                    <p className={`${display} mt-2 text-2xl leading-snug`}>{row.time}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="bg-[#3A261E] text-[#F6E8D4]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0A070] uppercase">Family-owned</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>Family-owned by Julio and Jael Garcia.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0A070] uppercase">Tucson.com</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>Featured by Tucson.com in August 2026.</p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="buendia-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C3E] uppercase">The café</p>
              <h2 id="buendia-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Mexican breakfast, Mexican lunch, vegan options, and coffee drinks.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4338]">
                Filter the published offerings from Buendía Breakfast & Lunch Café in Tucson.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Café offerings">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`buendia-tab-${tab.id}`}
                    aria-controls="buendia-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#2A1C16] text-[#F6E8D4]"
                        : "border border-[#2A1C16]/15 bg-[#FBF3E6] text-[#2A1C16] hover:border-[#C45C3E] hover:text-[#C45C3E]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="buendia-panel" role="tabpanel" aria-labelledby={`buendia-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#2A1C16]/10 bg-[#FBF3E6] p-5 shadow-[0_10px_30px_rgba(42,28,22,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C45C3E]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C45C3E]/40 bg-[#F6E8D4] text-[#C45C3E] transition group-hover:bg-[#2A1C16] group-hover:text-[#E0A070]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4338]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="buendia-consult" className="bg-[#EFDCC4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C3E] uppercase">Call the café</p>
              <h2 id="buendia-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Buendía, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4338]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Buendía Breakfast & Lunch
                Café in Tucson.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#2A1C16]/10 bg-[#FBF3E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C3E] uppercase">Tucson, AZ</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A4338]">{lead.serviceArea.join(" · ")}</p>
              {lead.hours ? <p className="mt-3 text-sm leading-relaxed text-[#5A4338]">{lead.hours}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A1C16] text-[#F6E8D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Buendía Breakfast & Lunch Café</p>
            <p className="mt-2 text-sm text-[#F6E8D4]/65">Tucson, AZ · Family-owned by Julio and Jael Garcia</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6E8D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Café preview note" />
    </div>
  )
}

function SunMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="120" cy="108" r="42" stroke="#E0A070" strokeWidth="1.5" opacity="0.5" />
      <path d="M120 42v18M120 156v18M54 108h18M168 108h18M72 60l12 12M156 144l12 12M72 156l12-12M156 72l12-12" stroke="#E0A070" strokeWidth="1.3" opacity="0.4" />
      <path d="M48 196h144" stroke="#C45C3E" strokeWidth="1.2" opacity="0.3" />
      <path d="M70 196c10-28 30-40 50-40s40 12 50 40" stroke="#E0A070" strokeWidth="1.2" opacity="0.28" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    sunrise: <path d="M4 16h16M7 16a5 5 0 0 1 10 0M12 6v3M6 9l1.5 1.5M18 9l-1.5 1.5" />,
    plate: (
      <>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    leaf: <path d="M6 16c8 0 12-8 12-12-8 0-12 6-12 12ZM8 14c2-3 5-5 8-6" />,
    coffee: <path d="M7 8h8v9H7zM15 10h3v5h-3M8 19h8" />,
    table: <path d="M5 10h14M8 10v8M16 10v8M7 18h10" />,
    bag: <path d="M7 9h10l1 10H6L7 9ZM9 9V7a3 3 0 0 1 6 0v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.buendia-page { color-scheme: light; }
.buendia-morning {
  background:
    radial-gradient(circle at 80% 8%, rgba(224,160,112,0.28), transparent 32%),
    radial-gradient(circle at 12% 88%, rgba(196,92,62,0.16), transparent 28%),
    repeating-linear-gradient(0deg, rgba(224,160,112,0.05) 0 1px, transparent 1px 32px),
    linear-gradient(180deg, #2A1C16 0%, #3A261E 100%);
}
`
