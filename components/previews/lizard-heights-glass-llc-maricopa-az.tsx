"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "lizard-page"
const TEL = "tel:+15208686180"

const THEME: ConsultTheme = {
  ink: "#1A2218",
  paper: "#F3E6C8",
  accent: "#C45A2A",
  muted: "#4A4336",
  surface: "#FBF4E4",
  field: "#F3E6C8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All glass" },
  { id: "auto", label: "Auto glass" },
  { id: "home", label: "Residential" },
  { id: "commercial", label: "Commercial" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Windshield replacement": {
    category: "auto",
    icon: "windshield",
    note: "Windshield replacement. Mobile service is offered at the customer's location.",
  },
  "Rock chip repair": {
    category: "auto",
    icon: "chip",
    note: "Rock chip repair from Lizard Heights Glass, LLC.",
  },
  "Side and back glass replacement": {
    category: "auto",
    icon: "side",
    note: "Side and back glass replacement for vehicles.",
  },
  "Front camera calibration": {
    category: "auto",
    icon: "camera",
    note: "Front camera calibration, listed with the auto glass services.",
  },
  "Residential window and patio door glass": {
    category: "home",
    icon: "window",
    note: "Residential window and patio door glass.",
  },
  "Shower doors and mirrors": {
    category: "home",
    icon: "shower",
    note: "Shower doors and mirrors.",
  },
  "Commercial glass": {
    category: "commercial",
    icon: "store",
    note: "Commercial glass from the family-owned mobile glass company.",
  },
}

type IconName = "windshield" | "chip" | "side" | "camera" | "window" | "shower" | "store"

export function LizardHeightsGlassLlcMaricopaAzPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "auto" as const, icon: "windshield" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3E6C8] text-[#1A2218] selection:bg-[#3D8B7A]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#3D8B7A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <a
        href={TEL}
        className="fixed inset-x-0 bottom-0 z-50 flex min-h-16 items-center justify-between gap-4 px-5 md:hidden"
        style={{
          backgroundColor: "#1A2218",
          color: "#F3E6C8",
          boxShadow: "inset 0 3px 0 0 #C45A2A",
          paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
        }}
        aria-label={`Call ${lead.businessName} at ${lead.phone}`}
      >
        <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">Tap to call</span>
        <span className="text-lg leading-none font-semibold tracking-tight whitespace-nowrap">{lead.phone}</span>
      </a>

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C45A2A]/25 bg-[#1A2218]/94 shadow-[0_12px_40px_rgba(16,20,14,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1A2218]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F3E6C8] sm:text-[1.28rem]`}>
              Lizard Heights Glass
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#7EC8B8] uppercase">LLC · Mobile · Maricopa</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3E6C8]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#7EC8B8]">
              Services
            </a>
            <a href="#mobile" className="transition-colors hover:text-[#7EC8B8]">
              Mobile service
            </a>
            <a href="#contact" className="transition-colors hover:text-[#7EC8B8]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#7EC8B8]/45 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3E6C8] uppercase transition hover:border-[#7EC8B8]"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C45A2A] px-3.5 text-[13px] font-semibold tracking-tight text-[#F3E6C8] transition hover:bg-[#D46A38] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2218] text-[#F3E6C8]">
          <div className="lizard-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="lizard-glass pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 -right-6 hidden h-[26rem] w-[26rem] will-change-transform md:block"
            aria-hidden
          >
            <GlassMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-36 sm:px-8 md:grid-cols-[minmax(0,1.18fr)_minmax(16rem,0.82fr)] md:items-start md:pt-16 md:pb-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#7EC8B8] uppercase">
                Auto, residential & commercial glass · Mobile service
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-2xl text-[clamp(2.7rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Glass work that comes
                <span className="mt-2 block italic text-[#F0C27A]">to your location.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F3E6C8]/78">
                Lizard Heights Glass, LLC is a family-owned, licensed, bonded and insured mobile glass company. Owner
                Johnathan Turcott leads the work for Maricopa, the East Valley and Phoenix.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C45A2A] px-6 text-base font-semibold tracking-tight text-[#F3E6C8] transition hover:-translate-y-0.5 hover:bg-[#D46A38]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3E6C8]/30 px-6 text-base font-semibold tracking-tight text-[#F3E6C8] transition hover:-translate-y-0.5 hover:border-[#7EC8B8] hover:text-[#7EC8B8]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#7EC8B8]/35 bg-[#243028]/92 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C45A2A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#7EC8B8] uppercase">Mobile service</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>At your location</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6C8]/55 uppercase">Mailing address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6C8]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#7EC8B8]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6C8]/55 uppercase">Service area</dt>
                  <dd className="mt-1 leading-relaxed">{lead.serviceArea.join(" · ")}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto mt-16 grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A2218] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3E6C8]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="lizard-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A2A] uppercase">Glass services</p>
              <h2 id="lizard-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Auto, home, and commercial glass.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4336]">
                Filter the verified service list. Work is offered as mobile service at the customer&apos;s location.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Glass service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`lizard-tab-${tab.id}`}
                    aria-controls="lizard-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1A2218] text-[#F3E6C8]" : "border border-[#1A2218]/15 bg-[#FBF4E4] hover:border-[#C45A2A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="lizard-panel" role="tabpanel" aria-labelledby={`lizard-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A2218]/10 bg-[#FBF4E4] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#3D8B7A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#3D8B7A]/40 bg-[#F3E6C8] text-[#C45A2A] transition group-hover:bg-[#1A2218] group-hover:text-[#7EC8B8]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4336]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="mobile" aria-labelledby="lizard-mobile" className="scroll-mt-24 bg-[#1A2218] text-[#F3E6C8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7EC8B8] uppercase">How the work is offered</p>
              <h2 id="lizard-mobile" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Mobile service at the customer&apos;s location.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3E6C8]/78">
                The listed address is a mailing address. Call {lead.phone} for mobile glass service in Maricopa, the East
                Valley and Phoenix. The company has been a chamber member since 2006 and is a member of the National Glass
                Association.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/12 bg-[#243028] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#7EC8B8] uppercase">Owner</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Johnathan Turcott</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3E6C8]/82">Owner of Lizard Heights Glass, LLC.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#243028] p-6">
                <p className={`${display} text-4xl tracking-[-0.04em] text-[#F0C27A]`}>2006</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3E6C8]/82">Chamber member since 2006.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} className="border border-white/12 bg-[#243028] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#7EC8B8] uppercase">Membership</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>National Glass Association</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3E6C8]/82">Member of the National Glass Association.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="lizard-consult" className="bg-[#E8D7B0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A2A] uppercase">Call for mobile service</p>
              <h2 id="lizard-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Lizard Heights Glass, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4336]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Lizard Heights Glass,
                LLC for mobile service at your location.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1A2218] px-5 text-sm font-semibold text-[#F3E6C8]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="lizard-contact" className="scroll-mt-24 border-t border-[#1A2218]/10 bg-[#FBF4E4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A2A] uppercase">Mailing address</p>
              <h2 id="lizard-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4A4336]">
                This is a mailing address. Service is mobile, at the customer&apos;s location in Maricopa, the East Valley
                and Phoenix.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold hover:text-[#C45A2A]">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2218] text-[#F3E6C8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Lizard Heights Glass, LLC</p>
            <p className="mt-2 text-sm text-[#F3E6C8]/65">Maricopa, AZ · Mobile glass</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3E6C8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Glass service preview note" />
    </div>
  )
}

function GlassMark() {
  return (
    <svg viewBox="0 0 280 280" className="h-full w-full text-[#7EC8B8]/30" fill="none" aria-hidden>
      <path d="M48 210 92 48h96l44 162H48Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M92 48 140 210 188 48" stroke="#C45A2A" strokeWidth="1.1" opacity="0.7" />
      <path d="M70 128h140" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    windshield: (
      <>
        <path d="M5 16 8 6h8l3 10H5Z" />
        <path d="M8 16h8" />
      </>
    ),
    chip: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v3l2 2" />
      </>
    ),
    side: (
      <>
        <rect x="5" y="5" width="14" height="14" />
        <path d="M12 5v14" />
      </>
    ),
    camera: (
      <>
        <rect x="4" y="8" width="16" height="10" />
        <circle cx="12" cy="13" r="3" />
      </>
    ),
    window: (
      <>
        <rect x="5" y="4" width="14" height="16" />
        <path d="M12 4v16M5 12h14" />
      </>
    ),
    shower: (
      <>
        <path d="M7 4h10v4H7z" />
        <path d="M8 10v2M12 10v3M16 10v2M8 15v2M12 16v2M16 15v2" />
      </>
    ),
    store: (
      <>
        <path d="M4 10h16l-1 9H5L4 10Z" />
        <path d="M4 10 6 5h12l2 5" />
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
html, body { background: #1A2218; }
.lizard-page { color-scheme: light; }
.lizard-wash {
  background:
    radial-gradient(circle at 86% 10%, rgba(196,90,42,0.22), transparent 32%),
    radial-gradient(circle at 10% 86%, rgba(61,139,122,0.18), transparent 36%),
    linear-gradient(180deg, #1A2218 0%, #141A12 100%);
}
.lizard-glass {
  background-image:
    linear-gradient(rgba(126,200,184,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(126,200,184,0.07) 1px, transparent 1px);
  background-size: 46px 46px;
}
`
