"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "ditchley-page"
const TEL = "tel:+18044353851"

const THEME: ConsultTheme = {
  ink: "#24301C",
  paper: "#F3EBD8",
  accent: "#8C3B2A",
  muted: "#4E5A40",
  surface: "#FBF6EA",
  field: "#F3EBD8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "The estate" },
  { id: "orchard", label: "Cider & farm" },
  { id: "gather", label: "Events & programs" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Hard apple cider": {
    category: "orchard",
    icon: "cider",
    note: "Hard apple cider made from estate-grown apples. Product orders remain available year-round.",
  },
  "Pork, beef and poultry products": {
    category: "orchard",
    icon: "farm",
    note: "Pork, beef and poultry products from the working farm. Product orders continue through the winter.",
  },
  "Private events": {
    category: "gather",
    icon: "event",
    note: "Private functions are available throughout the year, including while the estate is closed to the public.",
  },
  "Educational programs": {
    category: "gather",
    icon: "learn",
    note: "Educational programs on the historic estate. Call for current scheduling while the grounds are closed to walk-ins.",
  },
}

type IconName = "cider" | "farm" | "event" | "learn"

export function DitchleyCiderWorksKilmarnockPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "orchard" as const, icon: "cider" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EBD8] text-[#24301C] selection:bg-[#C4A15A]/35 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A15A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#24301C" foreground="#F3EBD8" accent="#C4A15A" />

      <div className="bg-[#8C3B2A] text-[#F8F1E4]" role="status">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-[12px] font-semibold tracking-[0.16em] uppercase">Closed to the public for the winter</p>
          <p className="text-sm leading-relaxed text-[#F8F1E4]/88">
            Expected to reopen in late March. Private functions and product orders continue year-round.
          </p>
        </div>
      </div>

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A15A]/25 bg-[#24301C]/94 shadow-[0_12px_40px_rgba(20,28,16,0.34)] backdrop-blur-md" : "border-white/10 bg-[#24301C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="inline-flex min-h-11 min-w-0 flex-col justify-center">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3EBD8] sm:text-[1.35rem]`}>
              Ditchley Cider Works
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Kilmarnock · Northern Neck</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EBD8]/78 lg:flex" aria-label="Preview sections">
            <a href="#season" className="transition-colors hover:text-[#C4A15A]">
              Season
            </a>
            <a href="#estate" className="transition-colors hover:text-[#C4A15A]">
              Estate
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EBD8] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#8C3B2A] px-3.5 text-[13px] font-semibold text-[#F8F1E4] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#24301C] text-[#F3EBD8]">
          <div className="ditchley-orchard pointer-events-none absolute inset-0" aria-hidden />
          <div className="ditchley-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-4 -right-10 hidden h-[26rem] w-[26rem] will-change-transform md:block"
            aria-hidden
          >
            <OrchardMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A15A] uppercase">
                Cidery, farm & event venue · Kilmarnock, VA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.6rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Closed to the public
                <span className="mt-1 block italic text-[#C4A15A]">until late March.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EBD8]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#F3EBD8]/72">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#8C3B2A] px-6 text-base font-semibold tracking-tight text-[#F8F1E4] transition hover:-translate-y-0.5 hover:bg-[#A04836]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EBD8]/30 px-6 text-base font-semibold tracking-tight text-[#F3EBD8] transition hover:-translate-y-0.5 hover:border-[#C4A15A] hover:text-[#C4A15A]"
                >
                  Prepare an estate note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A15A]/40 bg-[#2E3C24]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A15A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Winter status</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Not open for walk-ins</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F3EBD8]/72">
                The estate is closed to the public for the winter and is expected to reopen in late March. Private functions
                and product orders remain available.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EBD8]/55 uppercase">Estate</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EBD8]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#C4A15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#24301C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EBD8]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="season" className="scroll-mt-24 bg-[#8C3B2A] text-[#F8F1E4]">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F8F1E4]/80 uppercase">Seasonal status</p>
              <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>
                Closed to the public for the winter. Expected to reopen in late March.
              </p>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#F8F1E4]/86">
                Private functions are available year-round. Product orders for hard apple cider and farm products continue
                while the grounds are closed to walk-in visitors.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="estate" aria-labelledby="ditchley-estate" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C3B2A] uppercase">Published work of the estate</p>
              <h2 id="ditchley-estate" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Cider, livestock, private events, and educational programs.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4E5A40]">
                Filter the published list. These are the offerings named for Ditchley Cider Works. No cider names or tasting
                notes are listed here.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Estate categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`ditchley-tab-${tab.id}`}
                    aria-controls="ditchley-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#24301C] text-[#F3EBD8]"
                        : "border border-[#24301C]/15 bg-[#FBF6EA] text-[#24301C] hover:border-[#8C3B2A] hover:text-[#8C3B2A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="ditchley-panel" role="tabpanel" aria-labelledby={`ditchley-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#24301C]/10 bg-[#FBF6EA] p-5 shadow-[0_10px_30px_rgba(36,48,28,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#8C3B2A]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#8C3B2A]/40 bg-[#F3EBD8] text-[#8C3B2A] transition group-hover:bg-[#24301C] group-hover:text-[#C4A15A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8C3B2A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E5A40]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="ditchley-history" className="bg-[#24301C] text-[#F3EBD8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A15A] uppercase">The estate</p>
              <h2 id="ditchley-history" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                A veteran-owned cidery on a colonial-era estate.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#2E3C24] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>2014</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBD8]/72">
                  Cathy Calhoun and Paul Grosklags bought the historic property.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#2E3C24] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Fall 2018</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBD8]/72">Ditchley Cider Works opened on the estate.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#2E3C24] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Working farm</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBD8]/72">
                  They grow apples for hard cider, raise livestock, host private events and run educational programs. The
                  historic estate is under a conservation easement.
                </p>
              </Reveal>
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#F3EBD8]/70">Serving {lead.serviceArea.join(" · ")}.</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="ditchley-consult" className="bg-[#E4D7BE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C3B2A] uppercase">Call the estate</p>
              <h2 id="ditchley-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call about private functions or product orders.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4E5A40]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the estate number.
                The grounds are closed to the public for the winter.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#24301C] px-5 text-sm font-semibold text-[#F3EBD8]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#24301C]/20 px-5 text-sm font-semibold"
                >
                  Open estate drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="ditchley-contact" className="scroll-mt-24 border-t border-[#24301C]/10 bg-[#FBF6EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C3B2A] uppercase">Kilmarnock, VA</p>
              <h2 id="ditchley-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                1571 Ditchley Road.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#24301C]/10 bg-[#F3EBD8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8C3B2A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4E5A40]">Closed to the public for the winter. Private functions remain available.</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#24301C]/10 bg-[#24301C] p-6 text-[#F3EBD8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4A15A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm text-[#F3EBD8]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#24301C] text-[#F3EBD8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Ditchley Cider Works</p>
            <p className="mt-2 text-sm text-[#F3EBD8]/65">Kilmarnock, VA · Closed to the public until late March</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EBD8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Estate note" />
    </div>
  )
}

function OrchardMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A15A]/28" fill="none" aria-hidden>
      <path d="M70 300c40-90 90-140 140-140s100 50 140 140" stroke="currentColor" strokeWidth="1.4" />
      <path d="M120 300c28-70 62-108 90-108s62 38 90 108" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="210" cy="148" r="28" stroke="currentColor" strokeWidth="1.6" />
      <path d="M210 120v-18M198 112c8-10 20-10 26 0" stroke="currentColor" strokeWidth="1.4" />
      <path d="M86 318h248" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cider: (
      <>
        <path d="M9 4h6v4l2 3v9H7v-9l2-3V4Z" />
        <path d="M9 8h6" />
      </>
    ),
    farm: (
      <>
        <path d="M4 18h16" />
        <path d="M6 18V10l6-5 6 5v8" />
      </>
    ),
    event: (
      <>
        <path d="M5 19V9l7-4 7 4v10" />
        <path d="M9 19v-6h6v6" />
      </>
    ),
    learn: (
      <>
        <path d="M4 8h16v10H4z" />
        <path d="M8 8V6h8v2" />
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
.ditchley-page { color-scheme: light; }
.ditchley-orchard {
  background:
    radial-gradient(circle at 16% 18%, rgba(196,161,90,0.22), transparent 34%),
    linear-gradient(180deg, #24301C 0%, #2E3C24 100%);
}
.ditchley-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
