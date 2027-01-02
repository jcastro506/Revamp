"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "guydoll-page"
const TEL = "tel:+14195736233"
const HOURS_NOTE = "Call for showroom hours"

const THEME: ConsultTheme = {
  ink: "#1C2A32",
  paper: "#F4EDE3",
  accent: "#8B5A3C",
  muted: "#4E5A60",
  surface: "#FBF6EE",
  field: "#F4EDE3",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "floors", label: "Flooring" },
  { id: "kitchen", label: "Kitchen" },
  { id: "bath", label: "Bath" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Flooring sales and installation": {
    category: "floors",
    icon: "plank",
    note: "Flooring sales and installation from the Port Clinton shop.",
  },
  Tile: {
    category: "floors",
    icon: "tile",
    note: "Tile at Guy & Doll Flooring & Decor.",
  },
  Carpet: {
    category: "floors",
    icon: "carpet",
    note: "Carpet at Guy & Doll Flooring & Decor.",
  },
  "Kitchen design and installation": {
    category: "kitchen",
    icon: "kitchen",
    note: "Kitchen design and installation through the Kitchen Design Center, with 3D renderings.",
  },
  "Kitchen cabinets": {
    category: "kitchen",
    icon: "cabinet",
    note: "Kitchen cabinets from the Kitchen Design Center.",
  },
  Countertops: {
    category: "kitchen",
    icon: "counter",
    note: "Countertops from the Kitchen Design Center.",
  },
  "Bathroom remodeling": {
    category: "bath",
    icon: "bath",
    note: "Bathroom remodeling for residential and commercial projects.",
  },
}

type IconName = "plank" | "tile" | "carpet" | "kitchen" | "cabinet" | "counter" | "bath"

export function GuyDollFlooringDecorPortClintonPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "floors" as const, icon: "plank" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EDE3] text-[#1C2A32] selection:bg-[#C4A574]/35 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A574]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2A32" foreground="#F4EDE3" accent="#C4A574" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4A574]/25 bg-[#1C2A32]/94 shadow-[0_12px_40px_rgba(16,24,28,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#1C2A32]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F4EDE3] sm:text-[1.28rem]`}>
              Guy & Doll
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.18em] text-[#C4A574] uppercase">
              Flooring & Decor · Port Clinton
            </p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4EDE3]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#C4A574]">
              Work
            </a>
            <a href="#design" className="transition-colors hover:text-[#C4A574]">
              Design Center
            </a>
            <a href="#area" className="transition-colors hover:text-[#C4A574]">
              Area
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A574]">
              Contact
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A574]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4EDE3] uppercase transition hover:border-[#C4A574] hover:bg-[#C4A574]/10 sm:px-3.5 sm:text-[12px]"
            >
              <span className="sm:hidden">Note</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A574] px-3.5 text-[13px] font-semibold whitespace-nowrap text-[#1C2A32] transition hover:bg-[#D4B484] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2A32] text-[#F4EDE3]">
          <div className="guydoll-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="guydoll-planks pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 -right-8 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <FloorPlanMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-8 pb-40 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-20 md:pb-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A574] uppercase">
                Flooring & kitchen remodeling · Port Clinton, OH
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-3 max-w-xl text-[clamp(2.15rem,8vw,5.4rem)] leading-[0.92] tracking-[-0.045em] md:mt-4`}>
                Floors, kitchens,
                <span className="mt-2 block italic text-[#C4A574]">and a Design Center on Perry Street.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-4 max-w-lg text-base leading-relaxed text-[#F4EDE3]/78 sm:text-lg md:mt-6">
                Guy & Doll Flooring & Decor is a locally owned Port Clinton business run by husband and wife Shawn and Jen
                Swiczkowski. They sell and install flooring, and the Kitchen Design Center covers kitchen design,
                installation, cabinets and countertops.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm tracking-[0.04em] text-[#F4EDE3]/70 md:mt-4">{HOURS_NOTE}</p>
              <div className="pv-hero-in pv-hero-in-5 mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-row sm:gap-3 md:mt-8">
                <a
                  href={TEL}
                  className="inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#C4A574] px-2 text-[13px] font-semibold tracking-tight text-[#1C2A32] transition hover:-translate-y-0.5 hover:bg-[#D4B484] sm:min-h-14 sm:px-6 sm:text-base"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#F4EDE3]/30 px-2 text-[13px] font-semibold tracking-tight text-[#F4EDE3] transition hover:-translate-y-0.5 hover:border-[#C4A574] hover:text-[#C4A574] sm:min-h-14 sm:px-6 sm:text-base"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A574]/40 bg-[#24343C]/92 p-6 shadow-[0_20px_50px_rgba(8,12,16,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A574]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">Showroom</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{HOURS_NOTE}</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed text-[#F4EDE3]/72">{lead.address}</p> : null}
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EDE3]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A574]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F4EDE3]/55 uppercase">Owners</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((point) => (
              <li key={point} className="bg-[#1C2A32] px-5 py-4 text-[12px] font-semibold tracking-[0.1em] text-[#F4EDE3]/88 uppercase sm:px-6">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section id="design" aria-labelledby="guydoll-design" className="scroll-mt-24 bg-[#E7D8C4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:items-center md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B5A3C] uppercase">Kitchen Design Center</p>
              <h2 id="guydoll-design" className={`${display} mt-3 text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[0.96] tracking-[-0.04em]`}>
                Full kitchen design and installation, with 3D renderings.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4E5A60]">
                In June 2026 The Beacon reported that Shawn and Jen added a Kitchen Design Center offering full kitchen
                design and installation, cabinets and countertops, with 3D renderings, for residential and commercial
                clients.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <div className="grid gap-4 sm:grid-cols-2">
                <article className="border border-[#1C2A32]/10 bg-[#FBF6EE] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B5A3C] uppercase">Renderings</p>
                  <p className={`${display} mt-3 text-2xl leading-snug`}>3D renderings</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E5A60]">Kitchen Design Center with 3D renderings.</p>
                </article>
                <article className="border border-[#1C2A32]/10 bg-[#1C2A32] p-5 text-[#F4EDE3]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Clients</p>
                  <p className={`${display} mt-3 text-2xl leading-snug`}>Residential and commercial</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4EDE3]/72">Projects for homes and commercial spaces.</p>
                </article>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="work" aria-labelledby="guydoll-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B5A3C] uppercase">The work</p>
              <h2 id="guydoll-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Flooring, tile, carpet, kitchens and baths.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4E5A60]">
                Filter the published work. Kitchen Design Center services sit with cabinets and countertops.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Work categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`guydoll-tab-${tab.id}`}
                    aria-controls="guydoll-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1C2A32] text-[#F4EDE3]" : "border border-[#1C2A32]/15 bg-[#FBF6EE] hover:border-[#C4A574]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="guydoll-panel"
              role="tabpanel"
              aria-labelledby={`guydoll-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C2A32]/10 bg-[#FBF6EE] p-6 shadow-[0_12px_30px_rgba(28,42,50,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A574]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A574]/40 bg-[#F4EDE3] text-[#8B5A3C] transition group-hover:bg-[#1C2A32] group-hover:text-[#C4A574]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E5A60]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="area" aria-labelledby="guydoll-area" className="scroll-mt-24 bg-[#1C2A32] text-[#F4EDE3]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A574] uppercase">Service area</p>
              <h2 id="guydoll-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Port Clinton and nearby Lake Erie towns.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {lead.serviceArea.map((town, index) => (
                <Reveal
                  key={town}
                  delay={reduced ? 0 : index * 50}
                  as="li"
                  className="border border-white/12 bg-[#24343C] px-4 py-5 text-center"
                >
                  <p className={`${display} text-xl tracking-[-0.03em]`}>{town}</p>
                </Reveal>
              ))}
            </ul>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/12 bg-[#24343C] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Owners</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Shawn and Jen Swiczkowski</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EDE3]/72">
                  Locally owned husband-and-wife team in Port Clinton.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#24343C] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{HOURS_NOTE}</p>
                <a href={TEL} className="mt-4 inline-flex min-h-11 items-center text-lg font-semibold hover:text-[#C4A574]">
                  {lead.phone}
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="guydoll-consult" className="bg-[#E7D8C4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B5A3C] uppercase">Call the shop</p>
              <h2 id="guydoll-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Guy & Doll, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4E5A60]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Guy & Doll Flooring
                & Decor directly. {HOURS_NOTE}.
              </p>
              <a
                href={TEL}
                className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1C2A32] px-5 text-sm font-semibold text-[#F4EDE3]"
              >
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="guydoll-contact" className="scroll-mt-24 border-t border-[#1C2A32]/10 bg-[#FBF6EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B5A3C] uppercase">Port Clinton, OH</p>
              <h2 id="guydoll-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address ?? lead.location}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C2A32]/10 bg-[#F4EDE3] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B5A3C] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4E5A60]">{lead.serviceArea.join(" · ")}</p>
                  <p className="mt-3 text-sm text-[#4E5A60]">{HOURS_NOTE}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C2A32]/10 bg-[#1C2A32] p-6 text-[#F4EDE3]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A574]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F4EDE3]/65">Guy & Doll Flooring & Decor · {HOURS_NOTE}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2A32] text-[#F4EDE3]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Guy & Doll Flooring & Decor</p>
            <p className="mt-2 text-sm text-[#F4EDE3]/65">Port Clinton, OH · {HOURS_NOTE}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EDE3]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Shop preview note"
      />
    </div>
  )
}

function FloorPlanMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A574]/30" fill="none" aria-hidden>
      <rect x="70" y="80" width="280" height="240" stroke="currentColor" strokeWidth="1.4" />
      <path d="M70 180h280M210 80v240" stroke="currentColor" strokeWidth="1.1" />
      <rect x="96" y="108" width="88" height="48" stroke="currentColor" strokeWidth="1" />
      <path d="M248 220h72v64h-72z" stroke="currentColor" strokeWidth="1" />
      <path d="M92 340h236" stroke="currentColor" strokeWidth="1.2" />
      <path d="M92 356h180" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    plank: (
      <>
        <path d="M4 8h16v3H4z" />
        <path d="M4 13h16v3H4z" />
        <path d="M4 18h16" />
      </>
    ),
    tile: (
      <>
        <path d="M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z" />
      </>
    ),
    carpet: (
      <>
        <path d="M4 16c2-6 4-6 6 0s4 6 6 0 4-6 6 0" />
        <path d="M4 10h16" />
      </>
    ),
    kitchen: (
      <>
        <path d="M4 18V8h16v10" />
        <path d="M4 12h16M10 8v10" />
      </>
    ),
    cabinet: (
      <>
        <path d="M6 5h12v14H6z" />
        <path d="M12 5v14M9 12h.01M15 12h.01" />
      </>
    ),
    counter: (
      <>
        <path d="M3 10h18v3H3z" />
        <path d="M6 13v6M18 13v6" />
      </>
    ),
    bath: (
      <>
        <path d="M5 12h14v3a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-3Z" />
        <path d="M8 12V8a2 2 0 0 1 2-2" />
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
.guydoll-page { color-scheme: light; }
.guydoll-wash {
  background:
    radial-gradient(circle at 86% 8%, rgba(196,165,116,0.22), transparent 34%),
    radial-gradient(circle at 12% 80%, rgba(47,93,110,0.28), transparent 36%),
    linear-gradient(180deg, #1C2A32 0%, #24343C 100%);
}
.guydoll-planks {
  background-image: repeating-linear-gradient(90deg, rgba(244,237,227,0.04) 0 1px, transparent 1px 26px);
}
`
