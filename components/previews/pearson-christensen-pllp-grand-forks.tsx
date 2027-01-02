"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "pcp-page"
const TEL = "tel:+17017750521"
const CONSULT_LINE = "Initial consultations are offered without an attorney's fee."
const SCHEDULE_LINE = "Call to schedule a consultation"

const THEME: ConsultTheme = {
  ink: "#1C1412",
  paper: "#F4EDE0",
  accent: "#6B2A2E",
  muted: "#4A3E38",
  surface: "#FBF6EE",
  field: "#F4EDE0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All practice" },
  { id: "litigation", label: "Litigation" },
  { id: "counsel", label: "Counsel" },
  { id: "people", label: "People & family" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Civil litigation": {
    category: "litigation",
    icon: "scale",
    note: "Civil litigation from Pearson Christensen, PLLP in Grand Forks.",
  },
  "Criminal law": {
    category: "litigation",
    icon: "gavel",
    note: "Criminal law from the downtown Grand Forks firm.",
  },
  "Personal injury": {
    category: "litigation",
    icon: "injury",
    note: "Personal injury matters handled by Pearson Christensen, PLLP.",
  },
  "Business and commercial law": {
    category: "counsel",
    icon: "brief",
    note: "Business and commercial law from the multi-attorney firm.",
  },
  "Employment law": {
    category: "counsel",
    icon: "work",
    note: "Employment law from Pearson Christensen, PLLP.",
  },
  "Estate planning": {
    category: "people",
    icon: "estate",
    note: "Estate planning from the Grand Forks firm.",
  },
  "Family law": {
    category: "people",
    icon: "family",
    note: "Family law from Pearson Christensen, PLLP.",
  },
  "Real estate": {
    category: "counsel",
    icon: "deed",
    note: "Real estate matters from the firm at 24 North 4th Street.",
  },
}

type IconName = "scale" | "gavel" | "injury" | "brief" | "work" | "estate" | "family" | "deed"

export function PearsonChristensenPllpGrandForksPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "counsel" as const, icon: "brief" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EDE0] text-[#1C1412] selection:bg-[#C4A882]/40 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A882]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A1416" foreground="#F4EDE0" accent="#C4A882" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A882]/30 bg-[#F4EDE0]/94 shadow-[0_12px_40px_rgba(28,20,18,0.1)] backdrop-blur-md" : "border-[#1C1412]/10 bg-[#F4EDE0]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] sm:text-[1.3rem]`}>
              Pearson Christensen
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#6B2A2E] uppercase">PLLP · Grand Forks · Since 1958</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1C1412]/75 lg:flex" aria-label="Preview sections">
            <a href="#practice" className="transition-colors hover:text-[#6B2A2E]">
              Practice
            </a>
            <a href="#firm" className="transition-colors hover:text-[#6B2A2E]">
              The firm
            </a>
            <a href="#consult" className="transition-colors hover:text-[#6B2A2E]">
              Consultation
            </a>
            <a href="#contact" className="transition-colors hover:text-[#6B2A2E]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1C1412]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#6B2A2E]"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#2A1416] px-3.5 text-[13px] font-semibold tracking-tight text-[#F4EDE0] transition hover:bg-[#3A1C1E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A1416] text-[#F4EDE0]">
          <div className="pcp-chambers pointer-events-none absolute inset-0" aria-hidden />
          <div className="pcp-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-6 -right-8 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <ColumnMark />
          </div>

          <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-24 sm:px-8 md:pt-16 md:pb-14">
            <div className="grid gap-10 md:grid-cols-[minmax(0,1.25fr)_minmax(16rem,0.75fr)] md:items-end">
              <div>
                <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A882] uppercase">
                  Law firm · Grand Forks, ND
                </p>
                <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-2xl text-[clamp(2.7rem,8vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                  Counsel in downtown
                  <span className="mt-2 block italic text-[#E4C9A4]">Grand Forks since 1958.</span>
                </h1>
                <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F4EDE0]/78">
                  Pearson Christensen, PLLP was founded in 1958 as a one-person tax litigation practice. The firm is now a
                  multi-attorney practice in a historic downtown Grand Forks building.
                </p>
                <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={TEL}
                    className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A882] px-6 text-base font-semibold tracking-tight text-[#2A1416] transition hover:-translate-y-0.5 hover:bg-[#D4BC98]"
                  >
                    Call {lead.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="inline-flex min-h-14 items-center justify-center border border-[#F4EDE0]/30 px-6 text-base font-semibold tracking-tight text-[#F4EDE0] transition hover:-translate-y-0.5 hover:border-[#C4A882] hover:text-[#C4A882]"
                  >
                    Preview demo form
                  </button>
                </div>
              </div>

              <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A882]/35 bg-[#3A1C1E]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
                <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A882]" aria-hidden />
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A882] uppercase">North 4th Street</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>24 North 4th Street</p>
                <dl className="mt-6 space-y-4 text-sm">
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F4EDE0]/55 uppercase">Address</dt>
                    <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F4EDE0]/55 uppercase">Phone</dt>
                    <dd className="mt-1">
                      <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A882]">
                        {lead.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F4EDE0]/55 uppercase">Consultation</dt>
                    <dd className="mt-1 leading-relaxed">{SCHEDULE_LINE}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>

          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2A1416] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F4EDE0]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="practice" aria-labelledby="pcp-practice" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B2A2E] uppercase">Practice areas</p>
              <h2 id="pcp-practice" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Litigation, counsel, and family matters.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A3E38]">
                Filter the verified practice list. Attorneys are licensed in North Dakota and Minnesota. {SCHEDULE_LINE}.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Practice categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`pcp-tab-${tab.id}`}
                    aria-controls="pcp-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#2A1416] text-[#F4EDE0]" : "border border-[#1C1412]/15 bg-[#FBF6EE] hover:border-[#6B2A2E]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="pcp-panel" role="tabpanel" aria-labelledby={`pcp-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C1412]/10 bg-[#FBF6EE] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4A882]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A882]/40 bg-[#F4EDE0] text-[#6B2A2E] transition group-hover:bg-[#2A1416] group-hover:text-[#C4A882]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A3E38]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="firm" aria-labelledby="pcp-firm" className="scroll-mt-24 bg-[#2A1416] text-[#F4EDE0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A882] uppercase">The firm</p>
              <h2 id="pcp-firm" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                From a one-person tax litigation practice to a multi-attorney firm.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F4EDE0]/78">
                Founded in 1958, Pearson Christensen, PLLP now practices from a historic downtown Grand Forks building.
                The firm says many clients are referred by other attorneys and judges.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/12 bg-[#3A1C1E] p-6">
                <p className={`${display} text-4xl tracking-[-0.04em] text-[#C4A882]`}>1958</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/82">Founded as a one-person tax litigation practice.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#3A1C1E] p-6">
                <p className={`${display} text-4xl tracking-[-0.04em] text-[#C4A882]`}>ND · MN</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/82">Attorneys licensed in North Dakota and Minnesota.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} className="border border-white/12 bg-[#3A1C1E] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A882] uppercase">Partner</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Joseph Quinn</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/82">Partner at Pearson Christensen, PLLP.</p>
              </Reveal>
            </div>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A882] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section id="consult" aria-labelledby="pcp-consult-band" className="scroll-mt-24 bg-[#E8DCC8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <div className="border border-[#6B2A2E]/25 bg-[#FBF6EE] p-7 shadow-[0_24px_60px_rgba(42,20,22,0.08)] md:p-10">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B2A2E] uppercase">Consultation</p>
                <h2 id="pcp-consult-band" className={`${display} mt-4 max-w-3xl text-[clamp(2rem,4.4vw,3.2rem)] leading-[0.98] tracking-[-0.04em]`}>
                  {CONSULT_LINE}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A3E38]">
                  {SCHEDULE_LINE}. Call {lead.phone} to reach Pearson Christensen, PLLP at 24 North 4th Street.
                </p>
                <a
                  href={TEL}
                  className="mt-7 inline-flex min-h-12 items-center whitespace-nowrap bg-[#2A1416] px-5 text-sm font-semibold text-[#F4EDE0] transition hover:bg-[#3A1C1E]"
                >
                  {SCHEDULE_LINE}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="pcp-consult" className="bg-[#F4EDE0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B2A2E] uppercase">Call the firm</p>
              <h2 id="pcp-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Pearson Christensen, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A3E38]">
                This preview form does not send a request to a server. {SCHEDULE_LINE} at {lead.phone}.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#2A1416] px-5 text-sm font-semibold text-[#F4EDE0]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="pcp-contact" className="scroll-mt-24 border-t border-[#1C1412]/10 bg-[#FBF6EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B2A2E] uppercase">Grand Forks, ND</p>
              <h2 id="pcp-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                24 North 4th Street.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C1412]/10 bg-[#F4EDE0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6B2A2E] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A3E38]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C1412]/10 bg-[#2A1416] p-6 text-[#F4EDE0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A882] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A882]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm leading-relaxed text-[#F4EDE0]/70">{SCHEDULE_LINE}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A1416] text-[#F4EDE0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Pearson Christensen, PLLP</p>
            <p className="mt-2 text-sm text-[#F4EDE0]/65">Grand Forks, ND · Serving the area since 1958</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EDE0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Firm preview note" />
    </div>
  )
}

function ColumnMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A882]/28" fill="none" aria-hidden>
      <path d="M70 86h280" stroke="currentColor" strokeWidth="1.6" />
      <path d="M92 86v220M168 86v220M252 86v220M328 86v220" stroke="currentColor" strokeWidth="1.3" />
      <path d="M58 306h304" stroke="currentColor" strokeWidth="1.6" />
      <path d="M48 330h324" stroke="currentColor" strokeWidth="1.2" />
      <path d="M150 48h120l20 38H130l20-38Z" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    scale: (
      <>
        <path d="M12 4v16" />
        <path d="M5 8h14" />
        <path d="M5 8 3 14h4L5 8ZM19 8l-2 6h4l-2-6Z" />
      </>
    ),
    gavel: (
      <>
        <path d="M14 4 20 10" />
        <path d="M11 7 17 13" />
        <path d="M4 20 13 11" />
      </>
    ),
    injury: (
      <>
        <path d="M12 4v16" />
        <path d="M8 8h8" />
        <path d="M7 20h10" />
      </>
    ),
    brief: (
      <>
        <rect x="4" y="8" width="16" height="11" rx="1.2" />
        <path d="M9 8V6h6v2" />
      </>
    ),
    work: (
      <>
        <rect x="4" y="7" width="16" height="12" rx="1.2" />
        <path d="M8 7V5h8v2" />
      </>
    ),
    estate: (
      <>
        <path d="M6 20V9l6-5 6 5v11" />
        <path d="M10 20v-6h4v6" />
      </>
    ),
    family: (
      <>
        <circle cx="9" cy="8" r="2.2" />
        <circle cx="16" cy="9" r="1.8" />
        <path d="M4.8 18c.5-3 2-4.4 4.2-4.4S13 15 13.4 18M13.6 18c.4-2.2 1.5-3.3 3-3.3 1.6 0 2.6 1.1 3 3.3" />
      </>
    ),
    deed: (
      <>
        <path d="M7 4h8l4 4v12H7V4Z" />
        <path d="M15 4v4h4" />
        <path d="M10 13h6M10 16h4" />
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
.pcp-page { color-scheme: light; }
.pcp-chambers {
  background:
    radial-gradient(circle at 82% 14%, rgba(196,168,130,0.22), transparent 28%),
    radial-gradient(circle at 14% 86%, rgba(107,42,46,0.28), transparent 34%),
    linear-gradient(180deg, #2A1416 0%, #1C1012 100%);
}
.pcp-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
