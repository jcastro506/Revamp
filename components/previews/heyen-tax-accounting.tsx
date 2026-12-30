"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "heyen-page"
const TEL = "tel:+14027612726"

const THEME: ConsultTheme = {
  ink: "#1A2218",
  paper: "#F6F1E6",
  accent: "#2F4A38",
  muted: "#4A5346",
  surface: "#FBFAF4",
  field: "#F6F1E6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "tax", label: "Tax" },
  { id: "books", label: "Books & payroll" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Individual tax preparation": {
    category: "tax",
    icon: "person",
    note: "Individual tax preparation. Heyen Tax & Accounting serves individuals and businesses.",
  },
  "Small business tax preparation": {
    category: "tax",
    icon: "business",
    note: "Small business tax preparation in Milford.",
  },
  "Tax planning": {
    category: "tax",
    icon: "plan",
    note: "Tax planning from Heyen Tax & Accounting, Inc.",
  },
  Bookkeeping: {
    category: "books",
    icon: "books",
    note: "Bookkeeping for individuals and businesses.",
  },
  "Payroll processing": {
    category: "books",
    icon: "payroll",
    note: "Payroll processing from the Milford office.",
  },
}

type IconName = "person" | "business" | "plan" | "books" | "payroll"

const TEAM = ["Larry Heyen", "Matthew Sample", "Teresa Faltys"] as const

export function HeyenTaxAccountingPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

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
        ...(SERVICE_META[name] ?? { category: "tax" as const, icon: "person" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6F1E6] text-[#1A2218] selection:bg-[#A6843D]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#A6843D]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1A2218" foreground="#F6F1E6" accent="#A6843D" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#A6843D]/25 bg-[#1A2218]/94 shadow-[0_12px_40px_rgba(16,22,14,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1A2218]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F6F1E6] sm:text-[1.3rem]`}>Heyen</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#A6843D] uppercase">Tax & Accounting · Milford</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6F1E6]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#A6843D]">
              Services
            </a>
            <a href="#team" className="transition-colors hover:text-[#A6843D]">
              Team
            </a>
            <a href="#contact" className="transition-colors hover:text-[#A6843D]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#A6843D]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6F1E6] uppercase transition hover:border-[#A6843D] hover:bg-[#A6843D]/10"
            >
              Preview form
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#A6843D] px-3.5 text-[13px] font-semibold text-[#1A2218] transition hover:bg-[#B8944C] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2218] text-[#F6F1E6]">
          <div className="heyen-ledger pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-6 -right-4 hidden h-[28rem] w-[28rem] will-change-transform md:block" aria-hidden>
            <LedgerMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.22em] text-[#A6843D] uppercase">
                Tax preparation & accounting · Milford, NE · Since 1979
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Tax and books
                <span className="mt-1 block italic text-[#D4C49A]">on First Street.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F6F1E6]/78">{lead.tagline}</p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-lg text-sm leading-relaxed text-[#F6F1E6]/68">
                Serves individuals and businesses. Three accredited tax preparers.
              </p>
              {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm text-[#A6843D]">{lead.established}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#A6843D] px-6 text-base font-semibold text-[#1A2218] transition hover:-translate-y-0.5 hover:bg-[#B8944C]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6F1E6]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#A6843D] hover:text-[#A6843D]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#A6843D]/35 bg-[#243026]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#A6843D]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#A6843D] uppercase">First Street</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>516 First Street</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F6F1E6]/75">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6F1E6]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#A6843D]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6F1E6]/55 uppercase">After hours</dt>
                  <dd className="mt-1">After-hours document drop box</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A2218] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F6F1E6]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="heyen-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F4A38] uppercase">The practice</p>
              <h2 id="heyen-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Tax preparation, planning, bookkeeping, and payroll.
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
                    id={`heyen-tab-${tab.id}`}
                    aria-controls="heyen-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1A2218] text-[#F6F1E6]" : "border border-[#1A2218]/15 bg-[#FBFAF4] hover:border-[#A6843D]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="heyen-panel"
              role="tabpanel"
              aria-labelledby={`heyen-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A2218]/10 bg-[#FBFAF4] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#A6843D]/55"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#A6843D]/40 bg-[#F6F1E6] text-[#2F4A38] transition group-hover:bg-[#1A2218] group-hover:text-[#A6843D]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5346]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="team" aria-labelledby="heyen-team" className="scroll-mt-24 bg-[#2F4A38] text-[#F6F1E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4C49A] uppercase">The team</p>
              <h2 id="heyen-team" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Larry Heyen, Matthew Sample, and Teresa Faltys.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F6F1E6]/78">
                Three accredited tax preparers. After-hours document drop box at the Milford office.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {TEAM.map((name, index) => (
                <Reveal key={name} delay={reduced ? 0 : index * 80} className="border border-white/15 bg-[#274032] p-6">
                  <p className={`${display} text-2xl tracking-[-0.03em]`}>{name}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="heyen-consult" className="bg-[#E7DFCC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F4A38] uppercase">Call the office</p>
              <h2 id="heyen-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Heyen Tax, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5346]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Heyen Tax & Accounting, Inc. directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1A2218] px-5 text-sm font-semibold text-[#F6F1E6]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="heyen-contact" className="scroll-mt-24 border-t border-[#1A2218]/10 bg-[#FBFAF4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F4A38] uppercase">Milford, NE</p>
              <h2 id="heyen-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                516 First Street.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A2218]/10 bg-[#F6F1E6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2F4A38] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A5346]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A2218]/10 bg-[#1A2218] p-6 text-[#F6F1E6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A6843D] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#A6843D]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F6F1E6]/65">Heyen Tax & Accounting, Inc.</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2218] text-[#F6F1E6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Heyen Tax & Accounting, Inc.</p>
            <p className="mt-2 text-sm text-[#F6F1E6]/65">Milford, NE · Serving Milford since 1979</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6F1E6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Office preview note" />
    </div>
  )
}

function LedgerMark() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full text-[#A6843D]/28" fill="none" aria-hidden>
      <rect x="90" y="70" width="220" height="260" stroke="currentColor" strokeWidth="1.5" />
      <path d="M120 120h160M120 160h160M120 200h160M120 240h120" stroke="currentColor" strokeWidth="1.2" />
      <path d="M90 70h28v260H90" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    person: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1-4 11-4 12 0" />
      </>
    ),
    business: (
      <>
        <path d="M5 20V8h6v12M13 20V4h6v16" />
      </>
    ),
    plan: (
      <>
        <path d="M6 5h12v14H6z" />
        <path d="M9 9h6M9 13h4" />
      </>
    ),
    books: (
      <>
        <path d="M6 5h5v14H6zM13 5h5v14h-5z" />
      </>
    ),
    payroll: (
      <>
        <rect x="4" y="7" width="16" height="11" />
        <path d="M8 12h8" />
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
.heyen-page { color-scheme: light; }
.heyen-ledger {
  background:
    radial-gradient(circle at 86% 8%, rgba(166,132,61,0.16), transparent 30%),
    repeating-linear-gradient(180deg, rgba(212,196,154,0.06) 0 1px, transparent 1px 28px),
    linear-gradient(180deg, #1A2218 0%, #141A14 100%);
}
`
