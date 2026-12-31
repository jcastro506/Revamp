"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "wba-page"
const TEL = "tel:+14127512200"

const THEME: ConsultTheme = {
  ink: "#14202C",
  paper: "#F3EBDD",
  accent: "#8A6230",
  muted: "#3E4A56",
  surface: "#FBF6EC",
  field: "#F3EBDD",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the agency" },
  { id: "insurance", label: "Insurance" },
  { id: "realestate", label: "Real estate" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Auto insurance": {
    category: "insurance",
    icon: "auto",
    note: "Auto insurance from Wilson Baum Agency, Inc. Free insurance quotes.",
  },
  "Homeowners insurance": {
    category: "insurance",
    icon: "home",
    note: "Homeowners insurance from the McKeesport agency.",
  },
  "Commercial insurance": {
    category: "insurance",
    icon: "shop",
    note: "Commercial insurance. Insurance and real estate sit under one agency.",
  },
  "Home buying assistance": {
    category: "realestate",
    icon: "buy",
    note: "Home buying assistance. The agency has a Howard Hanna real estate affiliation.",
  },
  "Home selling assistance": {
    category: "realestate",
    icon: "sell",
    note: "Home selling assistance from Wilson Baum Agency, Inc.",
  },
  "Free market analysis": {
    category: "realestate",
    icon: "chart",
    note: "Free market analysis from the McKeesport real estate desk.",
  },
}

type IconName = "auto" | "home" | "shop" | "buy" | "sell" | "chart"

const INSURANCE_HOURS = [
  { day: "Monday–Friday", time: "8:00 a.m.–4:30 p.m." },
] as const

const REAL_ESTATE_HOURS = [
  { day: "Monday–Friday", time: "8:30 a.m.–4:30 p.m." },
  { day: "Saturday–Sunday", time: "Closed" },
] as const

export function WilsonBaumAgencyPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "insurance" as const, icon: "home" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EBDD] text-[#14202C] selection:bg-[#B08A45]/35 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B08A45]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#14202C" foreground="#F3EBDD" accent="#B08A45" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#B08A45]/25 bg-[#14202C]/94 shadow-[0_12px_40px_rgba(12,18,28,0.3)] backdrop-blur-md" : "border-white/10 bg-[#14202C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F3EBDD] sm:text-[1.3rem]`}>
              Wilson Baum
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#B08A45] uppercase">Agency · McKeesport, PA</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EBDD]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#B08A45]">
              Services
            </a>
            <a href="#hours" className="transition-colors hover:text-[#B08A45]">
              Hours
            </a>
            <a href="#agency" className="transition-colors hover:text-[#B08A45]">
              Agency
            </a>
            <a href="#contact" className="transition-colors hover:text-[#B08A45]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#B08A45]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EBDD] uppercase transition hover:border-[#B08A45] hover:bg-[#B08A45]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B08A45] px-3.5 text-[13px] font-semibold tracking-tight text-[#14202C] transition hover:bg-[#C49A55] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#14202C] text-[#F3EBDD]">
          <div className="wba-ledger pointer-events-none absolute inset-0" aria-hidden />
          <div className="wba-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-10 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block"
            aria-hidden
          >
            <LedgerMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#B08A45] uppercase">
                Insurance & real estate · McKeesport, PA · Since 1933
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                One agency.
                <span className="mt-2 block italic text-[#E4D2B0]">Insurance and real estate.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EBDD]/78">
                Wilson Baum Agency, Inc. is family owned since 1933. The McKeesport office keeps insurance and real
                estate under one agency, with free insurance quotes.
              </p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#F3EBDD]/70">{lead.principal} is Broker / Owner.</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#B08A45] px-6 text-base font-semibold tracking-tight text-[#14202C] transition hover:-translate-y-0.5 hover:bg-[#C49A55]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EBDD]/30 px-6 text-base font-semibold tracking-tight text-[#F3EBDD] transition hover:-translate-y-0.5 hover:border-[#B08A45] hover:text-[#B08A45]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#B08A45]/35 bg-[#1C2C3C]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B08A45]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B08A45] uppercase">Long Run Road</p>
              <p className={`${display} mt-3 text-[clamp(3.4rem,8vw,4.6rem)] leading-none tracking-[-0.05em]`}>1933</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F3EBDD]/75">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EBDD]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#B08A45]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EBDD]/55 uppercase">Affiliation</dt>
                  <dd className="mt-1">Howard Hanna real estate affiliation</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#14202C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EBDD]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="hours" aria-labelledby="wba-hours" className="scroll-mt-24 bg-[#E7DCC8]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Two desks, two clocks</p>
              <h2 id="wba-hours" className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                Insurance hours and real estate hours.
              </h2>
              {lead.hours ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3E4A56]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-[#14202C]/10 bg-[#FBF6EC] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">Insurance</p>
                <ul className="mt-4 space-y-3">
                  {INSURANCE_HOURS.map((row) => (
                    <li key={row.day} className="flex items-baseline justify-between gap-4 border-b border-[#14202C]/10 pb-3">
                      <span className="text-sm">{row.day}</span>
                      <span className={`${display} text-xl tracking-[-0.03em]`}>{row.time}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-[#14202C]/10 bg-[#14202C] p-6 text-[#F3EBDD]">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08A45] uppercase">Real estate</p>
                <ul className="mt-4 space-y-3">
                  {REAL_ESTATE_HOURS.map((row) => (
                    <li key={row.day} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                      <span className="text-sm text-[#F3EBDD]/80">{row.day}</span>
                      <span className={`${display} text-xl tracking-[-0.03em]`}>{row.time}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="services" aria-labelledby="wba-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">The work</p>
              <h2 id="wba-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Auto, home, commercial, and the real estate desk.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4A56]">
                Filter the published services. Every item listed here is taken from Wilson Baum Agency, Inc.
              </p>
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
                    id={`wba-tab-${tab.id}`}
                    aria-controls="wba-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#14202C] text-[#F3EBDD]" : "border border-[#14202C]/15 bg-[#FBF6EC] hover:border-[#B08A45]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="wba-panel"
              role="tabpanel"
              aria-labelledby={`wba-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#14202C]/10 bg-[#FBF6EC] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#B08A45]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#B08A45]/40 bg-[#F3EBDD] text-[#8A6230] transition group-hover:bg-[#14202C] group-hover:text-[#B08A45]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4A56]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="agency" aria-labelledby="wba-agency" className="scroll-mt-24 bg-[#14202C] text-[#F3EBDD]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B08A45] uppercase">The agency</p>
              <h2 id="wba-agency" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Family owned since 1933.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3EBDD]/78">
                Robert W. Baum is Broker / Owner. The agency says many clients are repeat customers or referrals.
                Howard Hanna is named here as a real estate affiliation, in text only.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/12 bg-[#1C2C3C] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>1933</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/72">Family owned since 1933.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#1C2C3C] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>One agency</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/72">Insurance and real estate under one agency.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} className="border border-white/12 bg-[#1C2C3C] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Free quotes</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/72">Free insurance quotes from the McKeesport office.</p>
              </Reveal>
            </div>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B08A45] uppercase">Service area</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {lead.serviceArea.map((area) => (
                  <li key={area} className="border border-white/15 px-3 py-2 text-sm text-[#F3EBDD]/86">
                    {area}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="wba-consult" className="bg-[#E7DCC8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Call the agency</p>
              <h2 id="wba-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Wilson Baum, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A56]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Wilson Baum Agency, Inc.
                directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#14202C] px-5 text-sm font-semibold text-[#F3EBDD]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="wba-contact" className="scroll-mt-24 border-t border-[#14202C]/10 bg-[#FBF6EC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">McKeesport, PA</p>
              <h2 id="wba-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                314 Long Run Road.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#14202C]/10 bg-[#F3EBDD] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4A56]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#14202C]/10 bg-[#14202C] p-6 text-[#F3EBDD]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08A45] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#B08A45]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F3EBDD]/65">Wilson Baum Agency, Inc.</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#14202C]/10 bg-[#F3EBDD] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">Hours</p>
                  {lead.hours ? <p className={`${display} mt-3 text-xl leading-snug tracking-[-0.03em]`}>{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#14202C] text-[#F3EBDD]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Wilson Baum Agency, Inc.</p>
            <p className="mt-2 text-sm text-[#F3EBDD]/65">McKeesport, PA · Family owned since 1933</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EBDD]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Agency preview note" />
    </div>
  )
}

function LedgerMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#B08A45]/28" fill="none" aria-hidden>
      <rect x="78" y="62" width="264" height="296" stroke="currentColor" strokeWidth="1.2" />
      <path d="M78 118h264M78 174h264M78 230h264M78 286h264" stroke="currentColor" strokeWidth="1" />
      <path d="M148 62v296" stroke="currentColor" strokeWidth="1" />
      <circle cx="210" cy="210" r="46" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    auto: (
      <>
        <path d="M4 14h16l-1.5-5H5.5L4 14Z" />
        <circle cx="7.5" cy="17.5" r="1.2" />
        <circle cx="16.5" cy="17.5" r="1.2" />
      </>
    ),
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    shop: (
      <>
        <rect x="4" y="8" width="16" height="11" />
        <path d="M8 8V5h8v3" />
      </>
    ),
    buy: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
        <path d="M12 13v4M10 15h4" />
      </>
    ),
    sell: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
        <path d="M9 15h6" />
      </>
    ),
    chart: (
      <>
        <path d="M5 19V9M12 19V5M19 19v-7" />
        <path d="M4 19h16" />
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
.wba-page { color-scheme: light; }
.wba-ledger {
  background:
    radial-gradient(circle at 82% 8%, rgba(176,138,69,0.18), transparent 30%),
    repeating-linear-gradient(0deg, rgba(176,138,69,0.07) 0 1px, transparent 1px 28px),
    linear-gradient(180deg, #14202C 0%, #101820 100%);
}
.wba-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
