"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "pest-page"
const TEL = "tel:+18046429737"

const THEME: ConsultTheme = {
  ink: "#141816",
  paper: "#EFE8DC",
  accent: "#C45C26",
  muted: "#4A463C",
  surface: "#F7F1E6",
  field: "#EFE8DC",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "pest", label: "Pest control" },
  { id: "termite", label: "Termites & moisture" },
  { id: "inspect", label: "Inspections" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "General pest control": {
    category: "pest",
    icon: "pest",
    note: "General pest control from Emergency Pest Control, Inc.",
  },
  "Termite treatment": {
    category: "termite",
    icon: "termite",
    note: "Termite treatment.",
  },
  "Termite monitor stations": {
    category: "termite",
    icon: "monitor",
    note: "Termite monitor stations.",
  },
  "Moisture control": {
    category: "termite",
    icon: "moisture",
    note: "Moisture control.",
  },
  "Annual inspections": {
    category: "inspect",
    icon: "annual",
    note: "Annual inspections.",
  },
  "Real estate wood-destroying insect inspections": {
    category: "inspect",
    icon: "wdi",
    note: "Real estate wood-destroying insect inspections. Certified wood-destroying insect inspectors.",
  },
}

type IconName = "pest" | "termite" | "monitor" | "moisture" | "annual" | "wdi"

export function EmergencyPestControlPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "pest" as const, icon: "pest" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EFE8DC] text-[#141816] selection:bg-[#C45C26]/24 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C45C26]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#141816" foreground="#EFE8DC" accent="#C45C26" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C45C26]/25 bg-[#141816]/94 shadow-[0_12px_40px_rgba(12,14,12,0.32)] backdrop-blur-md" : "border-white/10 bg-[#141816]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#EFE8DC] sm:text-[1.25rem]`}>
              Emergency Pest Control
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C45C26] uppercase">Inc. · Hayes, VA · Since 1987</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EFE8DC]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C45C26]">
              Services
            </a>
            <a href="#family" className="transition-colors hover:text-[#C45C26]">
              Family
            </a>
            <a href="#area" className="transition-colors hover:text-[#C45C26]">
              Area
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C45C26]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C45C26]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EFE8DC] uppercase transition hover:border-[#C45C26] hover:bg-[#C45C26]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C45C26] px-3.5 text-[13px] font-semibold tracking-tight text-[#F7F1E6] transition hover:bg-[#D46A32] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#141816] text-[#EFE8DC]">
          <div className="pest-grid pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <InspectMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C45C26] uppercase">
                Pest control · Hayes, VA · Family business since 1987
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Same technicians.
                <span className="mt-2 block italic text-[#E8C4A8]">Since 1987.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EFE8DC]/78">
                Emergency Pest Control, Inc. is a family business since 1987. The company emphasizes sending the same
                technicians to customers.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C45C26] px-6 text-base font-semibold tracking-tight text-[#F7F1E6] transition hover:-translate-y-0.5 hover:bg-[#D46A32]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EFE8DC]/30 px-6 text-base font-semibold tracking-tight text-[#EFE8DC] transition hover:-translate-y-0.5 hover:border-[#C45C26] hover:text-[#C45C26]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C45C26]/35 bg-[#1F2A24]/84 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C45C26]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C45C26] uppercase">Founded 1987</p>
              <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>1987</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE8DC]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C45C26]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE8DC]/55 uppercase">Founders</dt>
                  <dd className="mt-1 leading-relaxed">Rusty and Rhonda Taylor</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE8DC]/55 uppercase">Based in</dt>
                  <dd className="mt-1 leading-relaxed">Hayes, VA</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#141816] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EFE8DC]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="pest-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C26] uppercase">The work</p>
              <h2 id="pest-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Pest control, termites, and inspections.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A463C]">
                Filter the published services. Every item listed here is named for Emergency Pest Control, Inc.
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
                    id={`pest-tab-${tab.id}`}
                    aria-controls="pest-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#141816] text-[#EFE8DC]"
                        : "border border-[#141816]/15 bg-[#F7F1E6] text-[#141816] hover:border-[#C45C26]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="pest-panel"
              role="tabpanel"
              aria-labelledby={`pest-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#141816]/10 bg-[#F7F1E6] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C45C26]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C45C26]/40 bg-[#EFE8DC] text-[#C45C26] transition group-hover:bg-[#141816] group-hover:text-[#C45C26]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A463C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="family" aria-labelledby="pest-family" className="scroll-mt-24 bg-[#141816] text-[#EFE8DC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C26] uppercase">Family business</p>
              <h2 id="pest-family" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Founded by Rusty and Rhonda Taylor.
              </h2>
            </Reveal>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal as="li" className="h-full border border-white/10 bg-[#1F2A24] p-6">
                <p className={`${display} text-4xl text-[#C45C26]`}>1987</p>
                <h3 className={`${display} mt-4 text-2xl tracking-[-0.03em]`}>Founders</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE8DC]/72">
                  Founded in 1987 by Rusty and Rhonda Taylor.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} as="li" className="h-full border border-white/10 bg-[#1F2A24] p-6">
                <p className={`${display} text-4xl text-[#C45C26]`}>2019</p>
                <h3 className={`${display} mt-4 text-2xl tracking-[-0.03em]`}>Rob Donnelly</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE8DC]/72">
                  Joined by their son-in-law Rob Donnelly, who started in 2019.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} as="li" className="h-full border border-white/10 bg-[#1F2A24] p-6">
                <p className={`${display} text-4xl text-[#C45C26]`}>WDI</p>
                <h3 className={`${display} mt-4 text-2xl tracking-[-0.03em]`}>Inspectors</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE8DC]/72">
                  Certified wood-destroying insect inspectors. Member of professional pest control associations.
                </p>
              </Reveal>
            </ol>
          </div>
        </section>

        <section id="area" aria-labelledby="pest-area" className="relative overflow-hidden bg-[#E4D8C6]">
          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C26] uppercase">Service area</p>
              <h2 id="pest-area" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Williamsburg, York County, Gloucester County, and nearby places.
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lead.serviceArea.map((place, index) => (
                <Reveal
                  key={place}
                  delay={reduced ? 0 : index * 60}
                  as="li"
                  className="border border-[#141816]/10 bg-[#F7F1E6] px-5 py-5"
                >
                  <p className={`${display} text-2xl tracking-[-0.03em]`}>{place}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="pest-consult" className="bg-[#EFE8DC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C26] uppercase">Preview note</p>
              <h2 id="pest-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the company, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A463C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Emergency Pest Control,
                Inc.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#141816] px-5 text-sm font-semibold text-[#EFE8DC]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="pest-contact" className="scroll-mt-24 border-t border-[#141816]/10 bg-[#F7F1E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C26] uppercase">Hayes, VA</p>
              <h2 id="pest-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Call Emergency Pest Control.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#141816]/10 bg-[#EFE8DC] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C45C26] uppercase">Location</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>Hayes, VA</p>
                  <p className="mt-4 text-sm text-[#4A463C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#141816]/10 bg-[#141816] p-6 text-[#EFE8DC]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C45C26] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C45C26]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#141816] text-[#EFE8DC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Emergency Pest Control, Inc.</p>
            <p className="mt-2 text-sm text-[#EFE8DC]/65">Hayes, VA · Family business since 1987</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EFE8DC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Pest control preview note" />
    </div>
  )
}

function InspectMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <rect x="48" y="48" width="144" height="144" stroke="#C45C26" strokeWidth="1.3" opacity="0.45" />
      <circle cx="120" cy="120" r="42" stroke="#E8C4A8" strokeWidth="1.3" opacity="0.55" />
      <path d="M120 92v56M92 120h56" stroke="#C45C26" strokeWidth="1.2" opacity="0.55" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    pest: <path d="M12 7a5 5 0 0 1 5 5v5H7v-5a5 5 0 0 1 5-5ZM8 17h8" />,
    termite: <path d="M7 16c2-6 8-6 10 0M9 10h6M12 7v3" />,
    monitor: <path d="M8 6h8v12H8zM10 10h4M10 14h4" />,
    moisture: <path d="M12 5c4 5 6 8 6 11a6 6 0 1 1-12 0c0-3 2-6 6-11Z" />,
    annual: <path d="M7 6h10v12H7zM7 10h10M10 6V4M14 6V4" />,
    wdi: <path d="M5 18 12 6l7 12H5Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.pest-page { color-scheme: light; }
.pest-grid {
  background:
    radial-gradient(circle at 82% 14%, rgba(196,92,38,0.2), transparent 28%),
    radial-gradient(circle at 12% 82%, rgba(31,42,36,0.4), transparent 34%),
    linear-gradient(rgba(196,92,38,0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,92,38,0.06) 1px, transparent 1px),
    linear-gradient(180deg, #141816 0%, #101412 100%);
  background-size: auto, auto, 42px 42px, 42px 42px, auto;
}
`
