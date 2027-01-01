"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "wilcox-page"
const TEL = "tel:+17035509162"

const THEME: ConsultTheme = {
  ink: "#1A1C1E",
  paper: "#E8E4DC",
  accent: "#C56A12",
  muted: "#4A4E52",
  surface: "#F4F1EA",
  field: "#E8E4DC",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "seal", label: "Sealants" },
  { id: "masonry", label: "Masonry & decks" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Commercial caulking and sealants": {
    category: "seal",
    icon: "bead",
    note: "Commercial caulking and sealants for the Washington, DC metropolitan area.",
  },
  "Expanding foam sealants": {
    category: "seal",
    icon: "foam",
    note: "Expanding foam sealants, listed among the commercial work.",
  },
  "Penetrating sealers": {
    category: "seal",
    icon: "drop",
    note: "Penetrating sealers from Wilcox Caulking Corporation.",
  },
  "Tuck pointing": {
    category: "masonry",
    icon: "joint",
    note: "Tuck pointing as part of the commercial caulking and waterproofing work.",
  },
  "Small waterproofing jobs": {
    category: "masonry",
    icon: "water",
    note: "Small waterproofing jobs.",
  },
  "Compression seal systems": {
    category: "seal",
    icon: "compress",
    note: "Compression seal systems.",
  },
  "Fire-rated sealants": {
    category: "seal",
    icon: "fire",
    note: "Fire-rated sealants.",
  },
  "Pedestrian and vehicular deck coatings": {
    category: "masonry",
    icon: "deck",
    note: "Pedestrian and vehicular deck coatings.",
  },
}

type IconName = "bead" | "foam" | "drop" | "joint" | "water" | "compress" | "fire" | "deck"

const LANDMARKS = [
  "Control tower at Dulles Airport",
  "Air Force Memorial in Arlington",
  "FDIC building",
] as const

const BRANDS = ["Sika", "Tremco", "Dow Corning", "Hilti"] as const

export function WilcoxCaulkingCorporationPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "seal" as const, icon: "bead" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8E4DC] text-[#1A1C1E] selection:bg-[#C56A12]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C56A12]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1C1E" foreground="#E8E4DC" accent="#C56A12" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C56A12]/30 bg-[#1A1C1E]/94 shadow-[0_12px_40px_rgba(12,12,14,0.32)] backdrop-blur-md"
            : "border-white/10 bg-[#1A1C1E]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E8E4DC] sm:text-[1.35rem]`}>
              Wilcox Caulking
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E0A15A] uppercase">Corporation · Since 1964</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8E4DC]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#E0A15A]">
              Work
            </a>
            <a href="#family" className="transition-colors hover:text-[#E0A15A]">
              Family
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E0A15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E0A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8E4DC] uppercase transition hover:border-[#E0A15A] hover:bg-[#E0A15A]/10"
            >
              Estimate note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C56A12] px-3.5 text-[13px] font-semibold tracking-tight text-[#F7F1E6] transition hover:bg-[#D67A1C] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1C1E] text-[#E8E4DC]">
          <div className="wilcox-steel pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 -right-6 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <JointMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E0A15A] uppercase">
                Commercial caulking & waterproofing · Lorton, VA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-2xl text-[clamp(2.8rem,8.6vw,5.8rem)] leading-[0.9] tracking-[-0.05em]`}>
                Family-run
                <span className="mt-2 block italic text-[#E0A15A]">since 1964.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#E8E4DC]/78">
                Wilcox Caulking Corporation is a family business founded by Willard Wilcox in 1964. His sons James,
                President, and Rick have run it since 1998. The work is commercial caulking and waterproofing for the
                Washington, DC metropolitan area.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.08em] text-[#E0A15A]">Call for estimates</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C56A12] px-6 text-base font-semibold tracking-tight text-[#F7F1E6] transition hover:-translate-y-0.5 hover:bg-[#D67A1C]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E8E4DC]/30 px-6 text-base font-semibold tracking-tight transition hover:-translate-y-0.5 hover:border-[#E0A15A] hover:text-[#E0A15A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C56A12]/40 bg-[#24272A]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C56A12]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0A15A] uppercase">Lorton</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Giles Run</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8E4DC]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8E4DC]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#E0A15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8E4DC]/55 uppercase">Estimates</dt>
                  <dd className="mt-1">Call for estimates</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1C1E] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.03em] text-[#E8E4DC]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="family" aria-labelledby="wilcox-family" className="scroll-mt-24 bg-[#C56A12] text-[#F7F1E6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F7F1E6]/75 uppercase">1964</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>Founded by Willard Wilcox.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F7F1E6]/75 uppercase">Since 1998</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>Run by his sons James, President, and Rick.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 140}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F7F1E6]/75 uppercase">Credentials</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>Licensed, insured and bondable.</p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="wilcox-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A10] uppercase">The work</p>
              <h2 id="wilcox-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Sealants, tuck pointing, waterproofing, and deck coatings.
              </h2>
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
                    id={`wilcox-tab-${tab.id}`}
                    aria-controls="wilcox-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1A1C1E] text-[#E8E4DC]"
                        : "border border-[#1A1C1E]/15 bg-[#F4F1EA] hover:border-[#C56A12]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="wilcox-panel" role="tabpanel" aria-labelledby={`wilcox-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="group h-full border border-[#1A1C1E]/10 bg-[#F4F1EA] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C56A12]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C56A12]/40 bg-[#E8E4DC] text-[#8A4A10] transition group-hover:bg-[#1A1C1E] group-hover:text-[#E0A15A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4E52]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="wilcox-landmarks" className="bg-[#1A1C1E] text-[#E8E4DC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E0A15A] uppercase">Landmark projects</p>
              <h2 id="wilcox-landmarks" className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Dulles Airport control tower, the Air Force Memorial, and the FDIC building.
              </h2>
            </Reveal>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {LANDMARKS.map((item, index) => (
                <Reveal key={item} delay={reduced ? 0 : index * 80} as="li" className="border border-white/10 bg-[#24272A] p-6">
                  <p className={`${display} text-4xl text-[#E0A15A]`}>{String(index + 1).padStart(2, "0")}</p>
                  <p className={`${display} mt-4 text-2xl leading-snug tracking-[-0.03em]`}>{item}</p>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E0A15A] uppercase">Certified installer</p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#E8E4DC]/78">
                Certified installer for sealant makers such as {BRANDS.join(", ")}. Names shown as text only.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {BRANDS.map((brand) => (
                  <li key={brand} className="border border-white/15 px-3 py-2 text-sm tracking-[0.08em] uppercase">
                    {brand}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="wilcox-consult" className="bg-[#DDD7CC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A10] uppercase">Call for estimates</p>
              <h2 id="wilcox-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Wilcox Caulking, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4E52]">
                This preview form does not send a request to a server. Call {lead.phone} for estimates. Hours are not
                listed here.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#1A1C1E] px-5 text-sm font-semibold text-[#E8E4DC]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="wilcox-contact" className="scroll-mt-24 border-t border-[#1A1C1E]/10 bg-[#F4F1EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A10] uppercase">Lorton, VA</p>
              <h2 id="wilcox-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-3 text-sm text-[#4A4E52]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A1C1E]/10 bg-[#E8E4DC] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A4A10] uppercase">Estimates</p>
                  <p className={`${display} mt-3 text-2xl`}>Call for estimates</p>
                  <p className="mt-4 text-sm text-[#4A4E52]">Washington, DC metropolitan area</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1C1E]/10 bg-[#1A1C1E] p-6 text-[#E8E4DC]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0A15A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E0A15A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1C1E] text-[#E8E4DC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Wilcox Caulking Corporation</p>
            <p className="mt-2 text-sm text-[#E8E4DC]/65">Lorton, VA · Family-run since 1964</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8E4DC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Estimate note" />
    </div>
  )
}

function JointMark() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" aria-hidden>
      <rect x="70" y="70" width="260" height="260" stroke="#E0A15A" strokeWidth="1.2" opacity="0.3" />
      <path d="M70 200h260M200 70v260" stroke="#C56A12" strokeWidth="1.4" opacity="0.4" />
      <path d="M118 118h164v164H118z" stroke="#E0A15A" strokeWidth="1.1" opacity="0.28" />
      <path d="M150 200c20-28 80-28 100 0" stroke="#E0A15A" strokeWidth="2" opacity="0.45" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    bead: <path d="M4 14c4-6 12-6 16 0M6 17h12" />,
    foam: (
      <>
        <circle cx="9" cy="12" r="3" />
        <circle cx="15" cy="10" r="2.4" />
        <circle cx="14" cy="15" r="2.2" />
      </>
    ),
    drop: <path d="M12 4c4 6 6 8.5 6 11a6 6 0 1 1-12 0c0-2.5 2-5 6-11Z" />,
    joint: <path d="M5 8h14M5 12h14M5 16h14" />,
    water: <path d="M12 5c3.5 5 5 7 5 9.2A5 5 0 1 1 7 14.2C7 12 8.5 10 12 5Z" />,
    compress: <path d="M6 8h12v8H6zM9 8V6h6v2M9 16v2h6v-2" />,
    fire: <path d="M12 20c4 0 6-3 6-6 0-4-4-6-4-10-3 3-6 5-6 10 0 3 2 6 4 6Z" />,
    deck: <path d="M4 16h16M6 16V9h12v7M8 9V7h8v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.wilcox-page { color-scheme: light; }
.wilcox-steel {
  background:
    radial-gradient(circle at 18% 12%, rgba(197,106,18,0.2), transparent 32%),
    repeating-linear-gradient(0deg, rgba(224,161,90,0.05) 0 1px, transparent 1px 22px),
    linear-gradient(180deg, #1A1C1E 0%, #24272A 100%);
}
`
