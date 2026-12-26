"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "premier-page"

const THEME: ConsultTheme = {
  ink: "#0E1A2B",
  paper: "#F4EFE6",
  accent: "#B08D57",
  muted: "#3E4A46",
  surface: "#FBFAF6",
  field: "#F4EFE6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "individual", label: "Individual tax" },
  { id: "business", label: "Business accounting" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName }> = {
  "Tax preparation and planning": { category: "individual", icon: "tax" },
  "Estate and trust tax preparation": { category: "individual", icon: "estate" },
  "Notary public": { category: "individual", icon: "notary" },
  Bookkeeping: { category: "business", icon: "books" },
  "Payroll services": { category: "business", icon: "payroll" },
  "Business consulting": { category: "business", icon: "consult" },
  "Financial statements": { category: "business", icon: "statement" },
  "Sales tax services": { category: "business", icon: "sales" },
}

type IconName = "tax" | "estate" | "notary" | "books" | "payroll" | "consult" | "statement" | "sales"

export function PremierAccountingTaxPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 10)

  const [category, setCategory] = useState<CategoryId>("individual")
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
        ...(SERVICE_META[name] ?? { category: "individual" as const, icon: "tax" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EFE6] text-[#0E1A2B] selection:bg-[#B08D57]/28 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B08D57]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#0E1A2B" foreground="#F4EFE6" accent="#B08D57" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#B08D57]/25 bg-[#0E1A2B]/94 shadow-[0_12px_40px_rgba(8,16,28,0.28)] backdrop-blur-md" : "border-white/10 bg-[#0E1A2B]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F4EFE6] sm:text-[1.3rem]`}>
              Premier Accounting
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#B08D57] uppercase">& Tax LLC · Newnan</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4EFE6]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#B08D57]">
              Services
            </a>
            <a href="#firm" className="transition-colors hover:text-[#B08D57]">
              The firm
            </a>
            <a href="#contact" className="transition-colors hover:text-[#B08D57]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#B08D57]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4EFE6] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#B08D57] px-3.5 text-[13px] font-semibold text-[#0E1A2B] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#0E1A2B] text-[#F4EFE6]">
          <div className="premier-ledger pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 -right-6 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <LedgerMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#B08D57] uppercase">
                Newnan, GA · Family-owned tax practice
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8.5vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Tax precision,
                <span className="mt-1 block italic text-[#D4BC8A]">kept close to the family.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4EFE6]/78">{lead.tagline}</p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#F4EFE6]/72">
                  Owners {lead.principal}, both Enrolled Agents.
                </p>
              ) : null}
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-3 max-w-xl text-sm leading-relaxed text-[#F4EFE6]/72">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={tel}
                  className="inline-flex min-h-14 items-center justify-center bg-[#B08D57] px-6 text-base font-semibold tracking-tight text-[#0E1A2B] transition hover:-translate-y-0.5 hover:bg-[#C4A46A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4EFE6]/30 px-6 text-base font-semibold tracking-tight text-[#F4EFE6] transition hover:-translate-y-0.5 hover:border-[#B08D57] hover:text-[#B08D57]"
                >
                  Prepare an office note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#B08D57]/35 bg-[#162433]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B08D57]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B08D57] uppercase">Enrolled Agents</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.principal}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE6]/55 uppercase">Office</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE6]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={tel} className="text-lg font-semibold tracking-tight hover:text-[#B08D57]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.established ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE6]/55 uppercase">History</dt>
                    <dd className="mt-1 leading-relaxed">{lead.established}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#0E1A2B] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F4EFE6]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="premier-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A38] uppercase">The practice</p>
              <h2 id="premier-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Individual tax on one side. Business accounting on the other.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Individual tax and business accounting">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`premier-tab-${tab.id}`}
                    aria-controls="premier-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#0E1A2B] text-[#F4EFE6]"
                        : "border border-[#0E1A2B]/15 bg-[#FBFAF6] text-[#0E1A2B] hover:border-[#B08D57] hover:text-[#8A6A38]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="premier-panel" role="tabpanel" aria-labelledby={`premier-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#0E1A2B]/10 bg-[#FBFAF6] p-5 shadow-[0_10px_30px_rgba(14,26,43,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#B08D57]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#B08D57]/40 bg-[#F4EFE6] text-[#8A6A38] transition group-hover:bg-[#0E1A2B] group-hover:text-[#B08D57]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A38] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="firm" aria-labelledby="premier-firm" className="scroll-mt-24 bg-[#1C2A28] text-[#F4EFE6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B08D57] uppercase">The firm</p>
              <h2 id="premier-firm" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Roots in 1981. The Premier name since 2019.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/10 bg-[#243430] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Heather Bush and Anthony Bush</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EFE6]/72">
                  Both owners are Enrolled Agents. They bought the family tax business in late 2019.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#243430] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Five Points Tax Service</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EFE6]/72">
                  The predecessor firm started in 1981. It was renamed Premier Accounting & Tax LLC in 2019.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="premier-consult" className="bg-[#E8E0D2]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A38] uppercase">Office</p>
              <h2 id="premier-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the office, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A46]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the office
                number to speak with Premier Accounting & Tax LLC directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="premier-contact" className="scroll-mt-24 border-t border-[#0E1A2B]/10 bg-[#FBFAF6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A38] uppercase">Newnan, GA</p>
              <h2 id="premier-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Franklin Road, Suite A.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#3E4A46]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#0E1A2B]/10 bg-[#F4EFE6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A38] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4A46]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#0E1A2B]/10 bg-[#0E1A2B] p-6 text-[#F4EFE6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08D57] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#B08D57]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#0E1A2B]/10 bg-[#F4EFE6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A38] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all text-base underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0E1A2B] text-[#F4EFE6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Premier Accounting & Tax LLC</p>
            <p className="mt-2 text-sm text-[#F4EFE6]/65">Newnan, GA · Roots back to 1981</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EFE6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Office inquiry" />
    </div>
  )
}

function LedgerMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#B08D57]/28" fill="none" aria-hidden>
      <rect x="110" y="70" width="200" height="270" stroke="currentColor" strokeWidth="1.4" />
      <path d="M140 120h140M140 160h140M140 200h110M140 240h140M140 280h90" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    tax: <path d="M7 5h10v14H7zM9 9h6M9 12h6M9 15h4" />,
    estate: <path d="M6 18V9l6-4 6 4v9H6Zm4 0v-5h4v5" />,
    notary: <path d="M8 6h8v4H8zM7 10h10v8H7z" />,
    books: <path d="M6 6h5v12H6zM13 6h5v12h-5z" />,
    payroll: <path d="M5 8h14v10H5zM8 12h8M8 15h5" />,
    consult: <path d="M6 7h12v8H10l-4 3V7Z" />,
    statement: <path d="M7 5h10v14H7zM9 9h6M9 12h6M9 15h3" />,
    sales: <path d="M6 16 12 6l6 10H6Zm6-3v.1" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.premier-page { color-scheme: light; }
.premier-ledger {
  background:
    radial-gradient(circle at 18% 16%, rgba(176,141,87,0.16), transparent 30%),
    linear-gradient(rgba(176,141,87,0.07) 1px, transparent 1px),
    linear-gradient(180deg, #0E1A2B 0%, #122033 100%);
  background-size: auto, 100% 28px, auto;
}
`
