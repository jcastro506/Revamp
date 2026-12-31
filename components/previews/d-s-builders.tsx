"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "dsb-page"
const TEL = "tel:+12604633252"

const THEME: ConsultTheme = {
  ink: "#1C1914",
  paper: "#F3E6D4",
  accent: "#9B3A2F",
  muted: "#4A433A",
  surface: "#FBF4EA",
  field: "#F3E6D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "build", label: "Build" },
  { id: "remodel", label: "Remodel" },
  { id: "farm", label: "Farm & outdoor" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "New home construction": {
    category: "build",
    icon: "home",
    note: "New home construction from D&S Builders in LaGrange.",
  },
  "Home remodeling": {
    category: "remodel",
    icon: "remodel",
    note: "Home remodeling from D&S Builders.",
  },
  "Commercial construction": {
    category: "build",
    icon: "commercial",
    note: "Commercial construction. D&S Builders works residential and commercial jobs.",
  },
  "Kitchen remodeling": {
    category: "remodel",
    icon: "kitchen",
    note: "Kitchen remodeling from the LaGrange builder.",
  },
  Restoration: {
    category: "remodel",
    icon: "restore",
    note: "Restoration work from D&S Builders.",
  },
  "Barn construction": {
    category: "farm",
    icon: "barn",
    note: "Barn construction in LaGrange County and surrounding areas.",
  },
  "Decks, porches and three-season rooms": {
    category: "farm",
    icon: "porch",
    note: "Decks, porches and three-season rooms from D&S Builders.",
  },
  "Heckaman Homes": {
    category: "build",
    icon: "heckaman",
    note: "Heckaman Homes. D&S Builders is the exclusive Heckaman Homes dealer for the LaGrange area.",
  },
}

type IconName = "home" | "remodel" | "commercial" | "kitchen" | "restore" | "barn" | "porch" | "heckaman"

const PEOPLE = [
  { role: "President and cofounder", name: "Dennis DeMara", detail: "Founded the company with Walt Schlabach on April 1, 1973." },
  { role: "Cofounder", name: "Walt Schlabach", detail: "Cofounder of D&S Builders, founded April 1, 1973." },
  { role: "Vice President", name: "Andy Pagels", detail: "Andy Pagels is Vice President of D&S Builders." },
] as const

export function DSBuildersPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "build" as const, icon: "home" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3E6D4] text-[#1C1914] selection:bg-[#9B3A2F]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A574]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C1914" foreground="#F3E6D4" accent="#C4A574" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A574]/25 bg-[#1C1914]/94 shadow-[0_12px_40px_rgba(20,16,12,0.3)] backdrop-blur-md" : "border-white/10 bg-[#1C1914]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3E6D4] sm:text-[1.35rem]`}>D&S Builders</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">LaGrange, IN · Since 1973</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3E6D4]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#C4A574]">
              Work
            </a>
            <a href="#company" className="transition-colors hover:text-[#C4A574]">
              Company
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A574]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A574]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3E6D4] uppercase transition hover:border-[#C4A574] hover:bg-[#C4A574]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#9B3A2F] px-3.5 text-[13px] font-semibold tracking-tight text-[#F3E6D4] transition hover:bg-[#B2473A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C1914] text-[#F3E6D4]">
          <div className="dsb-timber pointer-events-none absolute inset-0" aria-hidden />
          <div className="dsb-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <TimberFrame />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A574] uppercase">
                Residential & commercial construction · LaGrange, IN
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8.4vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Building in LaGrange
                <span className="mt-2 block italic text-[#E4D2B0]">since 1973.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3E6D4]/78">
                D&S Builders was founded April 1, 1973 by Dennis DeMara and Walt Schlabach. The company builds new homes,
                remodels, commercial work, barns, and Heckaman Homes for LaGrange County and surrounding areas.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#9B3A2F] px-6 text-base font-semibold tracking-tight text-[#F3E6D4] transition hover:-translate-y-0.5 hover:bg-[#B2473A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3E6D4]/30 px-6 text-base font-semibold tracking-tight text-[#F3E6D4] transition hover:-translate-y-0.5 hover:border-[#C4A574] hover:text-[#C4A574]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A574]/35 bg-[#2A241C]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#9B3A2F]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">State Road 9</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>2765 N State Road 9</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D4]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A574]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D4]/55 uppercase">Founded</dt>
                  <dd className="mt-1">April 1, 1973</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C1914] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3E6D4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="dsb-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9B3A2F] uppercase">The work</p>
              <h2 id="dsb-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Homes, remodels, barns, and Heckaman Homes.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A433A]">
                Filter the published list. Every service named here is taken from D&S Builders.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Construction categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`dsb-tab-${tab.id}`}
                    aria-controls="dsb-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1C1914] text-[#F3E6D4]" : "border border-[#1C1914]/15 bg-[#FBF4EA] hover:border-[#9B3A2F]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="dsb-panel"
              role="tabpanel"
              aria-labelledby={`dsb-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C1914]/10 bg-[#FBF4EA] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#9B3A2F]/55"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#9B3A2F]/35 bg-[#F3E6D4] text-[#9B3A2F] transition group-hover:bg-[#1C1914] group-hover:text-[#C4A574]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A433A]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="company" aria-labelledby="dsb-company" className="scroll-mt-24 bg-[#2A241C] text-[#F3E6D4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A574] uppercase">The company</p>
              <h2 id="dsb-company" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Founded April 1, 1973.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3E6D4]/78">
                D&S Builders employs carpenters who have been with the company more than 20 years. The firm is licensed
                and fully insured, with 80% repeat customers.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {PEOPLE.map((person, index) => (
                <Reveal key={person.name} delay={reduced ? 0 : index * 80} className="border border-white/12 bg-[#1C1914] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">{person.role}</p>
                  <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{person.name}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#F3E6D4]/72">{person.detail}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A574] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#F3E6D4]/72">
                Exclusive Heckaman Homes dealer for the LaGrange area. Heckaman Homes is named here in text only.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="dsb-consult" className="bg-[#E8D5BE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9B3A2F] uppercase">Call the builder</p>
              <h2 id="dsb-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call D&S Builders, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A433A]">
                This preview form does not send a request to a server. Call {lead.phone} to reach D&S Builders directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1C1914] px-5 text-sm font-semibold text-[#F3E6D4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="dsb-contact" className="scroll-mt-24 border-t border-[#1C1914]/10 bg-[#FBF4EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9B3A2F] uppercase">LaGrange, IN</p>
              <h2 id="dsb-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                2765 N State Road 9.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C1914]/10 bg-[#F3E6D4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9B3A2F] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A433A]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C1914]/10 bg-[#1C1914] p-6 text-[#F3E6D4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A574]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F3E6D4]/65">D&S Builders · In business since 1973</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C1914] text-[#F3E6D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>D&S Builders</p>
            <p className="mt-2 text-sm text-[#F3E6D4]/65">LaGrange, IN · Founded April 1, 1973</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3E6D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Builder preview note" />
    </div>
  )
}

function TimberFrame() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A574]/28" fill="none" aria-hidden>
      <path d="M70 300 210 90l140 210" stroke="currentColor" strokeWidth="1.8" />
      <path d="M110 300h200" stroke="currentColor" strokeWidth="1.4" />
      <path d="M150 300V210h120v90" stroke="currentColor" strokeWidth="1.4" />
      <path d="M210 210v90M150 248h120" stroke="currentColor" strokeWidth="1.1" />
      <path d="M90 300v40h240v-40" stroke="currentColor" strokeWidth="1.2" />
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
    remodel: (
      <>
        <path d="M5 19V8h14v11" />
        <path d="M9 19v-6h6v6" />
      </>
    ),
    commercial: (
      <>
        <rect x="4" y="7" width="16" height="12" />
        <path d="M8 7V4h8v3M8 12h.01M12 12h.01M16 12h.01" />
      </>
    ),
    kitchen: (
      <>
        <path d="M5 6h14v4H5z" />
        <path d="M7 10v9M17 10v9M7 15h10" />
      </>
    ),
    restore: (
      <>
        <path d="M4 12a8 8 0 1 0 3-6.2" />
        <path d="M4 5v5h5" />
      </>
    ),
    barn: (
      <>
        <path d="M4 20V10l8-6 8 6v10" />
        <path d="M9 20v-6h6v6" />
      </>
    ),
    porch: (
      <>
        <path d="M4 11 12 5l8 6" />
        <path d="M6 11v8h12v-8" />
        <path d="M6 15h12" />
      </>
    ),
    heckaman: (
      <>
        <path d="M5 20V9l7-5 7 5v11" />
        <path d="M9 20v-5h6v5" />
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
.dsb-page { color-scheme: light; }
.dsb-timber {
  background:
    radial-gradient(circle at 82% 8%, rgba(155,58,47,0.22), transparent 30%),
    repeating-linear-gradient(90deg, rgba(196,165,116,0.06) 0 2px, transparent 2px 22px),
    linear-gradient(180deg, #1C1914 0%, #14110E 100%);
}
.dsb-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
