"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "wasco-page"
const TEL = "tel:+15412962495"

const THEME: ConsultTheme = {
  ink: "#1A2C38",
  paper: "#F4F0E6",
  accent: "#B08D57",
  muted: "#3E4C54",
  surface: "#FBFAF6",
  field: "#F4F0E6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "title", label: "Title insurance" },
  { id: "escrow", label: "Escrow" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Title insurance": {
    category: "title",
    icon: "deed",
    note: "Title insurance from Wasco Title, Inc. Policies underwritten by Stewart Title Guaranty Company.",
  },
  "Escrow services": {
    category: "escrow",
    icon: "keys",
    note: "Escrow services in The Dalles and Wasco County.",
  },
}

type IconName = "deed" | "keys"

export function WascoTitlePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "title" as const, icon: "deed" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F0E6] text-[#1A2C38] selection:bg-[#B08D57]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B08D57]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1A2C38" foreground="#F4F0E6" accent="#B08D57" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#1A2C38]/10 bg-[#F4F0E6]/94 shadow-[0_12px_40px_rgba(26,44,56,0.1)] backdrop-blur-md" : "border-[#1A2C38]/10 bg-[#F4F0E6]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] sm:text-[1.35rem]`}>Wasco Title</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#3D6B7A] uppercase">The Dalles, OR · Since 1950</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1A2C38]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#B08D57]">
              Services
            </a>
            <a href="#office" className="transition-colors hover:text-[#B08D57]">
              The office
            </a>
            <a href="#contact" className="transition-colors hover:text-[#B08D57]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1A2C38]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#B08D57]"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#1A2C38] px-3.5 text-[13px] font-semibold text-[#F4F0E6] transition hover:bg-[#243848] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="wasco-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="wasco-rules pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <DeedMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.18em] text-[#2F5562] uppercase sm:tracking-[0.24em]">
                Title insurance & escrow · The Dalles, OR
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Local title and escrow for Wasco County.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#3E4C54]">
                Wasco Title, Inc. is the only locally owned and operated title insurance and escrow company in Wasco
                County. The company has been established since 1950.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#3E4C54]">
                Family owned since 2000 by Dan McLoughlin and Susan Bergren.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#1A2C38] px-6 text-base font-semibold text-[#F4F0E6] transition hover:-translate-y-0.5 hover:bg-[#243848]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#1A2C38]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#B08D57] hover:text-[#8A6A38]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#B08D57]/40 bg-[#FBFAF6]/90 p-6 shadow-[0_20px_50px_rgba(26,44,56,0.08)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B08D57]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#3D6B7A] uppercase">East 4th Street</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>210 and 212</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3E4C54]">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#3E4C54] uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#B08D57]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#3E4C54] uppercase">Established</dt>
                  <dd className="mt-1">1950</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#3E4C54] uppercase">Underwritten by</dt>
                  <dd className="mt-1">Stewart Title Guaranty Company</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="services" aria-labelledby="wasco-services" className="scroll-mt-24 bg-[#1A2C38] text-[#F4F0E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B08D57] uppercase">The work</p>
              <h2 id="wasco-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Title insurance and escrow services.
              </h2>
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
                    id={`wasco-tab-${tab.id}`}
                    aria-controls="wasco-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#B08D57] text-[#1A2C38]" : "border border-[#F4F0E6]/25 text-[#F4F0E6] hover:border-[#B08D57]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="wasco-panel"
              role="tabpanel"
              aria-labelledby={`wasco-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "md:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 80}
                  as="article"
                  className="h-full border border-[#F4F0E6]/12 bg-[#223644] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#B08D57]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B08D57]/40 text-[#B08D57]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.7rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4F0E6]/75">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="office" aria-labelledby="wasco-office" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D6B7A] uppercase">Family owned since 2000</p>
              <h2 id="wasco-office" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Dan McLoughlin and Susan Bergren.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3E4C54]">
                Dan McLoughlin, president, and Susan Bergren, escrow manager, bought the company from their father in
                2000.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {lead.differentiators.map((item, index) => (
                <Reveal
                  key={item}
                  delay={reduced ? 0 : index * 80}
                  className="h-full border border-[#1A2C38]/10 bg-[#FBFAF6] p-6"
                >
                  <p className="text-sm leading-relaxed text-[#3E4C54]">{item}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#3E4C54]">
                Serving {lead.serviceArea.join(" and ")}.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="wasco-consult" className="bg-[#E7E0D0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F5562] uppercase">Call the office</p>
              <h2 id="wasco-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Wasco Title, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4C54]">
                This preview form does not send a request to a server. Call{" "}
                <span className="whitespace-nowrap">{lead.phone}</span> to reach Wasco Title, Inc. directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1A2C38] px-5 text-sm font-semibold text-[#F4F0E6]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="wasco-contact" className="scroll-mt-24 border-t border-[#1A2C38]/10 bg-[#FBFAF6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D6B7A] uppercase">The Dalles, OR</p>
              <h2 id="wasco-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                210 and 212 East 4th Street.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A2C38]/10 bg-[#F4F0E6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#3D6B7A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4C54]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A2C38]/10 bg-[#1A2C38] p-6 text-[#F4F0E6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08D57] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#B08D57]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F4F0E6]/65">Wasco Title, Inc.</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2C38] text-[#F4F0E6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Wasco Title, Inc.</p>
            <p className="mt-2 text-sm text-[#F4F0E6]/65">The Dalles, OR · Since 1950</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F0E6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Title office preview note" />
    </div>
  )
}

function DeedMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#1A2C38]/25" fill="none" aria-hidden>
      <rect x="58" y="36" width="124" height="168" stroke="currentColor" strokeWidth="1.4" />
      <path d="M78 68h84M78 92h84M78 116h56" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="150" cy="164" r="22" stroke="#B08D57" strokeWidth="1.4" />
      <path d="M150 150v28M136 164h28" stroke="#B08D57" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    deed: (
      <>
        <rect x="6" y="4" width="12" height="16" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </>
    ),
    keys: (
      <>
        <circle cx="9" cy="12" r="3.5" />
        <path d="M12.5 12H20v3M17 12v3" />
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
.wasco-page { color-scheme: light; }
.wasco-wash {
  background:
    radial-gradient(circle at 86% 10%, rgba(176,141,87,0.16), transparent 30%),
    radial-gradient(circle at 8% 82%, rgba(61,107,122,0.12), transparent 34%),
    linear-gradient(180deg, #F4F0E6 0%, #EBE4D4 100%);
}
.wasco-rules {
  background-image: linear-gradient(rgba(26,44,56,0.05) 1px, transparent 1px);
  background-size: 100% 28px;
}
`
