"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "hennepin-page"
const TEL = "tel:+17634796395"

const THEME: ConsultTheme = {
  ink: "#16181C",
  paper: "#EDEAE3",
  accent: "#C9A227",
  muted: "#4A4E54",
  surface: "#F6F3EC",
  field: "#EDEAE3",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All shop work" },
  { id: "repair", label: "Repair" },
  { id: "tires", label: "Tires" },
  { id: "shop", label: "Parts & extras" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Auto repair": {
    category: "repair",
    icon: "repair",
    note: "Auto repair at West Hennepin Auto & Tire in Rockford.",
  },
  "Auto maintenance": {
    category: "repair",
    icon: "maint",
    note: "Auto maintenance from the Rockford shop.",
  },
  "Oil changes": {
    category: "repair",
    icon: "oil",
    note: "Oil changes at West Hennepin Auto & Tire.",
  },
  Tires: {
    category: "tires",
    icon: "tire",
    note: "Tires from the Rockford shop.",
  },
  "ATV and UTV tires": {
    category: "tires",
    icon: "atv",
    note: "ATV and UTV tires.",
  },
  "NAPA auto parts": {
    category: "shop",
    icon: "parts",
    note: "NAPA auto parts. West Hennepin Auto & Tire is a NAPA AutoCare Center.",
  },
  "Loaner cars": {
    category: "shop",
    icon: "loaner",
    note: "Loaner cars from the Rockford shop.",
  },
  "Local shuttle service": {
    category: "shop",
    icon: "shuttle",
    note: "Local shuttle service.",
  },
}

type IconName = "repair" | "maint" | "oil" | "tire" | "atv" | "parts" | "loaner" | "shuttle"

export function WestHennepinAutoTirePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "repair" as const, icon: "repair" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EDEAE3] text-[#16181C] selection:bg-[#C9A227]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C9A227]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#16181C" foreground="#EDEAE3" accent="#C9A227" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-white/10 bg-[#16181C]/94 shadow-[0_12px_40px_rgba(10,10,12,0.32)] backdrop-blur-md" : "border-white/10 bg-[#16181C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#EDEAE3] sm:text-[1.3rem]`}>West Hennepin</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C9A227] uppercase">Auto & Tire · Rockford</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EDEAE3]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C9A227]">
              Shop
            </a>
            <a href="#area" className="transition-colors hover:text-[#C9A227]">
              Area
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C9A227]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C9A227]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EDEAE3] uppercase transition hover:border-[#C9A227] hover:bg-[#C9A227]/10"
            >
              Preview form
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#C9A227] px-3.5 text-[13px] font-semibold text-[#16181C] transition hover:bg-[#D8B43A] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#16181C] text-[#EDEAE3]">
          <div className="hennepin-tread pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-4 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <TireMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.22em] text-[#C9A227] uppercase">
                Auto repair & tires · Rockford, MN · Since 1990
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Repair, tires,
                <span className="mt-1 block italic text-[#D8D4CA]">loaner cars, and a local shuttle.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EDEAE3]/78">{lead.tagline}</p>
              {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#EDEAE3]/68">{lead.established}</p> : null}
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm text-[#C9A227]">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C9A227] px-6 text-base font-semibold text-[#16181C] transition hover:-translate-y-0.5 hover:bg-[#D8B43A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EDEAE3]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#C9A227] hover:text-[#C9A227]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#C9A227]/35 bg-[#1E2126]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C9A227]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A227] uppercase">69th Ave North</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>7555</p>
              <p className="mt-2 text-sm leading-relaxed text-[#EDEAE3]/75">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDEAE3]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C9A227]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDEAE3]/55 uppercase">Shop</dt>
                  <dd className="mt-1">NAPA AutoCare Center · ASE certified technicians</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#16181C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EDEAE3]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="hennepin-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A12] uppercase">The shop</p>
              <h2 id="hennepin-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Full-service automotive repair and tires.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`hennepin-tab-${tab.id}`}
                    aria-controls="hennepin-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#16181C] text-[#EDEAE3]" : "border border-[#16181C]/15 bg-[#F6F3EC] hover:border-[#C9A227]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="hennepin-panel"
              role="tabpanel"
              aria-labelledby={`hennepin-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#16181C]/10 bg-[#F6F3EC] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C9A227]/55"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C9A227]/45 text-[#8A6A12]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4E54]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="area" aria-labelledby="hennepin-area" className="scroll-mt-24 bg-[#16181C] text-[#EDEAE3]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9A227] uppercase">Service area</p>
              <h2 id="hennepin-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Rockford and nearby towns.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#EDEAE3]/72">
                Loaner cars and local shuttle. Serving the area since 1990.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lead.serviceArea.map((area, index) => (
                <Reveal key={area} delay={reduced ? 0 : index * 50} as="li" className="border border-white/10 bg-[#1E2126] px-4 py-3 text-sm">
                  {area}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="hennepin-consult" className="bg-[#DDD8CC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A12] uppercase">Call the shop</p>
              <h2 id="hennepin-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call West Hennepin, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4E54]">
                This preview form does not send a request to a server. Call {lead.phone} to reach West Hennepin Auto & Tire directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#16181C] px-5 text-sm font-semibold text-[#EDEAE3]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="hennepin-contact" className="scroll-mt-24 border-t border-[#16181C]/10 bg-[#F6F3EC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A12] uppercase">Rockford, MN</p>
              <h2 id="hennepin-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                7555 69th Ave North.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#4A4E54]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#16181C]/10 bg-[#EDEAE3] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A12] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A4E54]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#16181C]/10 bg-[#16181C] p-6 text-[#EDEAE3]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A227] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C9A227]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#EDEAE3]/65">West Hennepin Auto & Tire</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#16181C] text-[#EDEAE3]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>West Hennepin Auto & Tire</p>
            <p className="mt-2 text-sm text-[#EDEAE3]/65">Rockford, MN · Serving the area since 1990</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EDEAE3]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop preview note" />
    </div>
  )
}

function TireMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C9A227]/28" fill="none" aria-hidden>
      <circle cx="120" cy="120" r="78" stroke="currentColor" strokeWidth="10" />
      <circle cx="120" cy="120" r="38" stroke="currentColor" strokeWidth="2" />
      <path d="M120 42v28M120 170v28M42 120h28M170 120h28" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    repair: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
    maint: (
      <>
        <path d="M8 16h8M10 16V9h4v7M12 9V6" />
      </>
    ),
    oil: (
      <>
        <path d="M8 7h8l2 5v7H6v-7z" />
        <path d="M10 7V5h4v2" />
      </>
    ),
    tire: (
      <>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    atv: (
      <>
        <circle cx="7" cy="16" r="2.4" />
        <circle cx="17" cy="16" r="2.4" />
        <path d="M5 14h10l3-5H9L7 12" />
      </>
    ),
    parts: (
      <>
        <rect x="5" y="7" width="14" height="11" />
        <path d="M9 7V5h6v2" />
      </>
    ),
    loaner: (
      <>
        <path d="M4 14h16l-2-5H6z" />
        <circle cx="8" cy="16.5" r="1.5" />
        <circle cx="16" cy="16.5" r="1.5" />
      </>
    ),
    shuttle: (
      <>
        <path d="M4 15V9h12l4 4v2H4z" />
        <circle cx="8" cy="16.5" r="1.4" />
        <circle cx="16" cy="16.5" r="1.4" />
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
.hennepin-page { color-scheme: light; }
.hennepin-tread {
  background:
    radial-gradient(circle at 84% 12%, rgba(201,162,39,0.16), transparent 28%),
    repeating-linear-gradient(90deg, rgba(216,212,202,0.05) 0 1px, transparent 1px 12px),
    linear-gradient(180deg, #16181C 0%, #101214 100%);
}
`
