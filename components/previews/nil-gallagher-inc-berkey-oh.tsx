"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "gallagher-page"
const TEL = "tel:+14196442174"

const THEME: ConsultTheme = {
  ink: "#1C2418",
  paper: "#EFE8D6",
  accent: "#4F6B3A",
  muted: "#3E4636",
  surface: "#F7F2E6",
  field: "#EFE8D6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "design", label: "Design & plants" },
  { id: "build", label: "Stone, water & light" },
  { id: "care", label: "Maintenance" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Landscape design": {
    category: "design",
    icon: "design",
    note: "Landscape design from Nil Gallagher, Inc. Nil Gallagher is President and Designer.",
  },
  "Plant installation": {
    category: "design",
    icon: "plant",
    note: "Plant installation for residential and commercial landscapes.",
  },
  "Stone walls and patios": {
    category: "build",
    icon: "stone",
    note: "Stone walls and patios, designed and installed by the Berkey company.",
  },
  Irrigation: {
    category: "build",
    icon: "water",
    note: "Irrigation as part of the full-service landscape work.",
  },
  "Water features": {
    category: "build",
    icon: "feature",
    note: "Water features for residential and commercial projects.",
  },
  "Landscape maintenance": {
    category: "care",
    icon: "care",
    note: "Landscape maintenance from the Northwest Ohio company.",
  },
  "Outdoor lighting": {
    category: "build",
    icon: "light",
    note: "Outdoor lighting, listed with the landscape design and construction services.",
  },
}

type IconName = "design" | "plant" | "stone" | "water" | "feature" | "care" | "light"

export function NilGallagherIncBerkeyOhPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "design" as const, icon: "design" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EFE8D6] text-[#1C2418] selection:bg-[#4F6B3A]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A46A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <a
        href={TEL}
        className="fixed inset-x-0 bottom-0 z-50 flex min-h-16 items-center justify-between gap-4 px-5 md:hidden"
        style={{
          backgroundColor: "#24301C",
          color: "#EFE8D6",
          boxShadow: "inset 0 3px 0 0 #C4A46A",
          paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
        }}
        aria-label={`Call ${lead.businessName} at ${lead.phone}`}
      >
        <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">Tap to call</span>
        <span className="text-lg leading-none font-semibold tracking-tight whitespace-nowrap">{lead.phone}</span>
      </a>

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#1C2418]/10 bg-[#EFE8D6]/94 shadow-[0_12px_40px_rgba(28,36,24,0.1)] backdrop-blur-md" : "border-[#1C2418]/10 bg-[#EFE8D6]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] sm:text-[1.28rem]`}>
              Nil Gallagher
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#4F6B3A] uppercase">Inc. · Berkey, OH · Since 1985</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1C2418]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#4F6B3A]">
              Services
            </a>
            <a href="#company" className="transition-colors hover:text-[#4F6B3A]">
              The company
            </a>
            <a href="#contact" className="transition-colors hover:text-[#4F6B3A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1C2418]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#4F6B3A]"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#24301C] px-3.5 text-[13px] font-semibold text-[#EFE8D6] transition hover:bg-[#2E3C24] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="gallagher-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="gallagher-stone pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -right-4 bottom-4 hidden h-80 w-80 will-change-transform md:block"
            aria-hidden
          >
            <GardenMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-36 sm:px-8 md:grid-cols-[minmax(0,1.18fr)_minmax(16rem,0.82fr)] md:items-start md:pt-16 md:pb-28">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.22em] text-[#4F6B3A] uppercase">
                Landscape design & construction · Berkey, OH · Since 1985
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.7rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Design, stone, and planting
                <span className="mt-2 block italic text-[#4F6B3A]">under one roof.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#3E4636]">
                Nil Gallagher, Inc. is a full-service Northwest Ohio landscape company in business since 1985. Nil
                Gallagher is President and Designer. The company designs and installs residential and commercial
                landscapes and provides maintenance.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#24301C] px-6 text-base font-semibold text-[#EFE8D6] transition hover:-translate-y-0.5 hover:bg-[#2E3C24]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#1C2418]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#4F6B3A] hover:text-[#4F6B3A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#4F6B3A]/30 bg-[#F7F2E6]/94 p-6 shadow-[0_20px_50px_rgba(28,36,24,0.08)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A46A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#4F6B3A] uppercase">Sylvania-Metamora Road</p>
              <p className={`${display} mt-3 text-[1.7rem] leading-tight tracking-[-0.04em]`}>13582 Sylvania-Metamora Road</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3E4636]">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#3E4636] uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#4F6B3A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#3E4636] uppercase">Established</dt>
                  <dd className="mt-1">In business since 1985</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#3E4636] uppercase">President and Designer</dt>
                  <dd className="mt-1">Nil Gallagher</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="services" aria-labelledby="gallagher-services" className="scroll-mt-24 bg-[#24301C] text-[#EFE8D6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A46A] uppercase">Landscape work</p>
              <h2 id="gallagher-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Seven services, residential and commercial.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Landscape service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`gallagher-tab-${tab.id}`}
                    aria-controls="gallagher-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#C4A46A] text-[#24301C]" : "border border-[#EFE8D6]/25 text-[#EFE8D6] hover:border-[#C4A46A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="gallagher-panel" role="tabpanel" aria-labelledby={`gallagher-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#EFE8D6]/12 bg-[#2E3C24] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4A46A]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A46A]/40 text-[#C4A46A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#EFE8D6]/75">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="company" aria-labelledby="gallagher-company" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F6B3A] uppercase">The company</p>
              <h2 id="gallagher-company" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Full-service landscaping in Northwest Ohio since 1985.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3E4636]">
                Nil Gallagher is President and Designer. The company designs and installs residential and commercial
                landscapes, including stone walls, patios, irrigation, water features and lighting, and provides
                maintenance.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {lead.differentiators.map((item, index) => (
                <Reveal key={item} delay={reduced ? 0 : index * 80} className="h-full border border-[#1C2418]/10 bg-[#F7F2E6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4F6B3A] uppercase">0{index + 1}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#3E4636]">{item}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#3E4636]">Serving {lead.serviceArea.join(" and ")}.</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="gallagher-consult" className="bg-[#E2D8C0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F6B3A] uppercase">Call the company</p>
              <h2 id="gallagher-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Nil Gallagher, Inc., or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4636]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Nil Gallagher, Inc. in
                Berkey.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#24301C] px-5 text-sm font-semibold text-[#EFE8D6]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="gallagher-contact" className="scroll-mt-24 border-t border-[#1C2418]/10 bg-[#F7F2E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F6B3A] uppercase">Berkey, OH</p>
              <h2 id="gallagher-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold hover:text-[#4F6B3A]">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#24301C] text-[#EFE8D6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Nil Gallagher, Inc.</p>
            <p className="mt-2 text-sm text-[#EFE8D6]/65">Berkey, OH · Landscape design & construction</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EFE8D6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Landscape preview note" />
    </div>
  )
}

function GardenMark() {
  return (
    <svg viewBox="0 0 280 280" className="h-full w-full text-[#4F6B3A]/28" fill="none" aria-hidden>
      <path d="M40 210c40-70 70-90 100-90s60 20 100 90" stroke="currentColor" strokeWidth="1.4" />
      <path d="M70 210c28-48 50-64 70-64s42 16 70 64" stroke="#C4A46A" strokeWidth="1.1" opacity="0.7" />
      <path d="M140 80v130" stroke="currentColor" strokeWidth="1.2" />
      <path d="M140 110c-18-16-28-16-36-8M140 128c18-16 28-16 36-8" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    design: (
      <>
        <path d="M5 18 12 5l7 13H5Z" />
        <path d="M9 14h6" />
      </>
    ),
    plant: (
      <>
        <path d="M12 20V10" />
        <path d="M12 12c-4-1-6-4-6-7 4 0 6 2 6 7Z" />
        <path d="M12 13c4-1 6-4 6-7-4 0-6 2-6 7Z" />
      </>
    ),
    stone: (
      <>
        <path d="M4 16h16v4H4z" />
        <path d="M6 12h12v4H6z" />
        <path d="M8 8h8v4H8z" />
      </>
    ),
    water: (
      <>
        <path d="M12 4c4 6 6 8 6 11a6 6 0 1 1-12 0c0-3 2-5 6-11Z" />
      </>
    ),
    feature: (
      <>
        <path d="M5 16c2-4 4-4 7 0s5 4 7 0" />
        <path d="M12 6v6" />
      </>
    ),
    care: (
      <>
        <path d="M5 18h14" />
        <path d="M8 18V9l4-4 4 4v9" />
      </>
    ),
    light: (
      <>
        <path d="M12 4v3" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 16v4M8 20h8" />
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
html, body { background: #24301C; }
.gallagher-page { color-scheme: light; }
.gallagher-wash {
  background:
    radial-gradient(circle at 88% 10%, rgba(196,164,106,0.18), transparent 30%),
    radial-gradient(circle at 10% 86%, rgba(79,107,58,0.12), transparent 34%),
    linear-gradient(180deg, #EFE8D6 0%, #E4DCC6 100%);
}
.gallagher-stone {
  background-image:
    linear-gradient(rgba(28,36,24,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(28,36,24,0.04) 1px, transparent 1px);
  background-size: 38px 38px;
}
`
