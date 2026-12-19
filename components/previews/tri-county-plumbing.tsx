"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "tricounty-page"

const THEME: ConsultTheme = {
  ink: "#1E2C28",
  paper: "#EEF1EE",
  accent: "#6B4A32",
  muted: "#31403A",
  surface: "#FFFcf8",
  field: "#EEF1EE",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "licensed", label: "OR & WA" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Residential plumbing service and repairs": { category: "residential", icon: "home" },
  "Commercial plumbing service and repairs": { category: "commercial", icon: "building" },
  "Licensed plumbing work across both Oregon and Washington": { category: "licensed", icon: "map" },
}

type IconName = "home" | "building" | "map"

export function TriCountyPlumbingPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)
  const license = lead.differentiators.find((point) => point.startsWith("Dual-state"))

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
        ...(SERVICE_META[name] ?? { category: "residential" as const, icon: "home" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EEF1EE] text-[#1E2C28] selection:bg-[#D5DDD6] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#6B4A32]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1E2C28" foreground="#EEF1EE" accent="#6B4A32" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#6B4A32]/25 bg-[#1E2C28]/94 shadow-[0_12px_40px_rgba(20,32,28,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1E2C28]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#EEF1EE]`}>Tri County Plumbing</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A882] uppercase">Gresham · Since {lead.foundedYear}</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EEF1EE]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C4A882]">
              Work
            </a>
            <a href="#licenses" className="hover:text-[#C4A882]">
              Licenses
            </a>
            <a href="#contact" className="hover:text-[#C4A882]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A882]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EEF1EE] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C4A882] px-3.5 text-[13px] font-semibold text-[#1E2C28] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1E2C28] text-[#EEF1EE]">
          <div className="tricounty-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div className="tricounty-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <RiverMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-14 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(17rem,0.8fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A882] uppercase">
                Plumbing · Gresham, OR · Since {lead.foundedYear}
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 text-[clamp(3rem,10vw,5.8rem)] leading-[0.88] tracking-[-0.045em]`}>
                Tri County
                <span className="mt-1 block italic">Plumbing</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EEF1EE]/78">{lead.tagline}</p>
              {lead.established ? <p className="pv-hero-in pv-hero-in-3 mt-3 max-w-lg text-sm text-[#EEF1EE]/65">{lead.established}</p> : null}
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C4A882] px-6 text-base font-semibold text-[#1E2C28]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EEF1EE]/30 px-6 text-base font-semibold"
                >
                  Prepare a service note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 border border-[#C4A882]/35 bg-[#243630]/80 p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A882] uppercase">Office</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>{lead.address}</p>
              <a href={tel} className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold hover:text-[#C4A882]">
                {lead.phone}
              </a>
            </aside>
          </div>
        </section>

        {license ? (
          <section id="licenses" aria-label="Licenses" className="border-b border-[#1E2C28]/10 bg-[#E3E8E3]">
            <div className="mx-auto grid max-w-6xl gap-4 px-5 py-10 sm:px-8 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#1E2C28]/10 bg-[#EEF1EE] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">Oregon</p>
                  <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>CCB 60779</p>
                  <p className="mt-1 text-lg text-[#31403A]">ORPLG 26-423PB</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80}>
                <article className="border border-[#1E2C28]/10 bg-[#EEF1EE] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">Washington</p>
                  <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>601.909.367</p>
                </article>
              </Reveal>
            </div>
            <p className="mx-auto max-w-6xl px-5 pb-8 text-sm leading-relaxed text-[#31403A] sm:px-8">{license}</p>
          </section>
        ) : null}

        <section id="services" aria-labelledby="tricounty-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B4A32] uppercase">The work</p>
              <h2 id="tricounty-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Residential, commercial, and dual-state work.
              </h2>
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
                    id={`tricounty-tab-${tab.id}`}
                    aria-controls="tricounty-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1E2C28] text-[#EEF1EE]" : "border border-[#1E2C28]/15 bg-white hover:border-[#6B4A32]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="tricounty-panel" role="tabpanel" aria-labelledby={`tricounty-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#1E2C28]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#6B4A32]/35 bg-[#EEF1EE] text-[#6B4A32]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="tricounty-consult" className="bg-[#EEF1EE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B4A32] uppercase">Request</p>
              <h2 id="tricounty-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#31403A]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with Tri County Plumbing Co LLC directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="tricounty-contact" className="border-t border-[#1E2C28]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="tricounty-contact" className={`${display} text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                Phone, fax, and email.
              </h2>
              <p className="mt-4 text-lg leading-relaxed">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full bg-[#1E2C28] p-6 text-[#EEF1EE]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A882] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold hover:text-[#C4A882]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1E2C28]/10 bg-[#EEF1EE] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6B4A32] uppercase">Fax</p>
                  {lead.fax ? <p className="mt-3 text-2xl font-semibold tracking-tight">{lead.fax}</p> : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1E2C28]/10 bg-[#EEF1EE] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6B4A32] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1E2C28] text-[#EEF1EE]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Tri County Plumbing Co LLC</p>
            <p className="mt-2 text-sm text-[#EEF1EE]/65">Gresham, OR · Since 1989</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EEF1EE]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Plumbing request" />
    </div>
  )
}

function RiverMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A882]/28" fill="none" aria-hidden>
      <path d="M40 260c60-80 120-40 170-90s90-20 170 40" stroke="currentColor" strokeWidth="2" />
      <path d="M40 300c70-70 130-30 180-80s90-10 160 50" stroke="currentColor" strokeWidth="1.4" />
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
    building: <path d="M5 20V6h8v14M13 10h6v10H5" />,
    map: <path d="M4 7 9 5l6 2 5-2v12l-5 2-6-2-5 2V7Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.tricounty-page { color-scheme: light; }
.tricounty-grid {
  background-image:
    linear-gradient(rgba(196,168,130,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,168,130,0.08) 1px, transparent 1px);
  background-size: 44px 44px;
}
.tricounty-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
