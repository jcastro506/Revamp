"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "vago-page"
const TEL = "tel:+14406553505"

const THEME: ConsultTheme = {
  ink: "#122033",
  paper: "#F3EDE2",
  accent: "#8A6230",
  muted: "#3E4C5C",
  surface: "#FBF7F0",
  field: "#F3EDE2",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All coverage" },
  { id: "benefits", label: "Benefits & health" },
  { id: "personal", label: "Personal lines" },
  { id: "business", label: "Employers" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Employee benefits": {
    category: "benefits",
    icon: "benefits",
    note: "Employee benefits from Vago Insurance Agency in Strongsville. Christy Vago has 30 years of employee benefits experience.",
  },
  "Health insurance": {
    category: "benefits",
    icon: "health",
    note: "Health insurance guidance for residents and employers in northeast Ohio.",
  },
  Medicare: {
    category: "benefits",
    icon: "medicare",
    note: "Medicare guidance from the Strongsville agency.",
  },
  "Life and disability insurance": {
    category: "personal",
    icon: "life",
    note: "Life and disability insurance from Vago Insurance Agency.",
  },
  "Auto insurance": {
    category: "personal",
    icon: "auto",
    note: "Auto insurance for residents served by the Strongsville agency.",
  },
  "Home insurance": {
    category: "personal",
    icon: "home",
    note: "Home insurance from Vago Insurance Agency on Pearl Road.",
  },
  "Commercial insurance": {
    category: "business",
    icon: "commercial",
    note: "Commercial insurance for employers in northeast Ohio.",
  },
  "401(k) solutions": {
    category: "business",
    icon: "retire",
    note: "401(k) solutions from the founder- and partner-led agency.",
  },
}

type IconName = "benefits" | "health" | "medicare" | "life" | "auto" | "home" | "commercial" | "retire"

const HOURS_ROWS = [
  { day: "Weekdays", time: "9:00 a.m.–5:00 p.m." },
  { day: "Saturdays", time: "By appointment" },
  { day: "Weekday evenings", time: "By appointment" },
] as const

export function VagoInsuranceAgencyStrongsvillePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "personal" as const, icon: "home" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EDE2] text-[#122033] selection:bg-[#C4A15A]/35 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A15A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#0E1C2F" foreground="#F3EDE2" accent="#C4A15A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A15A]/25 bg-[#0E1C2F]/94 shadow-[0_12px_40px_rgba(8,16,28,0.28)] backdrop-blur-md" : "border-white/10 bg-[#0E1C2F]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3EDE2] sm:text-[1.35rem]`}>
              Vago Insurance
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Strongsville · Since 1997</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EDE2]/78 lg:flex" aria-label="Preview sections">
            <a href="#coverage" className="transition-colors hover:text-[#C4A15A]">
              Coverage
            </a>
            <a href="#agency" className="transition-colors hover:text-[#C4A15A]">
              The agency
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C4A15A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EDE2] uppercase transition hover:border-[#C4A15A] hover:bg-[#C4A15A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A15A] px-3.5 text-[13px] font-semibold tracking-tight text-[#0E1C2F] transition hover:bg-[#D4B36E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#0E1C2F] text-[#F3EDE2]">
          <div className="vago-sky pointer-events-none absolute inset-0" aria-hidden />
          <div className="vago-grain pointer-events-none absolute inset-0" aria-hidden />
          <div className="vago-ledger pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-4 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <ShieldMark />
          </div>
          <p className={`${display} pointer-events-none absolute top-8 left-4 hidden text-[8.5rem] leading-none tracking-[-0.08em] text-white/[0.04] lg:block`} aria-hidden>
            1997
          </p>

          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-24 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(17rem,0.8fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A15A] uppercase">
                Insurance agency · Strongsville, OH
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.7rem)] leading-[0.9] tracking-[-0.045em]`}>
                Northeast Ohio coverage,
                <span className="mt-2 block italic text-[#E4C98A]">since 1997.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EDE2]/78">
                Vago Insurance Agency was founded by Spenser Vago in 1997. The founder- and partner-led agency serves
                residents and employers in northeast Ohio from 12645 Pearl Rd.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A15A] px-6 text-base font-semibold tracking-tight text-[#0E1C2F] transition hover:-translate-y-0.5 hover:bg-[#D4B36E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EDE2]/30 px-6 text-base font-semibold tracking-tight text-[#F3EDE2] transition hover:-translate-y-0.5 hover:border-[#C4A15A] hover:text-[#C4A15A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>

            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A15A]/35 bg-[#17304A]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A15A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Pearl Road office</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>12645 Pearl Rd</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE2]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE2]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE2]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>

          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#0E1C2F] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EDE2]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="coverage" aria-labelledby="vago-coverage" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Published coverage</p>
              <h2 id="vago-coverage" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Benefits, health, Medicare, and personal and commercial lines.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4C5C]">
                Filter the verified list. Vago Insurance Agency serves residents and employers in northeast Ohio. Call the
                office for coverage questions.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Coverage categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`vago-tab-${tab.id}`}
                    aria-controls="vago-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#0E1C2F] text-[#F3EDE2]" : "border border-[#122033]/15 bg-[#FBF7F0] hover:border-[#C4A15A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="vago-panel" role="tabpanel" aria-labelledby={`vago-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#122033]/10 bg-[#FBF7F0] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4A15A]/55"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A15A]/35 bg-[#F3EDE2] text-[#8A6230] transition group-hover:bg-[#0E1C2F] group-hover:text-[#C4A15A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4C5C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="agency" aria-labelledby="vago-agency" className="scroll-mt-24 bg-[#0E1C2F] text-[#F3EDE2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A15A] uppercase">Founder- and partner-led</p>
              <h2 id="vago-agency" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Spenser Vago and Christy Vago.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3EDE2]/78">
                Spenser Vago founded the agency in 1997. Agency partner Christy Vago has 30 years of employee benefits
                experience. Together they offer employee benefits, health insurance and Medicare guidance.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/12 bg-[#17304A] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A15A] uppercase">Founder</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Spenser Vago</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE2]/78">Founded Vago Insurance Agency in 1997.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#17304A] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A15A] uppercase">Agency partner</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Christy Vago</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE2]/78">30 years of employee benefits experience.</p>
              </Reveal>
            </div>
            <Reveal className="mt-8">
              <div className="grid gap-4 border border-[#C4A15A]/30 bg-[#122033] p-6 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:items-center">
                <p className={`${display} text-[clamp(3.4rem,10vw,5.4rem)] leading-none tracking-[-0.06em] text-[#C4A15A]`}>Ten</p>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A15A] uppercase">Licensed states</p>
                  <p className="mt-2 text-base leading-relaxed text-[#F3EDE2]/82">
                    The agency says it is licensed in ten states. Service is offered for Strongsville and northeast Ohio.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="hours" aria-labelledby="vago-hours" className="scroll-mt-24 bg-[#E8DCC6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Office hours</p>
              <h2 id="vago-hours" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Weekdays on Pearl Road. Evenings and Saturdays by appointment.
              </h2>
              {lead.hours ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3E4C5C]">{lead.hours}</p> : null}
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {HOURS_ROWS.map((row, index) => (
                <Reveal key={row.day} delay={reduced ? 0 : index * 70} as="li" className="border border-[#122033]/10 bg-[#FBF7F0] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">{row.day}</p>
                  <p className={`${display} mt-2 text-2xl tracking-[-0.03em]`}>{row.time}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8A6230] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="vago-consult" className="bg-[#F3EDE2]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Call the agency</p>
              <h2 id="vago-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Vago Insurance Agency, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4C5C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Vago Insurance Agency
                directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#0E1C2F] px-5 text-sm font-semibold text-[#F3EDE2]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="vago-contact" className="scroll-mt-24 border-t border-[#122033]/10 bg-[#FBF7F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Strongsville, OH</p>
              <h2 id="vago-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                12645 Pearl Rd.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#122033]/10 bg-[#F3EDE2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4C5C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#122033]/10 bg-[#0E1C2F] p-6 text-[#F3EDE2]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A15A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#F3EDE2]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0E1C2F] text-[#F3EDE2]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Vago Insurance Agency</p>
            <p className="mt-2 text-sm text-[#F3EDE2]/65">Strongsville, OH · Serving northeast Ohio since 1997</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EDE2]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Insurance preview note" />
    </div>
  )
}

function ShieldMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A15A]/28" fill="none" aria-hidden>
      <path d="M210 48 86 96v92c0 78 52 132 124 156 72-24 124-78 124-156V96L210 48Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M210 92 128 124v62c0 52 34 90 82 108 48-18 82-56 82-108v-62L210 92Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M168 210h84M210 168v84" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    benefits: (
      <>
        <circle cx="8" cy="9" r="2.2" />
        <circle cx="16" cy="9" r="2.2" />
        <path d="M4.5 18c.6-3 2.2-4.5 3.5-4.5S11 15 11.5 18M12.5 18c.6-3 2.2-4.5 3.5-4.5S19.4 15 20 18" />
      </>
    ),
    health: (
      <>
        <path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20Z" />
      </>
    ),
    medicare: (
      <>
        <rect x="5" y="4" width="14" height="16" rx="1.5" />
        <path d="M9 9h6M9 13h6M9 17h3" />
      </>
    ),
    life: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
    auto: (
      <>
        <path d="M4 15h16l-1.4-5.2A2 2 0 0 0 16.7 8H7.3a2 2 0 0 0-1.9 1.8L4 15Z" />
        <circle cx="7.5" cy="16.5" r="1.4" />
        <circle cx="16.5" cy="16.5" r="1.4" />
      </>
    ),
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    commercial: (
      <>
        <path d="M4 20V8l8-4 8 4v12" />
        <path d="M9 20v-6h6v6" />
      </>
    ),
    retire: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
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
.vago-page { color-scheme: light; }
.vago-sky {
  background:
    radial-gradient(circle at 78% 12%, rgba(196,161,90,0.24), transparent 28%),
    radial-gradient(circle at 16% 84%, rgba(72,110,150,0.16), transparent 32%),
    linear-gradient(180deg, #0E1C2F 0%, #0A1624 100%);
}
.vago-ledger {
  background-image: repeating-linear-gradient(90deg, rgba(243,237,226,0.035) 0 1px, transparent 1px 42px);
}
.vago-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
