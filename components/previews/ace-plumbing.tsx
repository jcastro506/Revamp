"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "ace-page"

const THEME: ConsultTheme = {
  ink: "#1C2428",
  paper: "#F4EBDD",
  accent: "#B85A32",
  muted: "#4A433C",
  surface: "#FFF9F1",
  field: "#F4EBDD",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "drains", label: "Drains" },
  { id: "water", label: "Water & pumps" },
  { id: "home", label: "Home fixtures" },
  { id: "lines", label: "Lines & thaw" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Drain & sewer cleaning": { category: "drains", icon: "drain" },
  "Water heaters": { category: "water", icon: "heater" },
  "Sump pumps & backup sump pumps": { category: "water", icon: "sump" },
  "Bathroom remodeling": { category: "home", icon: "remodel" },
  "Faucets, fixtures & toilets": { category: "home", icon: "faucet" },
  "Pipe thawing": { category: "lines", icon: "thaw" },
  "Gas line repairs": { category: "lines", icon: "gas" },
}

type IconName = "drain" | "heater" | "sump" | "remodel" | "faucet" | "thaw" | "gas"

export function AcePlumbingPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "drains" as const, icon: "drain" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EBDD] text-[#1C2428] selection:bg-[#B85A32]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B85A32]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2428" foreground="#F4EBDD" accent="#B85A32" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#B85A32]/25 bg-[#F4EBDD]/94 shadow-[0_10px_30px_rgba(28,36,40,0.08)] backdrop-blur-md" : "border-[#1C2428]/10 bg-[#F4EBDD]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] sm:text-[1.4rem]`}>Ace Plumbing</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#B85A32] uppercase">Toledo, OH</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1C2428]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#B85A32]">
              Services
            </a>
            <a href="#area" className="hover:text-[#B85A32]">
              Service area
            </a>
            <a href="#contact" className="hover:text-[#B85A32]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1C2428]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Consult
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1C2428] px-3.5 text-[13px] font-semibold text-[#F4EBDD] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="ace-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="ace-grain pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-y-0 left-0 w-1.5 bg-[#B85A32]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-6 right-4 hidden h-[16rem] w-[16rem] will-change-transform md:block" aria-hidden>
            <CopperRun />
          </div>
          <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-12 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#B85A32] uppercase">Plumbing · Toledo, OH</p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,8.6vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Your plumber of choice in Northwest Ohio.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#4A433C]">
                {lead.tagline}. Ace Plumbing is master plumber-led, with free estimates before any work, for homes and
                businesses.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#B85A32] px-6 text-base font-semibold text-[#FFF9F1]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#1C2428]/20 px-6 text-base font-semibold"
                >
                  {lead.primaryCta}
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 border border-[#B85A32]/35 bg-[#FFF9F1] p-6 shadow-[0_20px_50px_rgba(28,36,40,0.08)]">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B85A32] uppercase">The shop</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em] sm:text-4xl`}>Master plumber-led</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#1C2428]/55 uppercase">Main phone</dt>
                  <dd className="mt-1">
                    <a href={tel} className="text-lg font-semibold hover:text-[#B85A32]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#1C2428]/55 uppercase">Email</dt>
                  <dd className="mt-1 break-all">{lead.email}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#1C2428]/55 uppercase">Based in</dt>
                  <dd className="mt-1">{lead.location}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-[#1C2428]/10 bg-[#1C2428]/10 sm:grid-cols-2 lg:grid-cols-5">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#F4EBDD] px-5 py-4 text-[12px] font-semibold tracking-[0.08em] text-[#1C2428]/88 uppercase sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="ace-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B85A32] uppercase">The work</p>
              <h2 id="ace-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Seven published plumbing services.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A433C]">
                Filter by the kind of job. Every service listed here is taken from Ace Plumbing’s published work.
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
                    id={`ace-tab-${tab.id}`}
                    aria-controls="ace-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1C2428] text-[#F4EBDD]" : "border border-[#1C2428]/15 bg-[#FFF9F1] hover:border-[#B85A32]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="ace-panel" role="tabpanel" aria-labelledby={`ace-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C2428]/10 bg-[#FFF9F1] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#B85A32]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B85A32]/40 bg-[#F4EBDD] text-[#B85A32] transition group-hover:bg-[#1C2428] group-hover:text-[#F4EBDD]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="area" aria-labelledby="ace-area" className="bg-[#1C2428] text-[#F4EBDD]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E0A07A] uppercase">Where Ace works</p>
              <h2 id="ace-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Toledo, nearby towns, and Southeast Michigan.
              </h2>
            </Reveal>
            <ul className="mt-10 flex flex-wrap gap-2">
              {lead.serviceArea.map((place, index) => (
                <Reveal key={place} delay={reduced ? 0 : index * 40} as="li" className="border border-white/12 px-4 py-2 text-sm">
                  {place}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="ace-consult" className="bg-[#F4EBDD]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B85A32] uppercase">Free estimate</p>
              <h2 id="ace-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call for a free, no-hassle quote.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A433C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with Ace Plumbing directly.
              </p>
              <a href={tel} className="mt-6 inline-flex min-h-12 items-center bg-[#1C2428] px-5 text-sm font-semibold text-[#F4EBDD]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="ace-contact" className="border-t border-[#1C2428]/10 bg-[#FFF9F1]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B85A32] uppercase">Toledo, OH</p>
              <h2 id="ace-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Call or write Ace Plumbing.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C2428]/10 bg-[#1C2428] p-6 text-[#F4EBDD]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0A07A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E0A07A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F4EBDD]/65">{lead.location}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80}>
                <article className="h-full border border-[#1C2428]/10 bg-[#F4EBDD] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B85A32] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all text-xl underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2428] text-[#F4EBDD]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Ace Plumbing</p>
            <p className="mt-2 text-sm text-[#F4EBDD]/65">Toledo, OH</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EBDD]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Plumbing request" />
    </div>
  )
}

function CopperRun() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#B85A32]/35" fill="none" aria-hidden>
      <path d="M70 90h140v80h90v140H160" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
      <path d="M70 90h140v80h90v140H160" stroke="#F4EBDD" strokeWidth="3" strokeLinecap="round" />
      <circle cx="70" cy="90" r="16" stroke="currentColor" strokeWidth="2" />
      <circle cx="160" cy="310" r="16" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    drain: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
    heater: (
      <>
        <rect x="7" y="4" width="10" height="16" rx="2" />
        <path d="M10 9h4M10 13h4" />
      </>
    ),
    sump: (
      <>
        <path d="M6 18h12l-2-8H8L6 18Z" />
        <path d="M12 6v4" />
      </>
    ),
    remodel: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    faucet: (
      <>
        <path d="M5 10h8a4 4 0 0 1 4 4v1" />
        <path d="M9 10V6h4" />
      </>
    ),
    thaw: <path d="M12 3v18M7 7l10 10M17 7 7 17" />,
    gas: <path d="M8 20c0-6 8-6 8-12a4 4 0 0 0-8 0c0 6 8 6 8 12" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.ace-page { color-scheme: light; }
.ace-wash {
  background:
    radial-gradient(80% 60% at 90% 10%, rgba(184,90,50,0.16), transparent 55%),
    linear-gradient(180deg, #F7F0E4 0%, #F4EBDD 100%);
}
.ace-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
