"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "yacht-page"
const TEL = "tel:+18044385563"

const THEME: ConsultTheme = {
  ink: "#0C2430",
  paper: "#E7F0F2",
  accent: "#C4A46A",
  muted: "#3D5560",
  surface: "#F4F8F8",
  field: "#E7F0F2",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All yard work" },
  { id: "yard", label: "Yard & storage" },
  { id: "mech", label: "Mechanical" },
  { id: "craft", label: "Hull & finish" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Boat maintenance and repair": {
    category: "yard",
    icon: "hull",
    note: "Boat maintenance and repair at the Irvington yard.",
  },
  "Engine service": {
    category: "mech",
    icon: "engine",
    note: "Engine service. The yard is an authorized dealer for Yanmar, Westerbeke, Volvo-Penta and other marine brands.",
  },
  "Fiberglass and carpentry": {
    category: "craft",
    icon: "glass",
    note: "Fiberglass and carpentry on boats at the 2.5-acre Carters Creek facility.",
  },
  "Marine painting and brightwork": {
    category: "craft",
    icon: "paint",
    note: "Marine painting and brightwork.",
  },
  "Electrical systems": {
    category: "mech",
    icon: "spark",
    note: "Electrical systems work, following American Boat and Yacht Council guidelines.",
  },
  "Boat storage and winterizing": {
    category: "yard",
    icon: "storage",
    note: "Boat storage and winterizing, including the heated storage building. The yard winterizes, stores and recommissions 85-100 boats annually.",
  },
  "Short-range towing": {
    category: "yard",
    icon: "tow",
    note: "Short-range towing from the Carters Creek yard.",
  },
}

type IconName = "hull" | "engine" | "glass" | "paint" | "spark" | "storage" | "tow"

export function CustomYachtServiceIrvingtonPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "yard" as const, icon: "hull" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E7F0F2] text-[#0C2430] selection:bg-[#C4A46A]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A46A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#0C2430" foreground="#E7F0F2" accent="#C4A46A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A46A]/25 bg-[#0C2430]/94 shadow-[0_12px_40px_rgba(8,20,28,0.34)] backdrop-blur-md" : "border-white/10 bg-[#0C2430]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#E7F0F2] sm:text-[1.3rem]`}>
              Custom Yacht Service
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Carters Creek · Irvington</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E7F0F2]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4A46A]">
              Yard work
            </a>
            <a href="#facility" className="transition-colors hover:text-[#C4A46A]">
              Facility
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A46A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A46A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E7F0F2] uppercase transition hover:border-[#C4A46A] hover:bg-[#C4A46A]/10"
            >
              Note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A46A] px-3.5 text-[13px] font-semibold tracking-tight text-[#0C2430] transition hover:bg-[#D4B67A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#0C2430] text-[#E7F0F2]">
          <div className="yacht-water pointer-events-none absolute inset-0" aria-hidden />
          <div className="yacht-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-10 -right-12 hidden h-[32rem] w-[32rem] will-change-transform md:block"
            aria-hidden
          >
            <ChartMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A46A] uppercase">
                Boat yard & yacht repair · Irvington, VA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8.4vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                On Carters Creek,
                <span className="mt-1 block italic text-[#C4A46A]">along the Rappahannock.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#E7F0F2]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#E7F0F2]/72">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A46A] px-6 text-base font-semibold tracking-tight text-[#0C2430] transition hover:-translate-y-0.5 hover:bg-[#D4B67A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E7F0F2]/30 px-6 text-base font-semibold tracking-tight text-[#E7F0F2] transition hover:-translate-y-0.5 hover:border-[#C4A46A] hover:text-[#C4A46A]"
                >
                  Prepare a yard note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A46A]/40 bg-[#123240]/84 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A46A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">President</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.principal}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#E7F0F2]/72">
                Started at the yard as a mechanic&apos;s helper in 1993 and bought it from founder Lester Potter in 2011.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E7F0F2]/55 uppercase">Yard</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E7F0F2]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#C4A46A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#0C2430] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E7F0F2]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section className="bg-[#1A4A58] text-[#E7F0F2]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Yard hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="yacht-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1A4A58] uppercase">The yard</p>
              <h2 id="yacht-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Maintenance, engines, hull work, storage, and short-range towing.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3D5560]">
                Filter the published list. Every service named here is part of Custom Yacht Service&apos;s verified work.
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
                    id={`yacht-tab-${tab.id}`}
                    aria-controls="yacht-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#0C2430] text-[#E7F0F2]"
                        : "border border-[#0C2430]/15 bg-[#F4F8F8] text-[#0C2430] hover:border-[#C4A46A] hover:text-[#1A4A58]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="yacht-panel" role="tabpanel" aria-labelledby={`yacht-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#0C2430]/10 bg-[#F4F8F8] p-5 shadow-[0_10px_30px_rgba(12,36,48,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A46A]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4A46A]/40 bg-[#E7F0F2] text-[#1A4A58] transition group-hover:bg-[#0C2430] group-hover:text-[#C4A46A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#1A4A58] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3D5560]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="facility" aria-labelledby="yacht-facility" className="scroll-mt-24 bg-[#0C2430] text-[#E7F0F2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A46A] uppercase">The facility</p>
              <h2 id="yacht-facility" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                A 2.5-acre yard with a 50-ton travel lift.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#123240] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>50-ton lift</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E7F0F2]/72">50-ton travel lift and marine forklift.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#123240] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Heated storage</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E7F0F2]/72">
                  Heated storage building. Winterizes, stores and recommissions 85-100 boats annually.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#123240] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>ABYC guidelines</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E7F0F2]/72">Follows American Boat and Yacht Council guidelines.</p>
              </Reveal>
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#E7F0F2]/70">
                Authorized dealer for Yanmar, Westerbeke, Volvo-Penta and other marine brands. Serving {lead.serviceArea.join(" · ")}.
              </p>
            </Reveal>
            <ol className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal as="li" className="border border-white/10 p-6">
                <p className={`${display} text-4xl text-[#C4A46A]`}>1993</p>
                <h3 className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Mechanic&apos;s helper</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E7F0F2]/72">John Friday started at the yard as a mechanic&apos;s helper in 1993.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} as="li" className="border border-white/10 p-6">
                <p className={`${display} text-4xl text-[#C4A46A]`}>2011</p>
                <h3 className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Bought the yard</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E7F0F2]/72">
                  He bought the yard from founder Lester Potter in 2011 and is president of Custom Yacht Service.
                </p>
              </Reveal>
            </ol>
          </div>
        </section>

        <section aria-labelledby="yacht-consult" className="bg-[#D5E4E6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1A4A58] uppercase">Call the yard</p>
              <h2 id="yacht-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Custom Yacht Service, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3D5560]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the yard number to speak
                with Custom Yacht Service directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#0C2430] px-5 text-sm font-semibold text-[#E7F0F2]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#0C2430]/20 px-5 text-sm font-semibold"
                >
                  Open yard drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="yacht-contact" className="scroll-mt-24 border-t border-[#0C2430]/10 bg-[#F4F8F8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1A4A58] uppercase">Irvington, VA</p>
              <h2 id="yacht-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                96 Seafood Lane, on Carters Creek.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#0C2430]/10 bg-[#E7F0F2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1A4A58] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3D5560]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#0C2430]/10 bg-[#0C2430] p-6 text-[#E7F0F2]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A46A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4A46A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm text-[#E7F0F2]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0C2430] text-[#E7F0F2]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Custom Yacht Service</p>
            <p className="mt-2 text-sm text-[#E7F0F2]/65">Irvington, VA · President John Friday</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E7F0F2]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Yard note" />
    </div>
  )
}

function ChartMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A46A]/28" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="150" stroke="currentColor" strokeWidth="1" />
      <circle cx="210" cy="210" r="92" stroke="currentColor" strokeWidth="1" />
      <path d="M60 210h300M210 60v300" stroke="currentColor" strokeWidth="1" />
      <path d="M118 268c28-62 70-92 92-92s64 30 92 92" stroke="currentColor" strokeWidth="2" />
      <path d="M150 268h120" stroke="currentColor" strokeWidth="2" />
      <path d="M210 176v92" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    hull: <path d="M4 15c4 4 12 4 16 0M6 15 12 6l6 9" />,
    engine: <path d="M7 9h10v8H7zM10 9V6h4v3M9 17v2h6v-2" />,
    glass: <path d="M5 18 12 5l7 13H5Zm7-13v13" />,
    paint: <path d="M6 16c0-4 12-4 12 0v2H6v-2Zm6-10v6" />,
    spark: <path d="M13 3 6 13h6l-1 8 7-10h-6l1-8Z" />,
    storage: <path d="M4 10 12 5l8 5v9H4v-9Zm4 9v-5h8v5" />,
    tow: <path d="M4 16h10l4-5h2v5M7 16a2 2 0 1 0 0 .1M16 16a2 2 0 1 0 0 .1" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.yacht-page { color-scheme: light; }
.yacht-water {
  background:
    radial-gradient(circle at 16% 18%, rgba(196,164,106,0.22), transparent 34%),
    linear-gradient(180deg, #0C2430 0%, #123240 58%, #1A4A58 100%);
}
.yacht-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
