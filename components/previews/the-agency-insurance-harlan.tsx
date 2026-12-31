"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "agency-page"
const TEL = "tel:+17127555195"

const THEME: ConsultTheme = {
  ink: "#1C2B24",
  paper: "#F3EDE0",
  accent: "#8A6A2F",
  muted: "#4A554C",
  surface: "#FBF7EE",
  field: "#F3EDE0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All lines" },
  { id: "property", label: "Home & business" },
  { id: "land", label: "Auto & farm" },
  { id: "people", label: "Life & health" },
  { id: "claims", label: "Claims" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Home insurance": {
    category: "property",
    icon: "home",
    note: "Home insurance from The Agency Insurance in Harlan.",
  },
  "Commercial insurance": {
    category: "property",
    icon: "shop",
    note: "Commercial insurance. The agency is independent, with multiple insurers.",
  },
  "Auto insurance": {
    category: "land",
    icon: "auto",
    note: "Auto insurance for Harlan and surrounding Iowa communities.",
  },
  "Farm insurance": {
    category: "land",
    icon: "farm",
    note: "Farm insurance from the family-owned Harlan agency.",
  },
  "Life insurance": {
    category: "people",
    icon: "life",
    note: "Life insurance. Call the office Monday through Friday, 8am–5pm, or by appointment.",
  },
  "Health insurance": {
    category: "people",
    icon: "health",
    note: "Health insurance from The Agency Insurance.",
  },
  "Claims assistance": {
    category: "claims",
    icon: "claims",
    note: "Claims assistance at 1205 8th St. in Harlan.",
  },
}

type IconName = "home" | "shop" | "auto" | "farm" | "life" | "health" | "claims"

export function TheAgencyInsuranceHarlanPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "property" as const, icon: "home" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EDE0] text-[#1C2B24] selection:bg-[#C4A35A]/35 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A35A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2B24" foreground="#F3EDE0" accent="#C4A35A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4A35A]/25 bg-[#1C2B24]/94 shadow-[0_12px_40px_rgba(16,24,20,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#1C2B24]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3EDE0] sm:text-[1.35rem]`}>
              The Agency
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A35A] uppercase">Insurance · Harlan, IA</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EDE0]/78 lg:flex" aria-label="Preview sections">
            <a href="#coverage" className="transition-colors hover:text-[#C4A35A]">
              Coverage
            </a>
            <a href="#agency" className="transition-colors hover:text-[#C4A35A]">
              The agency
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A35A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A35A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EDE0] uppercase transition hover:border-[#C4A35A] hover:bg-[#C4A35A]/10"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A35A] px-3.5 text-[13px] font-semibold text-[#1C2B24] transition hover:bg-[#D4B56A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2B24] text-[#F3EDE0]">
          <div className="agency-field pointer-events-none absolute inset-0" aria-hidden />
          <div className="agency-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-10 right-4 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <PrairieMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A35A] uppercase">
                Independent insurance · Harlan, IA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.7rem,8vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Family-owned
                <span className="mt-2 block italic text-[#C4A35A]">for over 40 years.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F3EDE0]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#F3EDE0]/68">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A35A] px-6 text-base font-semibold text-[#1C2B24] transition hover:-translate-y-0.5 hover:bg-[#D4B56A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EDE0]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#C4A35A] hover:text-[#C4A35A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#C4A35A]/35 bg-[#24362C]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A35A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A35A] uppercase">8th Street office</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Harlan, Iowa</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed text-[#F3EDE0]/75">{lead.address}</p> : null}
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE0]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A35A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE0]/55 uppercase">Owner</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE0]/55 uppercase">Serving</dt>
                  <dd className="mt-1">{lead.serviceArea.join(" · ")}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C2B24]/90 px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EDE0]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="coverage" aria-labelledby="agency-coverage" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A2F] uppercase">Coverage</p>
              <h2 id="agency-coverage" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Home, auto, farm, commercial, life, health, and claims.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A554C]">
                Filter by line. Every item listed here is a published service of The Agency Insurance.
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
                    id={`agency-tab-${tab.id}`}
                    aria-controls="agency-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1C2B24] text-[#F3EDE0]" : "border border-[#1C2B24]/15 bg-[#FBF7EE] hover:border-[#C4A35A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="agency-panel"
              role="tabpanel"
              aria-labelledby={`agency-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#1C2B24]/10 bg-[#FBF7EE] p-6 shadow-[0_10px_30px_rgba(28,43,36,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A35A]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4A35A]/40 bg-[#F3EDE0] text-[#8A6A2F]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A2F] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.5rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A554C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="agency" aria-labelledby="agency-about" className="scroll-mt-24 bg-[#1C2B24] text-[#F3EDE0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A35A] uppercase">The agency</p>
              <h2 id="agency-about" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Independent, with multiple insurers.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3EDE0]/72">
                The Agency Insurance is a family-owned independent agency in Harlan. Owner Brent Scheve has worked at the
                agency since 2010. The agency is a Gold Member of the local chamber.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#24362C] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Over 40 years</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE0]/72">Family-owned for over 40 years.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/10 bg-[#24362C] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Since 2010</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE0]/72">
                  Owner Brent Scheve has worked at the agency since 2010.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} className="border border-white/10 bg-[#24362C] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Gold Member</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE0]/72">Gold Member of the local chamber.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="agency-consult" className="bg-[#E7DCC4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A2F] uppercase">Call the office</p>
              <h2 id="agency-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call The Agency Insurance, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A554C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach The Agency Insurance
                directly.
                {lead.hours ? ` Hours: ${lead.hours}.` : ""}
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#1C2B24] px-5 text-sm font-semibold text-[#F3EDE0]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="agency-contact" className="scroll-mt-24 border-t border-[#1C2B24]/10 bg-[#FBF7EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A2F] uppercase">Harlan, IA</p>
              <h2 id="agency-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                1205 8th St.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1C2B24]/10 bg-[#F3EDE0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A2F] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A554C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C2B24]/10 bg-[#1C2B24] p-6 text-[#F3EDE0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A35A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A35A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F3EDE0]/65">The Agency Insurance</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1C2B24]/10 bg-[#F3EDE0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A2F] uppercase">Hours</p>
                  {lead.hours ? <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2B24] text-[#F3EDE0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>The Agency Insurance</p>
            <p className="mt-2 text-sm text-[#F3EDE0]/65">Harlan, IA · Family-owned for over 40 years</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EDE0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Agency preview note" />
    </div>
  )
}

function PrairieMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C4A35A]/35" fill="none" aria-hidden>
      <path d="M18 168c36-28 62-10 96-34s58-22 108 2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M18 188c40-18 70-6 104-24s56-16 100 6" stroke="currentColor" strokeWidth="1.2" />
      <path d="M72 92h96v72H72z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M72 116h96M120 92v72" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    shop: (
      <>
        <path d="M5 10h14v9H5z" />
        <path d="M5 10 7 6h10l2 4" />
      </>
    ),
    auto: (
      <>
        <path d="M5 14h14l-2-5H7L5 14Z" />
        <circle cx="8" cy="16.5" r="1.4" />
        <circle cx="16" cy="16.5" r="1.4" />
      </>
    ),
    farm: (
      <>
        <path d="M4 18h16" />
        <path d="M7 18V9l5-4 5 4v9" />
        <path d="M12 18v-5" />
      </>
    ),
    life: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1-4 11-4 12 0" />
      </>
    ),
    health: (
      <>
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    claims: (
      <>
        <path d="M7 4h10v16H7z" />
        <path d="M10 9h4M10 13h4" />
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
.agency-page { color-scheme: light; }
.agency-field {
  background:
    radial-gradient(circle at 86% 8%, rgba(196,163,90,0.18), transparent 30%),
    repeating-linear-gradient(115deg, rgba(196,163,90,0.06) 0 1px, transparent 1px 26px),
    linear-gradient(180deg, #1C2B24 0%, #16241E 100%);
}
.agency-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
