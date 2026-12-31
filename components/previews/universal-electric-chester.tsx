"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "universal-page"
const TEL = "tel:+15308160685"

const THEME: ConsultTheme = {
  ink: "#14181C",
  paper: "#EDE8DC",
  accent: "#C46A3A",
  muted: "#4A4742",
  surface: "#F7F3EA",
  field: "#EDE8DC",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "property", label: "Home & commercial" },
  { id: "power", label: "Panels & power" },
  { id: "systems", label: "Solar & theater" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Residential electrical work": {
    category: "property",
    icon: "home",
    note: "Residential electrical work in Chester and Lake Almanor.",
  },
  "Commercial electrical work": {
    category: "property",
    icon: "shop",
    note: "Commercial electrical work from Universal Electric.",
  },
  "Electrical panel upgrades": {
    category: "power",
    icon: "panel",
    note: "Electrical panel upgrades. Licensed California contractor #840585.",
  },
  "Generac generator sales, installation and service": {
    category: "power",
    icon: "gen",
    note: "Generac generator sales, installation and service. Universal Electric is an authorized Generac dealer, installer and service technician.",
  },
  "Solar panel installation and service": {
    category: "systems",
    icon: "solar",
    note: "Solar panel installation and service.",
  },
  "Home theater surround sound repairs": {
    category: "systems",
    icon: "theater",
    note: "Home theater surround sound repairs.",
  },
}

type IconName = "home" | "shop" | "panel" | "gen" | "solar" | "theater"

export function UniversalElectricChesterPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "property" as const, icon: "home" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)
  const license = lead.differentiators.find((point) => point.includes("840585"))

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EDE8DC] text-[#14181C] selection:bg-[#D4A017]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#D4A017]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#14181C" foreground="#EDE8DC" accent="#D4A017" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-white/10 bg-[#14181C]/94 shadow-[0_12px_40px_rgba(8,10,12,0.32)] backdrop-blur-md"
            : "border-white/10 bg-[#14181C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#EDE8DC] sm:text-[1.35rem]`}>
              Universal Electric
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#D4A017] uppercase">Chester · Lake Almanor</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EDE8DC]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#D4A017]">
              The work
            </a>
            <a href="#license" className="transition-colors hover:text-[#D4A017]">
              License
            </a>
            <a href="#contact" className="transition-colors hover:text-[#D4A017]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#D4A017]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EDE8DC] uppercase transition hover:border-[#D4A017] hover:bg-[#D4A017]/10"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#D4A017] px-3.5 text-[13px] font-semibold text-[#14181C] transition hover:bg-[#E0B12A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#14181C] text-[#EDE8DC]">
          <div className="universal-grid pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <CircuitMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#D4A017] uppercase">
                Electrical contractor · Chester, CA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.6rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                In business
                <span className="mt-2 block italic text-[#D4A017]">since 2003.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#EDE8DC]/78">{lead.tagline}</p>
              {lead.established ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#EDE8DC]/68">{lead.established}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#D4A017] px-6 text-base font-semibold text-[#14181C] transition hover:-translate-y-0.5 hover:bg-[#E0B12A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EDE8DC]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#D4A017] hover:text-[#D4A017]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#D4A017]/35 bg-[#1C2228]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#D4A017]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D4A017] uppercase">California contractor</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{license ?? "#840585"}</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed text-[#EDE8DC]/75">{lead.address}</p> : null}
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDE8DC]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#D4A017]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#EDE8DC]/55 uppercase">Owner</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDE8DC]/55 uppercase">Serving</dt>
                  <dd className="mt-1">{lead.serviceArea.join(" · ")}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#14181C]/90 px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EDE8DC]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="universal-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C46A3A] uppercase">The work</p>
              <h2 id="universal-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Residential, commercial, panels, Generac, solar, and theater.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4742]">
                Filter the published services. Universal Electric serves Chester and Lake Almanor.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Electrical categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`universal-tab-${tab.id}`}
                    aria-controls="universal-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#14181C] text-[#EDE8DC]" : "border border-[#14181C]/15 bg-[#F7F3EA] hover:border-[#C46A3A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="universal-panel"
              role="tabpanel"
              aria-labelledby={`universal-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#14181C]/10 bg-[#F7F3EA] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4A017]/60"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#D4A017]/40 bg-[#EDE8DC] text-[#C46A3A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4742]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="license" aria-labelledby="universal-license" className="scroll-mt-24 bg-[#14181C] text-[#EDE8DC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4A017] uppercase">License</p>
              <h2 id="universal-license" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Ian Upton. In business since 2003.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#EDE8DC]/72">
                Universal Electric is a licensed California contractor, #840585. The company is an authorized Generac
                dealer, installer and service technician.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#1C2228] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>2003</p>
                <p className="mt-3 text-sm leading-relaxed text-[#EDE8DC]/72">In business since 2003.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/10 bg-[#1C2228] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>#840585</p>
                <p className="mt-3 text-sm leading-relaxed text-[#EDE8DC]/72">Licensed California contractor #840585.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} className="border border-white/10 bg-[#1C2228] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Generac</p>
                <p className="mt-3 text-sm leading-relaxed text-[#EDE8DC]/72">
                  Authorized Generac dealer, installer and service technician.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="universal-consult" className="bg-[#DDD6C6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C46A3A] uppercase">Call</p>
              <h2 id="universal-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Universal Electric, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4742]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Universal Electric
                directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#14181C] px-5 text-sm font-semibold text-[#EDE8DC]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="universal-contact" className="scroll-mt-24 border-t border-[#14181C]/10 bg-[#F7F3EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C46A3A] uppercase">Chester, CA</p>
              <h2 id="universal-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                509 Main St.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#14181C]/10 bg-[#EDE8DC] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C46A3A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A4742]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#14181C]/10 bg-[#14181C] p-6 text-[#EDE8DC]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4A017] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#D4A017]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#EDE8DC]/65">Universal Electric</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#14181C] text-[#EDE8DC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Universal Electric</p>
            <p className="mt-2 text-sm text-[#EDE8DC]/65">Chester, CA · In business since 2003</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EDE8DC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Electrical preview note" />
    </div>
  )
}

function CircuitMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#D4A017]/35" fill="none" aria-hidden>
      <path d="M40 80h70v40h50v50" stroke="currentColor" strokeWidth="1.5" />
      <path d="M40 160h40v-30h70" stroke="currentColor" strokeWidth="1.3" />
      <rect x="150" y="70" width="36" height="36" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="40" cy="80" r="4" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="160" cy="170" r="4" stroke="currentColor" strokeWidth="1.2" />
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
    shop: (
      <>
        <path d="M5 10h14v9H5z" />
        <path d="M5 10 7 6h10l2 4" />
      </>
    ),
    panel: (
      <>
        <rect x="6" y="4" width="12" height="16" />
        <path d="M9 8h6M9 12h6M9 16h6" />
      </>
    ),
    gen: (
      <>
        <rect x="5" y="8" width="14" height="9" />
        <path d="M8 8V6h8v2M12 12v2" />
      </>
    ),
    solar: (
      <>
        <rect x="5" y="7" width="14" height="10" />
        <path d="M5 12h14M12 7v10" />
      </>
    ),
    theater: (
      <>
        <rect x="4" y="7" width="16" height="10" />
        <path d="M8 17v2M16 17v2" />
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
.universal-page { color-scheme: light; }
.universal-grid {
  background-image:
    linear-gradient(rgba(212,160,23,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(212,160,23,0.08) 1px, transparent 1px);
  background-size: 42px 42px;
  background-color: #14181C;
}
`
