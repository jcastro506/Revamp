"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "brain-page"

const THEME: ConsultTheme = {
  ink: "#1B2438",
  paper: "#F3F0E8",
  accent: "#1F8A72",
  muted: "#3C4658",
  surface: "#FFFcf7",
  field: "#F3F0E8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "drain", label: "Drains" },
  { id: "septic", label: "Septic" },
  { id: "inspect", label: "Inspection" },
  { id: "home", label: "Plumbing" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Sewer & drain cleaning": { category: "drain", icon: "drain" },
  Plumbing: { category: "home", icon: "pipe" },
  "Septic tank locating & certification": { category: "septic", icon: "locate" },
  "Septic system maintenance": { category: "septic", icon: "tank" },
  "Video pipe inspection": { category: "inspect", icon: "camera" },
  "Grease trap cleaning": { category: "drain", icon: "grease" },
  "Frozen pipe service": { category: "home", icon: "thaw" },
  "Hydro-jetting": { category: "drain", icon: "jet" },
}

type IconName = "drain" | "pipe" | "locate" | "tank" | "camera" | "grease" | "thaw" | "jet"

export function DrainBrainPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 20)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)
  const name = lead.legalName ?? lead.businessName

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
      lead.services.map((item) => ({
        name: item,
        ...(SERVICE_META[item] ?? { category: "drain" as const, icon: "drain" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3F0E8] text-[#1B2438] selection:bg-[#1F8A72]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#3DDCB0]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={name} background="#1B2438" foreground="#F3F0E8" accent="#3DDCB0" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#3DDCB0]/25 bg-[#1B2438]/95 shadow-[0_12px_40px_rgba(16,22,36,0.3)] backdrop-blur-md" : "border-white/10 bg-[#1B2438]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3F0E8] sm:text-[1.35rem]`}>
              The Drain Brain Co.
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#3DDCB0] uppercase">Ithaca · Since 1991</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3F0E8]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#3DDCB0]">
              Services
            </a>
            <a href="#area" className="hover:text-[#3DDCB0]">
              Towns
            </a>
            <a href="#contact" className="hover:text-[#3DDCB0]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#3DDCB0]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3F0E8] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#3DDCB0] px-3.5 text-[13px] font-semibold text-[#1B2438] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1B2438] text-[#F3F0E8]">
          <div className="brain-rings pointer-events-none absolute inset-0" aria-hidden />
          <div className="brain-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-4 hidden h-[28rem] w-[28rem] will-change-transform md:block" aria-hidden>
            <PipeCamera />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#3DDCB0] uppercase">
              Drain, septic & plumbing · Ithaca, NY
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(3rem,9vw,6rem)] leading-[0.9] tracking-[-0.045em]`}>
              Finger Lakes drain and septic work since 1991.
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F3F0E8]/78">
              {lead.tagline}. The Drain Brain Co. offers 24/7 emergency service, free estimates, and a written warranty
              on drain and plumbing work.
            </p>
            <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#3DDCB0] px-6 text-base font-semibold text-[#1B2438]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#F3F0E8]/30 px-6 text-base font-semibold"
              >
                {lead.primaryCta}
              </button>
            </div>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1B2438] px-5 py-4 text-[12px] font-semibold tracking-[0.08em] text-[#F3F0E8]/88 uppercase sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="brain-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F8A72] uppercase">The work</p>
              <h2 id="brain-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Drain, septic, inspection, and plumbing.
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
                    id={`brain-tab-${tab.id}`}
                    aria-controls="brain-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1B2438] text-[#F3F0E8]" : "border border-[#1B2438]/15 bg-white hover:border-[#1F8A72]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="brain-panel" role="tabpanel" aria-labelledby={`brain-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 55}
                  as="article"
                  className="group h-full rounded-none border border-[#1B2438]/10 bg-white p-5 transition hover:-translate-y-1 hover:border-[#3DDCB0]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1B2438] text-[#3DDCB0]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="area" aria-labelledby="brain-area" className="bg-[#1B2438] text-[#F3F0E8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3DDCB0] uppercase">Published towns</p>
              <h2 id="brain-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Ithaca and the surrounding Finger Lakes towns.
              </h2>
            </Reveal>
            <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {lead.serviceArea.map((place, index) => (
                <Reveal
                  key={place}
                  delay={reduced ? 0 : index * 40}
                  as="li"
                  className="border border-white/12 px-4 py-4 text-center text-sm"
                >
                  {place}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="brain-consult" className="bg-[#F3F0E8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F8A72] uppercase">Free estimate</p>
              <h2 id="brain-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call for a free estimate.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3C4658]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with The Drain Brain Co. directly.
              </p>
              <a href={tel} className="mt-6 inline-flex min-h-12 items-center bg-[#1B2438] px-5 text-sm font-semibold text-[#F3F0E8]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="brain-contact" className="border-t border-[#1B2438]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F8A72] uppercase">Ithaca, NY</p>
              <h2 id="brain-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Call or write The Drain Brain Co.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1B2438]/10 bg-[#1B2438] p-6 text-[#F3F0E8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#3DDCB0] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#3DDCB0]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F3F0E8]/65">{lead.location}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80}>
                <article className="h-full border border-[#1B2438]/10 bg-[#F3F0E8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1F8A72] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all text-xl underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1B2438] text-[#F3F0E8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>The Drain Brain Co.</p>
            <p className="mt-2 text-sm text-[#F3F0E8]/65">Ithaca, NY · Since 1991</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3F0E8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Drain and septic request" />
    </div>
  )
}

function PipeCamera() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#3DDCB0]/30" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="150" stroke="currentColor" strokeWidth="10" />
      <circle cx="210" cy="210" r="92" stroke="currentColor" strokeWidth="2" />
      <circle cx="210" cy="210" r="28" stroke="currentColor" strokeWidth="2" />
      <path d="M210 118v28M210 274v28M118 210h28M274 210h28" stroke="currentColor" strokeWidth="2" />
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
    pipe: <path d="M4 12h6l2-4 2 8 2-4h4" />,
    locate: (
      <>
        <circle cx="12" cy="11" r="3" />
        <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" />
      </>
    ),
    tank: <path d="M5 8h14v10H5zM8 8V6h8v2" />,
    camera: (
      <>
        <rect x="4" y="8" width="12" height="9" rx="1.5" />
        <path d="M16 11.5 20 9v7l-4-2.5" />
      </>
    ),
    grease: <path d="M7 5h10v4H7zM6 9h12v10H6z" />,
    thaw: <path d="M12 3v18M7 7l10 10M17 7 7 17" />,
    jet: <path d="M4 12h10l6-4v8l-6-4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.brain-page { color-scheme: light; }
.brain-rings {
  background:
    radial-gradient(circle at 80% 20%, rgba(61,220,176,0.16), transparent 36%),
    radial-gradient(circle at 10% 80%, rgba(61,220,176,0.08), transparent 32%);
}
.brain-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
