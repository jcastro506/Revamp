"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "halsi-page"
const TEL = "tel:+15202967881"

const THEME: ConsultTheme = {
  ink: "#1B3A3A",
  paper: "#F6EFE4",
  accent: "#A24E32",
  muted: "#4A5550",
  surface: "#FBF7F0",
  field: "#F6EFE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All coverage" },
  { id: "health", label: "Health & Medicare" },
  { id: "other", label: "Auto, life & home" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Group health insurance": {
    category: "health",
    icon: "group",
    note: "Group health insurance from HalSi Insurance Services in Tucson.",
  },
  "Individual health insurance": {
    category: "health",
    icon: "person",
    note: "Individual health insurance. HalSi compares plans from many insurance companies.",
  },
  "Medicare supplements": {
    category: "health",
    icon: "medicare",
    note: "Medicare supplements. Free Medicare consultations.",
  },
  "Medicare Advantage": {
    category: "health",
    icon: "advantage",
    note: "Medicare Advantage from the independent Tucson broker.",
  },
  "Auto insurance": {
    category: "other",
    icon: "auto",
    note: "Auto insurance from HalSi Insurance Services.",
  },
  "Life insurance": {
    category: "other",
    icon: "life",
    note: "Life insurance. Virtual meetings available.",
  },
  "Home insurance": {
    category: "other",
    icon: "home",
    note: "Home insurance from the locally owned Tucson agency.",
  },
}

type IconName = "group" | "person" | "medicare" | "advantage" | "auto" | "life" | "home"

const HOURS_ROWS = [
  { day: "Monday–Thursday", time: "8:30 a.m.–4:00 p.m." },
  { day: "Friday", time: "8:30 a.m.–2:00 p.m." },
  { day: "Saturday", time: "By appointment" },
  { day: "Sunday", time: "Closed" },
] as const

export function HalSiInsuranceServicesPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "health" as const, icon: "person" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6EFE4] text-[#1B3A3A] selection:bg-[#C46A45]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C46A45]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1B3A3A" foreground="#F6EFE4" accent="#C46A45" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#1B3A3A]/10 bg-[#F6EFE4]/94 shadow-[0_12px_40px_rgba(27,58,58,0.1)] backdrop-blur-md" : "border-[#1B3A3A]/10 bg-[#F6EFE4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] sm:text-[1.35rem]`}>HalSi</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#A24E32] uppercase">Insurance · Tucson · Since 1992</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1B3A3A]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#A24E32]">
              Coverage
            </a>
            <a href="#hours" className="transition-colors hover:text-[#A24E32]">
              Hours
            </a>
            <a href="#agency" className="transition-colors hover:text-[#A24E32]">
              Agency
            </a>
            <a href="#contact" className="transition-colors hover:text-[#A24E32]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1B3A3A]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#C46A45]"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#1B3A3A] px-3.5 text-[13px] font-semibold text-[#F6EFE4] transition hover:bg-[#244848] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="halsi-desert pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <MesaMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.22em] text-[#A24E32] uppercase">
                Health & independent insurance · Tucson, AZ · Southern Arizona
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.7rem,8vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Many carriers.
                <span className="mt-2 block italic text-[#A24E32]">One local broker.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#4A5550]">
                HalSi Insurance Services is locally owned since 1992. The independent broker represents many carriers
                and compares plans from many insurance companies.
              </p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#4A5550]">
                  Established in 1992 by {lead.principal}.
                </p>
              ) : null}
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-5 mt-3 max-w-xl text-sm leading-relaxed text-[#4A5550]">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-6 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C46A45] px-6 text-base font-semibold tracking-tight text-[#F6EFE4] transition hover:-translate-y-0.5 hover:bg-[#D47A55]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#1B3A3A]/25 px-6 text-base font-semibold tracking-tight transition hover:-translate-y-0.5 hover:border-[#C46A45] hover:text-[#A24E32]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in relative border border-[#C46A45]/35 bg-[#FBF7F0]/90 p-6 shadow-[0_24px_80px_rgba(27,58,58,0.08)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C46A45]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#A24E32] uppercase">Broadway Blvd.</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Suite 250</p>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5550]">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#4A5550]/80 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#A24E32]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#4A5550]/80 uppercase">Medicare</dt>
                  <dd className="mt-1">Free Medicare consultations</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#4A5550]/80 uppercase">Meetings</dt>
                  <dd className="mt-1">Virtual meetings available</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-[#1B3A3A]/10 bg-[#1B3A3A]/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#F6EFE4] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#1B3A3A]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" aria-labelledby="halsi-hours" className="scroll-mt-24 bg-[#C46A45] text-[#F6EFE4]">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F6EFE4]/75 uppercase">Hours</p>
                <h2 id="halsi-hours" className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>
                  {lead.hours}
                </h2>
              </Reveal>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {HOURS_ROWS.map((row, index) => (
                  <Reveal key={row.day} delay={reduced ? 0 : index * 60} as="li" className="border border-[#F6EFE4]/20 bg-[#1B3A3A]/20 px-5 py-4">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase">{row.day}</p>
                    <p className={`${display} mt-2 text-2xl leading-snug`}>{row.time}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="halsi-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A24E32] uppercase">Coverage</p>
              <h2 id="halsi-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Health, Medicare, auto, life, and home.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5550]">
                Filter the published coverage. HalSi Insurance Services compares plans from many insurance companies.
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
                    id={`halsi-tab-${tab.id}`}
                    aria-controls="halsi-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1B3A3A] text-[#F6EFE4]" : "border border-[#1B3A3A]/15 bg-[#FBF7F0] hover:border-[#C46A45]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="halsi-panel"
              role="tabpanel"
              aria-labelledby={`halsi-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1B3A3A]/10 bg-[#FBF7F0] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C46A45]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C46A45]/40 bg-[#F6EFE4] text-[#A24E32] transition group-hover:bg-[#1B3A3A] group-hover:text-[#E8B49A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#A24E32] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5550]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="agency" aria-labelledby="halsi-agency" className="scroll-mt-24 bg-[#1B3A3A] text-[#F6EFE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8B49A] uppercase">The agency</p>
              <h2 id="halsi-agency" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Established in 1992 by Sima Ehrich.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F6EFE4]/78">
                Sima Ehrich is President. HalSi Insurance Services is an independent broker representing many carriers,
                with free Medicare consultations and virtual meetings available.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/12 bg-[#244848] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>1992</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6EFE4]/72">Locally owned since 1992.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#244848] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Many carriers</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6EFE4]/72">Independent broker representing many carriers.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} className="border border-white/12 bg-[#244848] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Virtual</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6EFE4]/72">Virtual meetings available.</p>
              </Reveal>
            </div>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E8B49A] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="halsi-consult" className="bg-[#EADCC8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A24E32] uppercase">Call the office</p>
              <h2 id="halsi-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call HalSi, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5550]">
                This preview form does not send a request to a server. Call {lead.phone} to reach HalSi Insurance
                Services directly. Free Medicare consultations.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1B3A3A] px-5 text-sm font-semibold text-[#F6EFE4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="halsi-contact" className="scroll-mt-24 border-t border-[#1B3A3A]/10 bg-[#FBF7F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A24E32] uppercase">Tucson, AZ</p>
              <h2 id="halsi-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                7670 E. Broadway Blvd.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1B3A3A]/10 bg-[#F6EFE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A24E32] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A5550]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1B3A3A]/10 bg-[#1B3A3A] p-6 text-[#F6EFE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8B49A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#E8B49A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F6EFE4]/65">HalSi Insurance Services</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1B3A3A]/10 bg-[#F6EFE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A24E32] uppercase">Hours</p>
                  {lead.hours ? <p className={`${display} mt-3 text-xl leading-snug tracking-[-0.03em]`}>{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1B3A3A] text-[#F6EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>HalSi Insurance Services</p>
            <p className="mt-2 text-sm text-[#F6EFE4]/65">Tucson, AZ · Locally owned since 1992</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6EFE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Agency preview note" />
    </div>
  )
}

function MesaMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="168" cy="62" r="28" stroke="#C46A45" strokeWidth="1.4" opacity="0.45" />
      <path d="M18 168h204" stroke="#1B3A3A" strokeWidth="1.2" opacity="0.25" />
      <path d="M28 168 78 108h52l28 60" stroke="#C46A45" strokeWidth="1.4" opacity="0.4" />
      <path d="M118 168 158 124h54l20 44" stroke="#1B3A3A" strokeWidth="1.2" opacity="0.28" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    group: (
      <>
        <circle cx="8" cy="9" r="2.4" />
        <circle cx="16" cy="9" r="2.4" />
        <path d="M4 18c.6-3 3-4.5 4-4.5S11.4 15 12 18M12 18c.6-3 3-4.5 4-4.5S19.4 15 20 18" />
      </>
    ),
    person: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1-4 11-4 12 0" />
      </>
    ),
    medicare: (
      <>
        <rect x="5" y="4" width="14" height="16" rx="1.5" />
        <path d="M9 9h6M9 13h6M9 17h4" />
      </>
    ),
    advantage: (
      <>
        <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9Z" />
      </>
    ),
    auto: (
      <>
        <path d="M4 14h16l-1.5-5H5.5L4 14Z" />
        <circle cx="7.5" cy="17.5" r="1.2" />
        <circle cx="16.5" cy="17.5" r="1.2" />
      </>
    ),
    life: (
      <>
        <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9Z" />
        <path d="M12 8v5" />
      </>
    ),
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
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
.halsi-page { color-scheme: light; }
.halsi-desert {
  background:
    radial-gradient(circle at 86% 8%, rgba(196,106,69,0.22), transparent 32%),
    radial-gradient(circle at 10% 90%, rgba(27,58,58,0.08), transparent 28%),
    repeating-linear-gradient(115deg, rgba(196,106,69,0.05) 0 1px, transparent 1px 26px),
    linear-gradient(180deg, #F6EFE4 0%, #EFE4D4 100%);
}
`
