"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "mcc-page"
const TEL = "tel:+13368464466"

const THEME: ConsultTheme = {
  ink: "#1A1612",
  paper: "#EDE4D4",
  accent: "#8B4E2A",
  muted: "#4A4036",
  surface: "#F6EFE4",
  field: "#EDE4D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "homes", label: "Homes" },
  { id: "build", label: "Build types" },
  { id: "site", label: "Site & commercial" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Turnkey custom home construction": {
    category: "homes",
    icon: "turnkey",
    note: "Turnkey custom home construction from plans through interior details.",
  },
  "Log homes": {
    category: "homes",
    icon: "log",
    note: "Log homes from MasterCraft Construction CRC, LLC in West Jefferson.",
  },
  "Timber-frame homes": {
    category: "homes",
    icon: "timber",
    note: "Timber-frame homes from the family-owned builder.",
  },
  "Log siding": {
    category: "build",
    icon: "siding",
    note: "Log siding from MasterCraft Construction CRC, LLC.",
  },
  "Tiny homes": {
    category: "build",
    icon: "tiny",
    note: "Tiny homes from the West Jefferson builder.",
  },
  Remodeling: {
    category: "build",
    icon: "remodel",
    note: "Remodeling by MasterCraft Construction CRC, LLC.",
  },
  "Shell construction": {
    category: "site",
    icon: "shell",
    note: "Shell construction from the High Country builder.",
  },
  "Site work": {
    category: "site",
    icon: "site",
    note: "Site work from MasterCraft Construction CRC, LLC.",
  },
  "Commercial construction": {
    category: "site",
    icon: "commercial",
    note: "Commercial construction. Licensed in multiple states.",
  },
}

type IconName = "turnkey" | "log" | "timber" | "siding" | "tiny" | "remodel" | "shell" | "site" | "commercial"

export function MasterCraftConstructionCrcPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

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
        ...(SERVICE_META[name] ?? { category: "homes" as const, icon: "log" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EDE4D4] text-[#1A1612] selection:bg-[#8B4E2A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A574]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1A1612" foreground="#EDE4D4" accent="#C4A574" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A574]/25 bg-[#1A1612]/94 shadow-[0_12px_40px_rgba(16,12,8,0.32)] backdrop-blur-md" : "border-white/10 bg-[#1A1612]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#EDE4D4] sm:text-[1.3rem]`}>
              MasterCraft
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">Construction · West Jefferson</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EDE4D4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4A574]">
              Work
            </a>
            <a href="#crew" className="transition-colors hover:text-[#C4A574]">
              Projects
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A574]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A574]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EDE4D4] uppercase transition hover:border-[#C4A574] hover:bg-[#C4A574]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A574] px-3.5 text-[13px] font-semibold tracking-tight text-[#1A1612] transition hover:bg-[#D4B584] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1612] text-[#EDE4D4]">
          <div className="mcc-timber pointer-events-none absolute inset-0" aria-hidden />
          <div className="mcc-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-10 hidden h-[32rem] w-[32rem] will-change-transform md:block"
            aria-hidden
          >
            <TimberMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A574] uppercase">
                Log & custom homes · West Jefferson, NC · High Country
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                From plans
                <span className="mt-2 block italic text-[#E4D2B0]">through interior details.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EDE4D4]/78">
                MasterCraft Construction CRC, LLC is a family-owned builder in West Jefferson. Turnkey construction
                runs from plans through interior details, with a free consultation and building quote.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#EDE4D4]/70">Licensed in multiple states.</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A574] px-6 text-base font-semibold tracking-tight text-[#1A1612] transition hover:-translate-y-0.5 hover:bg-[#D4B584]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EDE4D4]/30 px-6 text-base font-semibold tracking-tight text-[#EDE4D4] transition hover:-translate-y-0.5 hover:border-[#C4A574] hover:text-[#C4A574]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A574]/35 bg-[#262018]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A574]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">S Jefferson Ave</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>West Jefferson</p>
              <p className="mt-2 text-sm leading-relaxed text-[#EDE4D4]/75">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDE4D4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A574]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDE4D4]/55 uppercase">Quote</dt>
                  <dd className="mt-1">Free consultation and building quote</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1612] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EDE4D4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="crew" aria-labelledby="mcc-crew" className="scroll-mt-24 bg-[#2F3A2A] text-[#EDE4D4]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A574] uppercase">Project oversight</p>
              <h2 id="mcc-crew" className={`${display} mt-3 max-w-3xl text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                Brandon Dillard and C.H. Wagoner oversee projects.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#EDE4D4]/78">
                C.H. Wagoner is a North Carolina licensed residential and commercial contractor. MasterCraft Construction
                CRC, LLC is a family-owned builder.
              </p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/12 bg-[#263024] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Oversees projects</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Brandon Dillard</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#263024] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">NC licensed contractor</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>C.H. Wagoner</p>
                <p className="mt-3 text-sm leading-relaxed text-[#EDE4D4]/72">
                  North Carolina licensed residential and commercial contractor. Oversees projects.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="services" aria-labelledby="mcc-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4E2A] uppercase">The work</p>
              <h2 id="mcc-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Log homes, timber-frame, and the rest of the build.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4036]">
                Filter the published work. Every item listed here is taken from MasterCraft Construction CRC, LLC.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Work categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`mcc-tab-${tab.id}`}
                    aria-controls="mcc-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1A1612] text-[#EDE4D4]" : "border border-[#1A1612]/15 bg-[#F6EFE4] hover:border-[#8B4E2A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="mcc-panel"
              role="tabpanel"
              aria-labelledby={`mcc-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A1612]/10 bg-[#F6EFE4] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B4E2A]/60"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#8B4E2A]/35 bg-[#EDE4D4] text-[#8B4E2A] transition group-hover:bg-[#1A1612] group-hover:text-[#C4A574]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8B4E2A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4036]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="mcc-area" className="bg-[#1A1612] text-[#EDE4D4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A574] uppercase">Where they build</p>
              <h2 id="mcc-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Ashe County and the High Country.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {lead.serviceArea.map((area, index) => (
                <Reveal key={area} delay={reduced ? 0 : index * 70} className="border border-white/12 bg-[#262018] p-6">
                  <p className={`${display} text-2xl tracking-[-0.03em]`}>{area}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="mcc-consult" className="bg-[#E2D4C0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4E2A] uppercase">Free consultation</p>
              <h2 id="mcc-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call MasterCraft, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4036]">
                This preview form does not send a request to a server. Call {lead.phone} to reach MasterCraft
                Construction CRC, LLC directly. Free consultation and building quote.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1A1612] px-5 text-sm font-semibold text-[#EDE4D4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="mcc-contact" className="scroll-mt-24 border-t border-[#1A1612]/10 bg-[#F6EFE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4E2A] uppercase">West Jefferson, NC</p>
              <h2 id="mcc-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                1003 S Jefferson Ave.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A1612]/10 bg-[#EDE4D4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B4E2A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A4036]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1612]/10 bg-[#1A1612] p-6 text-[#EDE4D4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A574]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#EDE4D4]/65">MasterCraft Construction CRC, LLC</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1612] text-[#EDE4D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>MasterCraft Construction CRC, LLC</p>
            <p className="mt-2 text-sm text-[#EDE4D4]/65">West Jefferson, NC · Family-owned builder</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EDE4D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Builder preview note"
      />
    </div>
  )
}

function TimberMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A574]/28" fill="none" aria-hidden>
      <path d="M70 300 210 90 350 300" stroke="currentColor" strokeWidth="1.6" />
      <path d="M110 300V210h200v90" stroke="currentColor" strokeWidth="1.4" />
      <path d="M210 90v210" stroke="currentColor" strokeWidth="1.2" />
      <path d="M110 210 210 140 310 210" stroke="currentColor" strokeWidth="1.2" />
      <path d="M150 300v-50h40v50M230 300v-50h40v50" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    turnkey: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
        <path d="M10 19v-5h4v5" />
      </>
    ),
    log: (
      <>
        <path d="M4 16h16" />
        <path d="M6 16V9l6-4 6 4v7" />
        <path d="M9 16v-4h6v4" />
      </>
    ),
    timber: (
      <>
        <path d="M5 19 12 5l7 14" />
        <path d="M8 19V12h8v7" />
      </>
    ),
    siding: (
      <>
        <path d="M5 6h14M5 10h14M5 14h14M5 18h14" />
      </>
    ),
    tiny: (
      <>
        <path d="M6 12 12 7l6 5" />
        <path d="M8 11v7h8v-7" />
      </>
    ),
    remodel: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    shell: (
      <>
        <path d="M4 19h16" />
        <path d="M6 19V10l6-5 6 5v9" />
      </>
    ),
    site: (
      <>
        <path d="M4 18h16" />
        <path d="M7 18 12 6l5 12" />
      </>
    ),
    commercial: (
      <>
        <rect x="4" y="7" width="16" height="12" />
        <path d="M8 7V5h8v2M8 12h3M13 12h3M8 16h3" />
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
.mcc-page { color-scheme: light; }
.mcc-timber {
  background:
    radial-gradient(circle at 84% 10%, rgba(196,165,116,0.16), transparent 30%),
    repeating-linear-gradient(90deg, rgba(196,165,116,0.05) 0 1px, transparent 1px 34px),
    linear-gradient(180deg, #1A1612 0%, #14110E 100%);
}
.mcc-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
