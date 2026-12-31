"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "mj-page"
const TEL = "tel:+15172385690"

const THEME: ConsultTheme = {
  ink: "#1C2118",
  paper: "#EFE8D6",
  accent: "#C4A024",
  muted: "#3E4638",
  surface: "#F7F2E6",
  field: "#EFE8D6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All shop work" },
  { id: "repair", label: "Repair" },
  { id: "shop", label: "Parts & pickup" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Small engine repair": {
    category: "repair",
    icon: "engine",
    note: "Small engine repair from M&J Small Engine Repair LLC in Coldwater.",
  },
  "Lawn mower repair": {
    category: "repair",
    icon: "mower",
    note: "Lawn mower repair at the Coldwater shop.",
  },
  "Zero-turn mower repair": {
    category: "repair",
    icon: "zero",
    note: "Zero-turn mower repair from M&J Small Engine Repair LLC.",
  },
  "Tiller repair": {
    category: "repair",
    icon: "tiller",
    note: "Tiller repair in Coldwater.",
  },
  "Generator repair": {
    category: "repair",
    icon: "generator",
    note: "Generator repair from the family-owned shop.",
  },
  "Handheld equipment repair": {
    category: "repair",
    icon: "handheld",
    note: "Handheld equipment repair from M&J Small Engine Repair LLC.",
  },
  Parts: {
    category: "shop",
    icon: "parts",
    note: "Parts for Briggs & Stratton, Kohler, Tecumseh and other brands.",
  },
  "Pickup and delivery": {
    category: "shop",
    icon: "truck",
    note: "Pickup and delivery available from M&J Small Engine Repair LLC.",
  },
}

type IconName = "engine" | "mower" | "zero" | "tiller" | "generator" | "handheld" | "parts" | "truck"

const BRANDS = ["Briggs & Stratton", "Kohler", "Tecumseh", "Other brands"] as const

export function MJSmallEngineRepairLlcColdwaterPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "repair" as const, icon: "engine" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EFE8D6] text-[#1C2118] selection:bg-[#C4A024]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A024]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1C2118" foreground="#EFE8D6" accent="#C4A024" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-white/10 bg-[#1C2118]/94 shadow-[0_12px_40px_rgba(12,16,10,0.3)] backdrop-blur-md" : "border-white/10 bg-[#1C2118]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#EFE8D6] sm:text-[1.3rem]`}>M&amp;J Small Engine</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A024] uppercase">Repair · Coldwater, MI</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EFE8D6]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4A024]">
              Services
            </a>
            <a href="#shop" className="transition-colors hover:text-[#C4A024]">
              The shop
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A024]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A024]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EFE8D6] uppercase transition hover:border-[#C4A024] hover:bg-[#C4A024]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A024] px-3.5 text-[13px] font-semibold tracking-tight whitespace-nowrap text-[#1C2118] transition hover:bg-[#D4B03A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2118] text-[#EFE8D6]">
          <div className="mj-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="mj-grid pointer-events-none absolute inset-0" aria-hidden />
          <div className="mj-grain pointer-events-none absolute inset-0" aria-hidden />
          <div className="mj-stripe pointer-events-none absolute inset-x-0 top-0 h-2" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <EngineMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A024] uppercase">
                Small engine repair · Coldwater, MI
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Family-owned repair
                <span className="mt-2 block italic text-[#E4D08A]">for small engines.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EFE8D6]/78">
                M&amp;J Small Engine Repair LLC is family owned and operated in Coldwater. Joshua Paul is the
                owner-operator. The shop has over 20 years of experience and services many engine brands.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-lg text-sm leading-relaxed text-[#EFE8D6]/70">
                Pickup and delivery available.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A024] px-6 text-base font-semibold tracking-tight text-[#1C2118] transition hover:-translate-y-0.5 hover:bg-[#D4B03A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EFE8D6]/30 px-6 text-base font-semibold tracking-tight text-[#EFE8D6] transition hover:-translate-y-0.5 hover:border-[#C4A024] hover:text-[#C4A024]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A024]/35 bg-[#272E22]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A024]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A024] uppercase">Southern Road</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Coldwater shop</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed text-[#EFE8D6]/75">{lead.address}</p> : null}
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE8D6]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A024]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE8D6]/55 uppercase">Owner-operator</dt>
                  <dd className="mt-1">{lead.principal}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE8D6]/55 uppercase">Experience</dt>
                  <dd className="mt-1">Over 20 years of experience</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C2118] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EFE8D6]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="mj-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A7018] uppercase">The work</p>
              <h2 id="mj-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Mowers, tillers, generators, and handheld equipment.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4638]">
                Filter the published shop list. Parts, pickup and delivery are included.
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
                    id={`mj-tab-${tab.id}`}
                    aria-controls="mj-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1C2118] text-[#EFE8D6]" : "border border-[#1C2118]/15 bg-[#F7F2E6] hover:border-[#C4A024]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="mj-panel" role="tabpanel" aria-labelledby={`mj-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C2118]/10 bg-[#F7F2E6] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4A024]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A024]/40 bg-[#EFE8D6] text-[#8A7018] transition group-hover:bg-[#1C2118] group-hover:text-[#C4A024]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4638]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="mj-shop" className="scroll-mt-24 bg-[#1C2118] text-[#EFE8D6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A024] uppercase">The shop</p>
              <h2 id="mj-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Joshua Paul, owner-operator.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#EFE8D6]/78">
                M&amp;J Small Engine Repair LLC is family owned and operated. The shop supplies parts for Briggs &amp;
                Stratton, Kohler, Tecumseh and other brands.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/12 bg-[#272E22] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A024] uppercase">Pickup and delivery</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Available</p>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE8D6]/72">
                  Pickup and delivery available from the Coldwater shop.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#272E22] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A024] uppercase">Engine brands</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Many engine brands</p>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE8D6]/72">
                  Brand names appear here as text only.
                </p>
              </Reveal>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {BRANDS.map((brand, index) => (
                <Reveal
                  key={brand}
                  delay={reduced ? 0 : index * 60}
                  as="li"
                  className="border border-white/10 px-4 py-4 text-sm font-semibold tracking-[0.04em] text-[#EFE8D6]/88"
                >
                  {brand}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="mj-consult" className="bg-[#E2D6B8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A7018] uppercase">Call the shop</p>
              <h2 id="mj-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call M&amp;J Small Engine Repair, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4638]">
                This preview form does not send a request to a server. Call {lead.phone} to reach M&amp;J Small Engine
                Repair LLC directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1C2118] px-5 text-sm font-semibold text-[#EFE8D6]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="mj-contact" className="scroll-mt-24 border-t border-[#1C2118]/10 bg-[#F7F2E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A7018] uppercase">Coldwater, MI</p>
              <h2 id="mj-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address ?? lead.location}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C2118]/10 bg-[#EFE8D6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A7018] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4638]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C2118]/10 bg-[#1C2118] p-6 text-[#EFE8D6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A024] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A024]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#EFE8D6]/65">M&amp;J Small Engine Repair LLC</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2118] text-[#EFE8D6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>M&amp;J Small Engine Repair LLC</p>
            <p className="mt-2 text-sm text-[#EFE8D6]/65">Coldwater, MI · Family owned and operated</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EFE8D6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop preview note" />
    </div>
  )
}

function EngineMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A024]/28" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="118" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="210" cy="210" r="42" stroke="currentColor" strokeWidth="1.4" />
      <path d="M210 92v36M210 292v36M92 210h36M292 210h36" stroke="currentColor" strokeWidth="1.3" />
      <path d="M132 132l26 26M262 262l26 26M288 132l-26 26M158 262l-26 26" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    engine: (
      <>
        <rect x="5" y="8" width="14" height="10" />
        <path d="M9 8V5h6v3M8 18v2M16 18v2" />
      </>
    ),
    mower: (
      <>
        <path d="M4 15h12l3-5H8L4 15Z" />
        <circle cx="8" cy="17.5" r="1.5" />
        <circle cx="15" cy="17.5" r="1.5" />
      </>
    ),
    zero: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M9 12h6" />
      </>
    ),
    tiller: (
      <>
        <path d="M6 18V8h4v10M14 18V6h4v12" />
        <path d="M4 18h16" />
      </>
    ),
    generator: (
      <>
        <rect x="4" y="8" width="16" height="10" />
        <path d="M8 8V6h8v2M12 11v4" />
      </>
    ),
    handheld: (
      <>
        <path d="M8 19V9l4-4 4 4v10" />
        <path d="M8 13h8" />
      </>
    ),
    parts: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 4v3M12 17v3M4 12h3M17 12h3" />
      </>
    ),
    truck: (
      <>
        <path d="M3 15h11V8H3v7Z" />
        <path d="M14 11h4l3 4v0h-7" />
        <circle cx="7" cy="17" r="1.4" />
        <circle cx="17" cy="17" r="1.4" />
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
.mj-page { color-scheme: light; }
.mj-wash {
  background:
    radial-gradient(circle at 82% 8%, rgba(196,160,36,0.18), transparent 30%),
    linear-gradient(180deg, #1C2118 0%, #141810 100%);
}
.mj-grid {
  background-image:
    linear-gradient(rgba(196,160,36,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,160,36,0.07) 1px, transparent 1px);
  background-size: 42px 42px;
}
.mj-stripe {
  background: repeating-linear-gradient(90deg, #C4A024 0 18px, #1C2118 18px 36px);
}
.mj-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
