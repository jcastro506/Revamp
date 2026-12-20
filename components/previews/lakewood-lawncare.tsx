"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "llawn-page"

const THEME: ConsultTheme = {
  ink: "#1C3324",
  paper: "#F3F6EE",
  accent: "#4F7A3A",
  muted: "#3E4A3A",
  surface: "#FBFdf8",
  field: "#F3F6EE",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "care", label: "Lawn care" },
  { id: "season", label: "Seasonal" },
  { id: "build", label: "Install & build" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Weekly lawn maintenance": { category: "care", icon: "mow" },
  "Bed edging and mulching": { category: "care", icon: "mulch" },
  "Shrub trimming and pruning": { category: "care", icon: "shrub" },
  "Spring and fall cleanup": { category: "season", icon: "leaf" },
  "Leaf cleanup": { category: "season", icon: "leaf" },
  "Snow removal": { category: "season", icon: "snow" },
  "Landscaping installation": { category: "build", icon: "plant" },
  "Paver or stone patios and walkways": { category: "build", icon: "paver" },
  "Custom fence construction": { category: "build", icon: "fence" },
  "Deck construction": { category: "build", icon: "deck" },
}

type IconName = "mow" | "mulch" | "shrub" | "leaf" | "snow" | "plant" | "paver" | "fence" | "deck"

export function LakewoodLawncarePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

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
        ...(SERVICE_META[name] ?? { category: "care" as const, icon: "mow" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3F6EE] text-[#1C3324] selection:bg-[#4F7A3A]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#4F7A3A]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C3324" foreground="#F3F6EE" accent="#C6D7A8" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-white/10 bg-[#1C3324]/94 backdrop-blur-md" : "border-white/10 bg-[#1C3324]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F3F6EE]`}>Lakewood Lawncare</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C6D7A8] uppercase">Inc. · Lakewood</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3F6EE]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C6D7A8]">Services</a>
            <a href="#area" className="hover:text-[#C6D7A8]">Service area</a>
            <a href="#contact" className="hover:text-[#C6D7A8]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#C6D7A8]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3F6EE] uppercase">Quote</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C6D7A8] px-3.5 text-[13px] font-semibold text-[#1C3324] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C3324] text-[#F3F6EE]">
          <div className="llawn-turf pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <LeafMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C6D7A8] uppercase">Lawn care · Lakewood, OH</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>Year-round yards for the near-west suburbs.</h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F3F6EE]/78">{lead.tagline} In business since 2004.</p>
            {lead.principal ? <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm text-[#C6D7A8]">Owner: {lead.principal}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C6D7A8] px-6 text-base font-semibold text-[#1C3324]">Call {lead.phone}</a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#F3F6EE]/30 px-6 text-base font-semibold">Prepare a quote note</button>
            </div>
          </div>
        </section>

        <section id="services" aria-labelledby="llawn-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F7A3A] uppercase">The route and the build</p>
              <h2 id="llawn-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Maintenance, cleanup, and outdoor construction.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`llawn-tab-${tab.id}`} aria-controls="llawn-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#1C3324] text-[#F3F6EE]" : "border border-[#1C3324]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="llawn-panel" role="tabpanel" aria-labelledby={`llawn-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 60} as="article" className="h-full border border-[#1C3324]/10 bg-white p-5">
                  <span className="flex h-12 w-12 items-center justify-center border border-[#4F7A3A]/30 bg-[#F3F6EE] text-[#4F7A3A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="area" className="bg-[#E4EBD8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F7A3A] uppercase">Where the work happens</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>Lakewood and nearby west-side communities.</h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lead.serviceArea.map((place, index) => (
                <Reveal key={place} delay={reduced ? 0 : index * 50} as="li" className="border border-[#1C3324]/10 bg-[#F3F6EE] px-4 py-3 text-sm">{place}</Reveal>
              ))}
            </ul>
            <ul className="mt-8 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#1C3324]/10 bg-white p-5 text-sm leading-relaxed">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="llawn-consult" className="bg-[#F3F6EE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F7A3A] uppercase">Request</p>
              <h2 id="llawn-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A3A]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main number to speak with Lakewood Lawncare, Inc. directly.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="border-t border-[#1C3324]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 className={`${display} text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#1C3324]/10 bg-[#F3F6EE] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4F7A3A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#1C3324]/10 bg-[#1C3324] p-6 text-[#F3F6EE]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C6D7A8] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C3324] text-[#F3F6EE]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Lakewood Lawncare, Inc.</p>
            <p className="mt-2 text-sm text-[#F3F6EE]/65">Lakewood, OH · Since 2004</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3F6EE]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Lawncare note" />
    </div>
  )
}

function LeafMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C6D7A8]/40" fill="none" aria-hidden>
      <path d="M120 30c40 40 50 90 0 170C70 120 80 70 120 30Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M120 50v140" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    mow: <path d="M4 16h16M7 16V9h10v7M9 9V6h6v3" />,
    mulch: <path d="M4 18h16M6 18c2-6 10-6 12 0" />,
    shrub: <path d="M12 20V10M8 14c0-4 8-4 8 0M7 10c2-5 8-5 10 0" />,
    leaf: <path d="M6 18c8-2 12-10 12-14-6 0-12 6-12 14Z" />,
    snow: <path d="M12 4v16M5 8l14 8M19 8 5 16" />,
    plant: <path d="M12 20V11M8 11c0-4 8-4 8 0" />,
    paver: <><rect x="4" y="4" width="7" height="7" /><rect x="13" y="4" width="7" height="7" /><rect x="4" y="13" width="7" height="7" /><rect x="13" y="13" width="7" height="7" /></>,
    fence: <path d="M5 20V8l3-3 3 3v12M13 20V8l3-3 3 3v12" />,
    deck: <path d="M4 16h16M6 16V9h12v7M8 9V6h8v3" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.llawn-page { color-scheme: light; }
.llawn-turf {
  background:
    repeating-linear-gradient(90deg, rgba(198,215,168,0.08) 0 18px, transparent 18px 36px),
    linear-gradient(180deg, #1C3324 0%, #243E2C 100%);
}
`
