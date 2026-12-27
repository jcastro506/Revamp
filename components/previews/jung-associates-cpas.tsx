"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "jung-page"

const THEME: ConsultTheme = {
  ink: "#1A1C1A",
  paper: "#F4F0E6",
  accent: "#1C3A2E",
  muted: "#3E463C",
  surface: "#FBFAF4",
  field: "#F4F0E6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "individuals", label: "Individuals" },
  { id: "businesses", label: "Businesses" },
  { id: "nonprofits", label: "Nonprofits" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { audiences: CategoryId[]; icon: IconName }> = {
  "Tax preparation and planning": { audiences: ["individuals", "businesses", "nonprofits"], icon: "tax" },
  "IRS problem resolution": { audiences: ["individuals", "businesses", "nonprofits"], icon: "irs" },
  "Small business accounting": { audiences: ["businesses", "nonprofits"], icon: "books" },
  "QuickBooks services": { audiences: ["businesses"], icon: "books" },
  Payroll: { audiences: ["businesses", "nonprofits"], icon: "payroll" },
  "Personal financial planning": { audiences: ["individuals"], icon: "plan" },
  "Estate planning": { audiences: ["individuals"], icon: "estate" },
  "Business formation": { audiences: ["businesses"], icon: "form" },
}

type IconName = "tax" | "irs" | "books" | "payroll" | "plan" | "estate" | "form"

export function JungAssociatesCpasPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 10)

  const [category, setCategory] = useState<CategoryId>("individuals")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const tel = toTelHref(lead.phone)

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
        ...(SERVICE_META[name] ?? { audiences: ["individuals"] as CategoryId[], icon: "tax" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.audiences.includes(category))

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F0E6] text-[#1A1C1A] selection:bg-[#B08D57]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B08D57]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C3A2E" foreground="#F4F0E6" accent="#B08D57" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#B08D57]/30 bg-[#F4F0E6]/94 backdrop-blur-md" : "border-[#1C3A2E]/10 bg-[#F4F0E6]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] sm:text-[1.32rem]`}>Jung & Associates</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#1C3A2E] uppercase">CPAs, LLC · Avon, CT</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1A1C1A]/70 lg:flex" aria-label="Preview sections">
            <a href="#practice" className="transition-colors hover:text-[#1C3A2E]">
              Practice
            </a>
            <a href="#firm" className="transition-colors hover:text-[#1C3A2E]">
              The firm
            </a>
            <a href="#contact" className="transition-colors hover:text-[#1C3A2E]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1C3A2E]/25 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Consult
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1C3A2E] px-3.5 text-[13px] font-semibold text-[#F4F0E6] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="jung-paper pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-x-0 top-0 h-px bg-[#B08D57]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-12 right-10 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <BrassMark />
          </div>
          <div className="relative mx-auto max-w-4xl px-5 pt-16 pb-16 text-center sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.3em] text-[#1C3A2E] uppercase">
              CPA and accounting firm · West Main Street, Avon
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 text-[clamp(2.8rem,8.5vw,5.4rem)] leading-[0.92] tracking-[-0.035em]`}>
              Private advisory,
              <span className="mt-2 block italic text-[#1C3A2E]">kept close to the client.</span>
            </h1>
            <div className="mx-auto mt-6 h-px w-20 bg-[#B08D57]" aria-hidden />
            <p className="pv-hero-in pv-hero-in-3 mx-auto mt-6 max-w-xl text-lg leading-relaxed text-[#3E463C]">
              {lead.businessName} serves Avon. {lead.established}
            </p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a
                href={tel}
                className="inline-flex min-h-14 w-full items-center justify-center bg-[#1C3A2E] px-6 text-base font-semibold text-[#F4F0E6] sm:w-auto"
              >
                Call for a free initial consultation
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 w-full items-center justify-center border border-[#1C3A2E]/25 px-6 text-base font-semibold sm:w-auto"
              >
                Preview demo form
              </button>
            </div>
          </div>
        </section>

        <section className="bg-[#1C3A2E] text-[#F4F0E6]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B08D57] uppercase">First conversation</p>
              <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug md:text-3xl`}>Free initial consultation.</p>
            </Reveal>
          </div>
        </section>

        <section id="practice" aria-labelledby="jung-practice" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-center text-[11px] font-semibold tracking-[0.22em] text-[#1C3A2E] uppercase">The practice</p>
              <h2 id="jung-practice" className={`${display} mt-3 text-center text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Individuals, businesses, and nonprofits.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-center text-base leading-relaxed text-[#3E463C]">
                Switch the audience. Services listed here are the firm’s published work.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Client audiences">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`jung-tab-${tab.id}`}
                    aria-controls="jung-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1C3A2E] text-[#F4F0E6]" : "border border-[#1C3A2E]/15 bg-[#FBFAF4] hover:border-[#B08D57]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            {category === "nonprofits" ? (
              <div className="mx-auto mt-8 max-w-3xl border border-[#1C3A2E]/15 bg-[#1C3A2E] p-6 text-center text-[#F4F0E6] md:p-8">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B08D57] uppercase">Nonprofit clients</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Services for nonprofits, from the Avon office.</p>
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#F4F0E6]/78">
                  Jung & Associates, CPAs, LLC serves individuals, businesses, and nonprofits. Call for a free initial consultation.
                </p>
              </div>
            ) : null}
            {category === "businesses" ? (
              <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-[#3E463C]">
                Business work includes accounting, payroll, QuickBooks services, tax, IRS problem resolution, and business formation.
              </p>
            ) : null}
            {category === "individuals" ? (
              <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-relaxed text-[#3E463C]">
                Individual work includes tax preparation and planning, IRS problem resolution, personal financial planning, and estate planning.
              </p>
            ) : null}
            <div id="jung-panel" role="tabpanel" aria-labelledby={`jung-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#1C3A2E]/10 bg-[#FBFAF4] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#B08D57]/60"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#B08D57]/40 text-[#1C3A2E]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#1C3A2E] uppercase">
                      {CATEGORIES.find((tab) => tab.id === category)?.label}
                    </span>
                  </div>
                  <div className="mt-5 h-px w-12 bg-[#B08D57]" aria-hidden />
                  <h3 className={`${display} mt-4 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="firm" aria-labelledby="jung-firm" className="scroll-mt-24 bg-[#E6DFD0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1C3A2E] uppercase">The firm</p>
              <h2 id="jung-firm" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Incorporated in {lead.foundedYear}. Led by {lead.principal}.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal
                  key={point}
                  delay={reduced ? 0 : index * 60}
                  className="border-t border-[#B08D57] bg-[#F4F0E6] p-6"
                >
                  <p className={`${display} text-2xl leading-snug tracking-[-0.03em]`}>{point}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="jung-consult" className="bg-[#F4F0E6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1C3A2E] uppercase">Free initial consultation</p>
              <h2 id="jung-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the office, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E463C]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the office number
                to speak with Jung & Associates, CPAs, LLC directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="jung-contact" className="scroll-mt-24 border-t border-[#1C3A2E]/10 bg-[#FBFAF4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1C3A2E] uppercase">Avon, CT</p>
              <h2 id="jung-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                West Main Street.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C3A2E]/10 bg-[#F4F0E6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1C3A2E] uppercase">Office</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E463C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C3A2E]/10 bg-[#1C3A2E] p-6 text-[#F4F0E6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08D57] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#B08D57]">
                    {lead.phone}
                  </a>
                  {lead.principal ? <p className="mt-4 text-sm text-[#F4F0E6]/70">Managing manager {lead.principal}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C3A2E] text-[#F4F0E6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Jung & Associates, CPAs, LLC</p>
            <p className="mt-2 text-sm text-[#F4F0E6]/65">Avon, CT · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F0E6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Free initial consultation note" />
    </div>
  )
}

function BrassMark() {
  return (
    <svg viewBox="0 0 220 220" className="h-full w-full text-[#B08D57]/45" fill="none" aria-hidden>
      <rect x="40" y="36" width="140" height="148" stroke="currentColor" strokeWidth="1.2" />
      <path d="M62 72h96M62 100h96M62 128h70" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    tax: <path d="M7 5h10v14H7zM9 9h6M9 12h6M9 15h4" />,
    irs: <path d="M6 7h12v10H6zM9 11h6" />,
    books: <path d="M6 6h5v12H6zM13 6h5v12h-5z" />,
    payroll: <path d="M5 8h14v10H5zM8 12h8M8 15h5" />,
    plan: <path d="M6 16 12 6l6 10H6Z" />,
    estate: <path d="M6 18V9l6-4 6 4v9H6Zm4 0v-5h4v5" />,
    form: <path d="M7 5h10v14H7zM9 9h6M9 12h4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.jung-page { color-scheme: light; }
.jung-paper {
  background:
    radial-gradient(circle at 50% 0%, rgba(176,141,87,0.16), transparent 40%),
    linear-gradient(180deg, #F4F0E6 0%, #EBE4D4 100%);
}
`
