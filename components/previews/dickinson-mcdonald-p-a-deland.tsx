"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "dickinson-page"
const TEL = "tel:+13867343978"

const THEME: ConsultTheme = {
  ink: "#1B2A24",
  paper: "#F6F1E6",
  accent: "#8A6230",
  muted: "#3E4A42",
  surface: "#FBFAF4",
  field: "#F6F1E6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "books", label: "Accounting" },
  { id: "tax", label: "Tax" },
  { id: "assure", label: "Assurance" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Small business accounting": {
    category: "books",
    icon: "books",
    note: "Small business accounting from the DeLand CPA firm.",
  },
  Payroll: {
    category: "books",
    icon: "payroll",
    note: "Payroll, offered with accounting and tax under one roof.",
  },
  "Tax preparation": {
    category: "tax",
    icon: "tax",
    note: "Tax preparation for businesses and individuals.",
  },
  "Tax planning": {
    category: "tax",
    icon: "plan",
    note: "Tax planning from Dickinson & McDonald, P.A.",
  },
  "IRS audit representation": {
    category: "tax",
    icon: "irs",
    note: "IRS audit representation. The firm provides IRS problem resolution for businesses and individuals.",
  },
  "Audits, reviews and compilations": {
    category: "assure",
    icon: "audit",
    note: "Audits, reviews and compilations.",
  },
  "Business valuation": {
    category: "assure",
    icon: "value",
    note: "Business valuation from the DeLand office.",
  },
  "QuickBooks services": {
    category: "books",
    icon: "books",
    note: "QuickBooks services from Dickinson & McDonald, P.A.",
  },
}

type IconName = "books" | "payroll" | "tax" | "plan" | "irs" | "audit" | "value"

export function DickinsonMcDonaldPaDelandPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "books" as const, icon: "books" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6F1E6] text-[#1B2A24] selection:bg-[#8A6230]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8A6230]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1B2A24" foreground="#F6F1E6" accent="#C4A46A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#1B2A24]/10 bg-[#F6F1E6]/94 shadow-[0_12px_40px_rgba(27,42,36,0.1)] backdrop-blur-md"
            : "border-[#1B2A24]/10 bg-[#F6F1E6]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] sm:text-[1.28rem]`}>
              Dickinson & McDonald
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#8A6230] uppercase">P.A. · DeLand, FL</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1B2A24]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#8A6230]">
              Services
            </a>
            <a href="#firm" className="transition-colors hover:text-[#8A6230]">
              The firm
            </a>
            <a href="#contact" className="transition-colors hover:text-[#8A6230]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1B2A24]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#8A6230]"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#1B2A24] px-3.5 text-[13px] font-semibold text-[#F6F1E6] transition hover:bg-[#24362E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="dickinson-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="dickinson-ledger pointer-events-none absolute inset-0 opacity-50" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-10 right-6 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <LedgerMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.18fr)_minmax(16rem,0.82fr)] md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.2em] text-[#8A6230] uppercase">
                CPA & accounting firm · DeLand, FL · Incorporated 2001
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.7rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Accounting, payroll and tax, under one roof.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#3E4A42]">
                Dickinson & McDonald, P.A. is a DeLand CPA firm incorporated in 2001. The firm provides accounting,
                payroll, tax preparation and IRS problem resolution for businesses and individuals.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#8A6230]">
                Call for an appointment.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#1B2A24] px-6 text-base font-semibold text-[#F6F1E6] transition hover:-translate-y-0.5 hover:bg-[#24362E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#1B2A24]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#8A6230] hover:text-[#8A6230]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#8A6230]/35 bg-[#FBFAF4]/92 p-6 shadow-[0_20px_50px_rgba(27,42,36,0.08)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#8A6230]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8A6230] uppercase">Florida Avenue</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>201 S. Florida</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3E4A42]">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#3E4A42] uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#8A6230]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#3E4A42] uppercase">Hours</dt>
                  <dd className="mt-1">Call for an appointment</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#3E4A42] uppercase">Existing clients</dt>
                  <dd className="mt-1">Online client portal</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="services" aria-labelledby="dickinson-services" className="scroll-mt-24 bg-[#1B2A24] text-[#F6F1E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A46A] uppercase">The practice</p>
              <h2 id="dickinson-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Eight services for businesses and individuals.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="CPA service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`dickinson-tab-${tab.id}`}
                    aria-controls="dickinson-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#C4A46A] text-[#1B2A24]" : "border border-[#F6F1E6]/25 text-[#F6F1E6] hover:border-[#C4A46A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="dickinson-panel"
              role="tabpanel"
              aria-labelledby={`dickinson-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#F6F1E6]/12 bg-[#24362E] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4A46A]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A46A]/40 text-[#C4A46A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.5rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F6F1E6]/75">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="firm" aria-labelledby="dickinson-firm" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">How the firm grew</p>
              <h2 id="dickinson-firm" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Client referrals have fueled the firm’s growth.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3E4A42]">
                The firm’s website says client referrals have fueled its growth. Existing clients have an online client
                portal.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {lead.differentiators.map((item, index) => (
                <Reveal
                  key={item}
                  delay={reduced ? 0 : index * 80}
                  className="h-full border border-[#1B2A24]/10 bg-[#FBFAF4] p-6"
                >
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">0{index + 1}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#3E4A42]">{item}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#3E4A42]">Serving {lead.serviceArea.join(", ")}.</p>
              <p className="mt-2 text-xs leading-relaxed text-[#3E4A42]/80">Becky McDonald, CPA.</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="dickinson-consult" className="bg-[#E8E0D0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Call for an appointment</p>
              <h2 id="dickinson-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the DeLand office, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A42]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Dickinson & McDonald,
                P.A. Call for an appointment.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#1B2A24] px-5 text-sm font-semibold text-[#F6F1E6]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="dickinson-contact" className="scroll-mt-24 border-t border-[#1B2A24]/10 bg-[#FBFAF4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">DeLand, FL</p>
              <h2 id="dickinson-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#3E4A42]">Call for an appointment.</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold hover:text-[#8A6230]">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1B2A24] text-[#F6F1E6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Dickinson & McDonald, P.A.</p>
            <p className="mt-2 text-sm text-[#F6F1E6]/65">DeLand, FL · CPA firm</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6F1E6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="CPA office preview note" />
    </div>
  )
}

function LedgerMark() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full text-[#1B2A24]/25" fill="none" aria-hidden>
      <rect x="48" y="36" width="164" height="188" stroke="currentColor" strokeWidth="1.3" />
      <path d="M48 68h164M48 100h164M48 132h164M48 164h164M48 196h164" stroke="currentColor" strokeWidth="1" />
      <path d="M92 36v188" stroke="#8A6230" strokeWidth="1.2" opacity="0.7" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    books: (
      <>
        <path d="M6 5h9v14H6z" />
        <path d="M15 7h3v12h-3" />
      </>
    ),
    payroll: (
      <>
        <rect x="4" y="6" width="16" height="12" />
        <path d="M8 12h8" />
      </>
    ),
    tax: (
      <>
        <rect x="6" y="4" width="12" height="16" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </>
    ),
    plan: (
      <>
        <path d="M5 18V8l7-4 7 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    irs: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v5l3 2" />
      </>
    ),
    audit: (
      <>
        <path d="M7 4h10v16H7z" />
        <path d="M10 12l2 2 4-4" />
      </>
    ),
    value: (
      <>
        <path d="M5 17 12 6l7 11H5Z" />
        <path d="M12 11v3" />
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
.dickinson-page { color-scheme: light; }
.dickinson-wash {
  background:
    radial-gradient(circle at 88% 12%, rgba(196,164,106,0.16), transparent 30%),
    radial-gradient(circle at 8% 84%, rgba(27,42,36,0.08), transparent 34%),
    linear-gradient(180deg, #F6F1E6 0%, #EFE6D4 100%);
}
.dickinson-ledger {
  background-image: linear-gradient(rgba(27,42,36,0.05) 1px, transparent 1px);
  background-size: 100% 32px;
}
`
