"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "gisler-page"
const TEL = "tel:+19738380904"
const APPOINTMENT = "Call for an appointment"

const THEME: ConsultTheme = {
  ink: "#1B2A24",
  paper: "#F4F0E4",
  accent: "#2F5A45",
  muted: "#3E4A42",
  surface: "#FBFAF4",
  field: "#F4F0E4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "tax", label: "Tax" },
  { id: "books", label: "Books & payroll" },
  { id: "plan", label: "Planning" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Personal income tax preparation and planning": {
    category: "tax",
    icon: "personal",
    note: "Personal income tax preparation and planning from Gisler & Mahler, LLC.",
  },
  "Business income tax preparation and planning": {
    category: "tax",
    icon: "business",
    note: "Business income tax preparation and planning from the Bloomingdale office.",
  },
  "Real estate guidance": {
    category: "plan",
    icon: "home",
    note: "Real estate guidance, listed among the firm's verified services.",
  },
  "Accounting and payroll": {
    category: "books",
    icon: "books",
    note: "Accounting and payroll from the Main Street practice.",
  },
  "Financial planning": {
    category: "plan",
    icon: "plan",
    note: "Financial planning from Gisler & Mahler, LLC in Bloomingdale.",
  },
  "Business services": {
    category: "books",
    icon: "brief",
    note: "Business services from the Bloomingdale CPA and accounting firm.",
  },
}

type IconName = "personal" | "business" | "home" | "books" | "plan" | "brief"

export function GislerMahlerLlcBloomingdaleNjPreview({ lead }: { lead: LeadPreview }) {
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
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F0E4] text-[#1B2A24] selection:bg-[#C4A46A]/30 ${reduced ? "" : "pv-on"}`}>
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
          backgroundColor: "#1B2A24",
          color: "#F4F0E4",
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
          scrolled ? "border-[#1B2A24]/10 bg-[#F4F0E4]/94 shadow-[0_12px_40px_rgba(27,42,36,0.1)] backdrop-blur-md" : "border-[#1B2A24]/10 bg-[#F4F0E4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] sm:text-[1.28rem]`}>
              Gisler & Mahler
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#2F5A45] uppercase">LLC · Bloomingdale, NJ</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1B2A24]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#2F5A45]">
              Services
            </a>
            <a href="#practice" className="transition-colors hover:text-[#2F5A45]">
              The practice
            </a>
            <a href="#contact" className="transition-colors hover:text-[#2F5A45]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1B2A24]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#2F5A45]"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#1B2A24] px-3.5 text-[13px] font-semibold text-[#F4F0E4] transition hover:bg-[#24362E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="gisler-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="gisler-ledger pointer-events-none absolute inset-0 opacity-55" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <LedgerMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-36 sm:px-8 md:pt-16 md:pb-28">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.22em] text-[#2F5A45] uppercase">
              CPA & accounting firm · Bloomingdale, NJ
            </p>
            <div className="mt-6 grid gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-start">
              <div>
                <h1 className={`${display} pv-hero-in pv-hero-in-2 max-w-3xl text-[clamp(2.7rem,8vw,5.3rem)] leading-[0.9] tracking-[-0.045em]`}>
                  Tax, books, and payroll
                  <span className="mt-2 block italic text-[#2F5A45]">on Main Street.</span>
                </h1>
                <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#3E4A42]">
                  Gisler & Mahler, LLC is a Bloomingdale accounting practice centered on Daniel G. Mahler, CPA. The firm
                  prepares and plans personal and business income tax, and offers accounting, payroll, financial planning,
                  real estate guidance and business services.
                </p>
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm leading-relaxed text-[#2F5A45]">{APPOINTMENT}.</p>
                <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={TEL}
                    className="inline-flex min-h-14 items-center justify-center bg-[#1B2A24] px-6 text-base font-semibold text-[#F4F0E4] transition hover:-translate-y-0.5 hover:bg-[#24362E]"
                  >
                    Call {lead.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="inline-flex min-h-14 items-center justify-center border border-[#1B2A24]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#2F5A45] hover:text-[#2F5A45]"
                  >
                    Preview demo form
                  </button>
                </div>
              </div>
              <aside className="pv-hero-in pv-hero-in-4 relative border border-[#2F5A45]/30 bg-[#FBFAF4]/94 p-6 shadow-[0_20px_50px_rgba(27,42,36,0.08)]">
                <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A46A]" aria-hidden />
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#2F5A45] uppercase">Main Street</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>89 Main Street</p>
                <p className="mt-2 text-sm leading-relaxed text-[#3E4A42]">{lead.address}</p>
                <dl className="mt-6 space-y-4 text-sm">
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#3E4A42] uppercase">Phone</dt>
                    <dd className="mt-1">
                      <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#2F5A45]">
                        {lead.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#3E4A42] uppercase">Hours</dt>
                    <dd className="mt-1">{APPOINTMENT}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#3E4A42] uppercase">CPA</dt>
                    <dd className="mt-1">Daniel G. Mahler, CPA</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        <section id="services" aria-labelledby="gisler-services" className="scroll-mt-24 bg-[#1B2A24] text-[#F4F0E4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A46A] uppercase">The practice</p>
              <h2 id="gisler-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Six services for people and businesses.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Accounting service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`gisler-tab-${tab.id}`}
                    aria-controls="gisler-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#C4A46A] text-[#1B2A24]" : "border border-[#F4F0E4]/25 text-[#F4F0E4] hover:border-[#C4A46A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="gisler-panel"
              role="tabpanel"
              aria-labelledby={`gisler-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#F4F0E4]/12 bg-[#24362E] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4A46A]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A46A]/40 text-[#C4A46A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4F0E4]/75">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="practice" aria-labelledby="gisler-practice" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F5A45] uppercase">Credentials</p>
              <h2 id="gisler-practice" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Daniel G. Mahler, CPA, with more than 25 years of combined experience.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3E4A42]">
                The Bloomingdale practice is centered on Daniel G. Mahler, CPA. He holds graduate degrees from Rutgers
                University and Seton Hall University, and is a member of the New Jersey Society of CPAs and the American
                Institute of CPAs.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {lead.differentiators.map((item, index) => (
                <Reveal key={item} delay={reduced ? 0 : index * 80} className="h-full border border-[#1B2A24]/10 bg-[#FBFAF4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2F5A45] uppercase">0{index + 1}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#3E4A42]">{item}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#3E4A42]">Serving {lead.serviceArea.join(", ")}.</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="gisler-consult" className="bg-[#E6E0D0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F5A45] uppercase">{APPOINTMENT}</p>
              <h2 id="gisler-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the Bloomingdale office, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A42]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Gisler & Mahler, LLC.{" "}
                {APPOINTMENT}.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#1B2A24] px-5 text-sm font-semibold text-[#F4F0E4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="gisler-contact" className="scroll-mt-24 border-t border-[#1B2A24]/10 bg-[#FBFAF4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F5A45] uppercase">Bloomingdale, NJ</p>
              <h2 id="gisler-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#3E4A42]">{APPOINTMENT}.</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold hover:text-[#2F5A45]">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1B2A24] text-[#F4F0E4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Gisler & Mahler, LLC</p>
            <p className="mt-2 text-sm text-[#F4F0E4]/65">Bloomingdale, NJ · CPA & accounting firm</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F0E4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="CPA office preview note" />
    </div>
  )
}

function LedgerMark() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full text-[#1B2A24]/22" fill="none" aria-hidden>
      <rect x="48" y="36" width="164" height="188" stroke="currentColor" strokeWidth="1.3" />
      <path d="M48 68h164M48 100h164M48 132h164M48 164h164M48 196h164" stroke="currentColor" strokeWidth="1" />
      <path d="M92 36v188" stroke="#2F5A45" strokeWidth="1.2" opacity="0.7" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    personal: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1.2-3.2 3.2-5 6-5s4.8 1.8 6 5" />
      </>
    ),
    business: (
      <>
        <rect x="4" y="8" width="16" height="11" />
        <path d="M9 8V6h6v2" />
      </>
    ),
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    books: (
      <>
        <path d="M6 5h9v14H6z" />
        <path d="M15 7h3v12h-3" />
      </>
    ),
    plan: (
      <>
        <path d="M5 18V8l7-4 7 4v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    brief: (
      <>
        <rect x="5" y="7" width="14" height="12" />
        <path d="M9 7V5h6v2M5 12h14" />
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
html, body { background: #1B2A24; }
.gisler-page { color-scheme: light; }
.gisler-wash {
  background:
    radial-gradient(circle at 88% 12%, rgba(196,164,106,0.16), transparent 30%),
    radial-gradient(circle at 8% 84%, rgba(47,90,69,0.1), transparent 34%),
    linear-gradient(180deg, #F4F0E4 0%, #EBE4D2 100%);
}
.gisler-ledger {
  background-image: linear-gradient(rgba(27,42,36,0.05) 1px, transparent 1px);
  background-size: 100% 32px;
}
`
