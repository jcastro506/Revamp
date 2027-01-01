"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "campers-page"
const TEL = "tel:+18634484254"

const THEME: ConsultTheme = {
  ink: "#1E3A32",
  paper: "#FFF6E4",
  accent: "#E07A3D",
  muted: "#4A5C54",
  surface: "#FFFCF6",
  field: "#FFF6E4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All programs" },
  { id: "day", label: "Daytime care" },
  { id: "school", label: "School-year & summer" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Pre-K": {
    category: "day",
    icon: "prek",
    note: "Pre-K at Happy Campers Playcare & Learning Center in Wauchula.",
  },
  "After-school care": {
    category: "school",
    icon: "after",
    note: "After-school care. The center serves students from WES, NWES and ZSE schools.",
  },
  "Summer care for grades K–5": {
    category: "school",
    icon: "summer",
    note: "Summer care for grades K–5.",
  },
  "Full-time child care": {
    category: "day",
    icon: "full",
    note: "Full-time child care at the Wauchula center.",
  },
}

type IconName = "prek" | "after" | "summer" | "full"

const SCHOOLS = ["WES", "NWES", "ZSE"] as const

export function HappyCampersPlaycareLearningCenterWauchulaPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "day" as const, icon: "full" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div
      className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#FFF6E4] text-[#1E3A32] selection:bg-[#F2C14E]/40 ${reduced ? "" : "pv-on"}`}
    >
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E07A3D]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1E3A32" foreground="#FFF6E4" accent="#F2C14E" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#1E3A32]/10 bg-[#FFF6E4]/94 shadow-[0_12px_40px_rgba(30,58,50,0.1)] backdrop-blur-md"
            : "border-[#1E3A32]/10 bg-[#FFF6E4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] sm:text-[1.35rem]`}>Happy Campers</p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.2em] text-[#C45A28] uppercase">Playcare · Wauchula</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1E3A32]/75 lg:flex" aria-label="Preview sections">
            <a href="#programs" className="transition-colors hover:text-[#C45A28]">
              Programs
            </a>
            <a href="#license" className="transition-colors hover:text-[#C45A28]">
              License
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C45A28]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1E3A32]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#E07A3D] sm:px-3.5 sm:text-[12px]"
            >
              Note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#1E3A32] px-3.5 text-[13px] font-semibold text-[#FFF6E4] transition hover:bg-[#2A4E44] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="campers-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="campers-dots pointer-events-none absolute inset-0 opacity-50" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-6 -right-8 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <SunTentMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C45A28] uppercase">
                Child care & learning center · Wauchula, FL
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,9vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Pre-K, after-school,
                <span className="mt-1 block italic text-[#C45A28]">and summer care.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#4A5C54]">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm font-semibold tracking-[0.04em] text-[#1E3A32]">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#E07A3D] px-6 text-base font-semibold tracking-tight text-[#1E3A32] transition hover:-translate-y-0.5 hover:bg-[#F2C14E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#1E3A32]/20 px-6 text-base font-semibold tracking-tight transition hover:-translate-y-0.5 hover:border-[#E07A3D] hover:text-[#C45A28]"
                >
                  Prepare a family note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative overflow-hidden border border-[#1E3A32]/12 bg-[#1E3A32] p-6 text-[#FFF6E4] shadow-[0_24px_70px_rgba(30,58,50,0.22)]">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-[#F2C14E]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F2C14E] uppercase">State-licensed</p>
              <p className={`${display} mt-3 text-5xl tracking-[-0.05em]`}>105</p>
              <p className="mt-2 text-sm leading-relaxed text-[#FFF6E4]/78">Capacity for up to 105 children.</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#FFF6E4]/55 uppercase">Center</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#FFF6E4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#F2C14E]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#FFF6E4]/55 uppercase">Owner</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
        </section>

        <section className="bg-[#1E3A32] text-[#FFF6E4]">
          <ul className="mx-auto grid max-w-6xl gap-px bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1E3A32] px-5 py-5 text-[13px] leading-relaxed text-[#FFF6E4]/90 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="programs" aria-labelledby="campers-programs" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A28] uppercase">Programs</p>
              <h2 id="campers-programs" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Four programs under one roof.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5C54]">
                Filter by daytime care or school-year and summer programs. Every listing here is a verified offering of the
                center.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Program groups">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`campers-tab-${tab.id}`}
                    aria-controls="campers-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#1E3A32] text-[#FFF6E4]"
                        : "border border-[#1E3A32]/15 bg-[#FFFCF6] hover:border-[#E07A3D]/60"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="campers-panel"
              role="tabpanel"
              aria-labelledby={`campers-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1E3A32]/10 bg-[#FFFCF6] p-6 shadow-[0_12px_30px_rgba(30,58,50,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#E07A3D]/55"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E07A3D]/35 bg-[#FFF6E4] text-[#C45A28] transition group-hover:bg-[#1E3A32] group-hover:text-[#F2C14E]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.5rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5C54]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="license" aria-labelledby="campers-license" className="scroll-mt-24 bg-[#F2C14E]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1E3A32]/70 uppercase">Florida DCF license</p>
              <h2 id="campers-license" className={`${display} mt-3 max-w-xl text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.96] tracking-[-0.04em] text-[#1E3A32]`}>
                Licensed since 2020, with room for 105 children.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#1E3A32]/80">
                Happy Campers Playcare & Learning Center is a state-licensed child care center. Call {lead.phone} to ask
                about Pre-K, after-school care, summer care, or full-time care.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="border border-[#1E3A32]/15 bg-[#FFF6E4] p-6">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C45A28] uppercase">Schools served</p>
              <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>WES, NWES and ZSE</p>
              <ul className="mt-5 grid grid-cols-3 gap-2">
                {SCHOOLS.map((school) => (
                  <li
                    key={school}
                    className="flex min-h-14 items-center justify-center border border-[#1E3A32]/12 bg-white text-sm font-semibold tracking-[0.12em]"
                  >
                    {school}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-[#4A5C54]">Serves students from WES, NWES and ZSE schools.</p>
            </Reveal>
          </div>
        </section>

        {lead.hours ? (
          <section className="bg-[#E07A3D] text-[#1E3A32]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Hours</p>
                <p className={`${display} mt-2 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section aria-labelledby="campers-consult" className="bg-[#FFF6E4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A28] uppercase">Families</p>
              <h2 id="campers-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the center, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5C54]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Happy Campers Playcare
                & Learning Center.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#1E3A32] px-5 text-sm font-semibold text-[#FFF6E4]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1E3A32]/20 px-5 text-sm font-semibold"
                >
                  Open family drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="campers-contact" className="scroll-mt-24 border-t border-[#1E3A32]/10 bg-[#FFFCF6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A28] uppercase">Wauchula, FL</p>
              <h2 id="campers-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                Visit or call the center.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1E3A32]/10 bg-[#FFF6E4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C45A28] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A5C54]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1E3A32]/10 bg-[#1E3A32] p-6 text-[#FFF6E4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F2C14E] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#F2C14E]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-3 text-sm text-[#FFF6E4]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1E3A32]/10 bg-[#FFF6E4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C45A28] uppercase">Owner</p>
                  <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{lead.principal}</p>
                  {lead.established ? <p className="mt-3 text-sm text-[#4A5C54]">{lead.established}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1E3A32] text-[#FFF6E4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Happy Campers Playcare & Learning Center</p>
            <p className="mt-2 text-sm text-[#FFF6E4]/65">Wauchula, FL · Owner Amanda Carlton</p>
          </div>
          <PreviewCredit
            slug={lead.slug}
            className="max-w-md text-xs leading-7 text-[#FFF6E4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Family preview note"
      />
    </div>
  )
}

function SunTentMark() {
  return (
    <svg viewBox="0 0 360 360" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="250" cy="88" r="42" stroke="#E07A3D" strokeWidth="1.6" opacity="0.45" />
      <path d="M250 28v16M250 132v16M190 88h16M294 88h16" stroke="#E07A3D" strokeWidth="1.4" opacity="0.4" />
      <path d="M78 248 180 118l102 130H78Z" stroke="#1E3A32" strokeWidth="1.6" opacity="0.22" />
      <path d="M180 118v130" stroke="#1E3A32" strokeWidth="1.3" opacity="0.2" />
      <path d="M118 248c18-28 46-28 64 0" stroke="#E07A3D" strokeWidth="1.4" opacity="0.35" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    prek: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1.5-4 10.5-4 12 0" />
      </>
    ),
    after: (
      <>
        <path d="M5 11 12 5l7 6" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    summer: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.5 6.5l1.4 1.4M16.1 16.1l1.4 1.4M17.5 6.5l-1.4 1.4M7.9 16.1 6.5 17.5" />
      </>
    ),
    full: (
      <>
        <rect x="5" y="6" width="14" height="13" rx="2" />
        <path d="M8 6V5h8v1M9 12h6" />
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
.campers-page { color-scheme: light; }
.campers-wash {
  background:
    radial-gradient(circle at 88% 8%, rgba(242,193,78,0.42), transparent 34%),
    radial-gradient(circle at 8% 78%, rgba(224,122,61,0.16), transparent 30%),
    linear-gradient(180deg, #FFF6E4 0%, #FFEFD0 100%);
}
.campers-dots {
  background-image: radial-gradient(rgba(30,58,50,0.12) 1px, transparent 1px);
  background-size: 22px 22px;
}
`
