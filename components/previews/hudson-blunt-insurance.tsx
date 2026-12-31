"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "hbi-page"
const TEL = "tel:+18044625770"

const THEME: ConsultTheme = {
  ink: "#1A2740",
  paper: "#F3EEE4",
  accent: "#8A6230",
  muted: "#3E4A5C",
  surface: "#FBF7F0",
  field: "#F3EEE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All coverage" },
  { id: "personal", label: "Personal" },
  { id: "property", label: "Property & water" },
  { id: "planning", label: "Business & planning" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Auto insurance": {
    category: "personal",
    icon: "auto",
    note: "Auto insurance from Hudson-Blunt Insurance Agency, Inc. in Lively.",
  },
  "Home insurance": {
    category: "property",
    icon: "home",
    note: "Home insurance. The agency compares policies from multiple insurers.",
  },
  "Boat insurance": {
    category: "property",
    icon: "boat",
    note: "Boat insurance for the Northern Neck of Virginia.",
  },
  "Commercial insurance": {
    category: "planning",
    icon: "biz",
    note: "Commercial insurance from the independent Lively agency.",
  },
  "Umbrella insurance": {
    category: "personal",
    icon: "umbrella",
    note: "Umbrella insurance from Hudson-Blunt Insurance Agency, Inc.",
  },
  "Health insurance": {
    category: "personal",
    icon: "health",
    note: "Health insurance from the Lively agency.",
  },
  Annuities: {
    category: "planning",
    icon: "annuity",
    note: "Annuities from Hudson-Blunt Insurance Agency, Inc.",
  },
  "Life insurance": {
    category: "planning",
    icon: "life",
    note: "Life insurance from the independent agency led by Billy Hudson.",
  },
  "Mobile home insurance": {
    category: "property",
    icon: "mobile",
    note: "Mobile home insurance from Hudson-Blunt Insurance Agency, Inc.",
  },
}

type IconName = "auto" | "home" | "boat" | "biz" | "umbrella" | "health" | "annuity" | "life" | "mobile"

export function HudsonBluntInsurancePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "personal" as const, icon: "home" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EEE4] text-[#1A2740] selection:bg-[#C4A574]/35 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A574]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1A2740" foreground="#F3EEE4" accent="#C4A574" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A574]/25 bg-[#1A2740]/94 shadow-[0_12px_40px_rgba(12,20,36,0.3)] backdrop-blur-md" : "border-white/10 bg-[#1A2740]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F3EEE4] sm:text-[1.3rem]`}>
              Hudson-Blunt
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">Insurance · Lively, VA</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EEE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#coverage" className="transition-colors hover:text-[#C4A574]">
              Coverage
            </a>
            <a href="#agency" className="transition-colors hover:text-[#C4A574]">
              Agency
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A574]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A574]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EEE4] uppercase transition hover:border-[#C4A574] hover:bg-[#C4A574]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A574] px-3.5 text-[13px] font-semibold tracking-tight text-[#1A2740] transition hover:bg-[#D4B584] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2740] text-[#F3EEE4]">
          <div className="hbi-tide pointer-events-none absolute inset-0" aria-hidden />
          <div className="hbi-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 -right-4 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <CompassMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A574] uppercase">
                Independent insurance · Lively, VA · Northern Neck
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Multiple companies.
                <span className="mt-2 block italic text-[#E4D2B0]">One local agency.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EEE4]/78">
                Hudson-Blunt Insurance Agency, Inc. is an independent agency representing multiple insurance companies.
                The agency compares policies from multiple insurers and serves Lively and the Northern Neck of Virginia.
              </p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#F3EEE4]/70">Local agency led by {lead.principal}.</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A574] px-6 text-base font-semibold tracking-tight text-[#1A2740] transition hover:-translate-y-0.5 hover:bg-[#D4B584]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EEE4]/30 px-6 text-base font-semibold tracking-tight text-[#F3EEE4] transition hover:-translate-y-0.5 hover:border-[#C4A574] hover:text-[#C4A574]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A574]/35 bg-[#223352]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A574]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">Mailing address</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>P.O. Box 99</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F3EEE4]/75">
                {lead.address}. This is a mailing address.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A574]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">In business</dt>
                  <dd className="mt-1">Over 40 years</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A2740] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EEE4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="coverage" aria-labelledby="hbi-coverage" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Coverage</p>
              <h2 id="hbi-coverage" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Auto, home, boat, and the rest of the list.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4A5C]">
                Filter the published coverage. Hudson-Blunt Insurance Agency, Inc. compares policies from multiple
                insurers.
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
                    id={`hbi-tab-${tab.id}`}
                    aria-controls="hbi-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1A2740] text-[#F3EEE4]" : "border border-[#1A2740]/15 bg-[#FBF7F0] hover:border-[#C4A574]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="hbi-panel" role="tabpanel" aria-labelledby={`hbi-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A2740]/10 bg-[#FBF7F0] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4A574]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A574]/40 bg-[#F3EEE4] text-[#8A6230] transition group-hover:bg-[#1A2740] group-hover:text-[#C4A574]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4A5C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="agency" aria-labelledby="hbi-agency" className="scroll-mt-24 bg-[#1A2740] text-[#F3EEE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A574] uppercase">The agency</p>
              <h2 id="hbi-agency" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Led by Billy Hudson.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3EEE4]/78">
                Billy Hudson and Jack Blunt acquired the agency in May 1995. Billy Hudson has owned it since Jack Blunt
                retired in 2004. The agency has been in business over 40 years.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/12 bg-[#223352] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">May 1995</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Billy Hudson and Jack Blunt</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EEE4]/72">Acquired the agency in May 1995.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#223352] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Since 2004</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Billy Hudson</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EEE4]/72">
                  Owner since Jack Blunt retired in 2004. Local agency led by Billy Hudson.
                </p>
              </Reveal>
            </div>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A574] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="hbi-consult" className="bg-[#E7DCC8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Call the agency</p>
              <h2 id="hbi-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Hudson-Blunt, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A5C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Hudson-Blunt Insurance
                Agency, Inc. directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1A2740] px-5 text-sm font-semibold text-[#F3EEE4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="hbi-contact" className="scroll-mt-24 border-t border-[#1A2740]/10 bg-[#FBF7F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Lively, VA</p>
              <h2 id="hbi-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Call the agency.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A2740]/10 bg-[#F3EEE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">Mailing address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4A5C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A2740]/10 bg-[#1A2740] p-6 text-[#F3EEE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A574]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F3EEE4]/65">Hudson-Blunt Insurance Agency, Inc.</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2740] text-[#F3EEE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Hudson-Blunt Insurance Agency, Inc.</p>
            <p className="mt-2 text-sm text-[#F3EEE4]/65">Lively, VA · Northern Neck of Virginia</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EEE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Agency preview note" />
    </div>
  )
}

function CompassMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A574]/28" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="150" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="210" cy="210" r="108" stroke="currentColor" strokeWidth="1" />
      <path d="M210 70v280M70 210h280" stroke="currentColor" strokeWidth="1" />
      <path d="M210 110 232 210 210 310 188 210Z" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    auto: (
      <>
        <path d="M4 14h16l-1.5-5H5.5L4 14Z" />
        <path d="M6 14v3M18 14v3" />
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
    boat: (
      <>
        <path d="M4 16c3 3 13 3 16 0" />
        <path d="M12 6v8" />
        <path d="M12 6 18 14H6L12 6Z" />
      </>
    ),
    biz: (
      <>
        <rect x="4" y="8" width="16" height="11" />
        <path d="M8 8V5h8v3" />
      </>
    ),
    umbrella: (
      <>
        <path d="M4 12a8 8 0 0 1 16 0H4Z" />
        <path d="M12 12v6a2 2 0 0 0 4 0" />
      </>
    ),
    health: (
      <>
        <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9Z" />
      </>
    ),
    annuity: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v8M9 10.5c.6-1 1.6-1.5 3-1.5s2.4.6 2.4 1.8-1 1.7-2.4 2.1-2.4.9-2.4 2.1 1.1 1.8 2.4 1.8 2.4-.5 3-1.5" />
      </>
    ),
    life: (
      <>
        <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9Z" />
        <path d="M12 8v5" />
      </>
    ),
    mobile: (
      <>
        <rect x="3" y="9" width="18" height="8" rx="1" />
        <path d="M7 17v2M17 17v2M6 9V7h8v2" />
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
.hbi-page { color-scheme: light; }
.hbi-tide {
  background:
    radial-gradient(circle at 80% 10%, rgba(196,165,116,0.18), transparent 28%),
    linear-gradient(180deg, #1A2740 0%, #142033 100%);
}
.hbi-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
