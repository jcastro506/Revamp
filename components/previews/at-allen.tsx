"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "allen-page"

const THEME: ConsultTheme = {
  ink: "#1C2B22",
  paper: "#F6F1E6",
  accent: "#3F5C45",
  muted: "#3E463C",
  surface: "#FFFcf6",
  field: "#F6F1E6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "accounting", label: "Accounting" },
  { id: "tax", label: "Tax" },
  { id: "planning", label: "Planning" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Accounting services and financial statements": { category: "accounting", icon: "ledger" },
  "Audits, reviews, and compilations": { category: "accounting", icon: "audit" },
  "Monthly bookkeeping / write-up (in-house and remote access)": { category: "accounting", icon: "books" },
  "Individual and business income tax planning and preparation": { category: "tax", icon: "tax" },
  "Estate and trust tax preparation": { category: "tax", icon: "estate" },
  "IRS and state audit representation": { category: "tax", icon: "irs" },
  "Payroll reporting and sales tax services": { category: "tax", icon: "payroll" },
  "QuickBooks setup, support, and training (plus MAS 200)": { category: "planning", icon: "software" },
  "Business startup services, entity selection, succession planning, and M&A": { category: "planning", icon: "startup" },
  "Estate planning and retirement planning": { category: "planning", icon: "plan" },
}

type IconName = "ledger" | "audit" | "books" | "tax" | "estate" | "irs" | "payroll" | "software" | "startup" | "plan"

export function AtAllenPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)

  useEffect(() => {
    setMotionReady(!reduced)
  }, [reduced])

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
        ...(SERVICE_META[name] ?? { category: "accounting" as const, icon: "ledger" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6F1E6] text-[#1C2B22] selection:bg-[#C9B48A]/40 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C9B48A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2B22" foreground="#F6F1E6" accent="#C9B48A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#1C2B22]/10 bg-[#F6F1E6]/94 shadow-[0_10px_30px_rgba(28,43,34,0.08)] backdrop-blur-md" : "border-[#1C2B22]/10 bg-[#F6F1E6]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] sm:text-[1.35rem]`}>A.T. Allen & Company</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#3F5C45] uppercase">L.L.P. · Raleigh</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1C2B22]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#3F5C45]">
              Services
            </a>
            <a href="#firm" className="hover:text-[#3F5C45]">
              The firm
            </a>
            <a href="#contact" className="hover:text-[#3F5C45]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1C2B22]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1C2B22] px-3.5 text-[13px] font-semibold text-[#F6F1E6] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="allen-rules pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <SealMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-14 text-center sm:px-8 md:pt-24 md:pb-16">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#3F5C45] uppercase">Raleigh, North Carolina</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 text-[clamp(3.2rem,10vw,6.4rem)] leading-[0.88] tracking-[-0.04em]`}>
              A.T. Allen
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-3 text-[15px] font-medium tracking-[0.22em] uppercase">& Company, L.L.P.</p>
            <div className="mx-auto mt-6 h-px w-16 bg-[#3F5C45]" aria-hidden />
            <div className="mx-auto mt-1 h-px w-16 bg-[#3F5C45]" aria-hidden />
            <p className={`${display} pv-hero-in pv-hero-in-4 mx-auto mt-6 max-w-xl text-2xl leading-snug italic`}>
              An independent CPA partnership serving Raleigh since 1926.
            </p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#1C2B22] px-6 text-base font-semibold text-[#F6F1E6]">
                Call the office {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#1C2B22]/20 px-6 text-base font-semibold"
              >
                Prepare an inquiry
              </button>
            </div>
          </div>
        </section>

        <section id="firm" aria-labelledby="allen-firm" className="border-y border-[#1C2B22]/10 bg-[#1C2B22] text-[#F6F1E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9B48A] uppercase">The firm</p>
              <h2 id="allen-firm" className={`${display} mt-3 max-w-3xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Founded in 1926. Continuously independent.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-white/10 px-5 py-4 text-sm leading-relaxed text-[#F6F1E6]/84">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" aria-labelledby="allen-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3F5C45] uppercase">Client services</p>
              <h2 id="allen-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Accounting, tax, and planning.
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
                    id={`allen-tab-${tab.id}`}
                    aria-controls="allen-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1C2B22] text-[#F6F1E6]" : "border border-[#1C2B22]/15 bg-white hover:border-[#C9B48A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="allen-panel" role="tabpanel" aria-labelledby={`allen-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#1C2B22]/10 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#C9B48A]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C9B48A]/50 bg-[#F6F1E6] text-[#3F5C45]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#3F5C45] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </p>
                    <h3 className={`${display} mt-2 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="allen-consult" className="bg-[#EFE8D8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3F5C45] uppercase">Inquiry</p>
              <h2 id="allen-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the office, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E463C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the office
                number to speak with A.T. Allen & Company directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="allen-contact" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3F5C45] uppercase">Main office</p>
              <h2 id="allen-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-4 text-base text-[#3E463C]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1C2B22]/10 bg-[#F6F1E6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#3F5C45] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C2B22]/10 bg-[#1C2B22] p-6 text-[#F6F1E6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9B48A] uppercase">Fax</p>
                  {lead.fax ? <p className="mt-3 text-2xl font-semibold tracking-tight">{lead.fax}</p> : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1C2B22]/10 bg-[#F6F1E6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#3F5C45] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2B22] text-[#F6F1E6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>A.T. Allen & Company, L.L.P.</p>
            <p className="mt-2 text-sm text-[#F6F1E6]/65">Raleigh, NC · Founded 1926</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6F1E6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Office inquiry" />
    </div>
  )
}

function SealMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#3F5C45]/25" fill="none" aria-hidden>
      <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="1" />
      <circle cx="120" cy="120" r="78" stroke="currentColor" strokeWidth="1" />
      <path d="M120 58v124M58 120h124" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    ledger: <path d="M6 5h12v14H6zM9 9h6M9 13h6" />,
    audit: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="m16 16 4 4" />
      </>
    ),
    books: <path d="M5 6h6v13H5zM13 6h6v13h-6z" />,
    tax: <path d="M7 5h10v14H7zM10 9h4M10 13h4" />,
    estate: <path d="M4 19V9l8-5 8 5v10H4Z" />,
    irs: <path d="M5 7h14v10H5zM8 11h8" />,
    payroll: <path d="M4 8h16v10H4zM8 8V6h8v2" />,
    software: <path d="M5 6h14v10H5zM9 19h6" />,
    startup: <path d="M12 4v6M8 20h8M9 10h6l2 10H7l2-10Z" />,
    plan: <path d="M5 19V7l7-3 7 3v12H5Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.allen-page { color-scheme: light; }
.allen-rules {
  background-image:
    linear-gradient(rgba(63,92,69,0.05) 1px, transparent 1px);
  background-size: 100% 28px;
}
`
