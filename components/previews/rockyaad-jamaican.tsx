"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "rockyaad-page"

const THEME: ConsultTheme = {
  ink: "#1A2418",
  paper: "#F7F1E4",
  accent: "#C9A227",
  muted: "#3E4638",
  surface: "#FFFCF4",
  field: "#F7F1E4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the kitchen" },
  { id: "plates", label: "Plates" },
  { id: "service", label: "Service" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Jamaican breakfast, lunch and dinner": { category: "service", icon: "meal" },
  Oxtails: { category: "plates", icon: "plate" },
  "Jerk chicken": { category: "plates", icon: "jerk" },
  "Curry goat": { category: "plates", icon: "curry" },
  "Takeout and delivery": { category: "service", icon: "takeout" },
}

type IconName = "meal" | "plate" | "jerk" | "curry" | "takeout"

export function RockyaadJamaicanPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "plates" as const, icon: "plate" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F1E4] text-[#1A2418] selection:bg-[#C9A227]/30 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C9A227]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A2418" foreground="#F7F1E4" accent="#C9A227" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-white/10 bg-[#1A2418]/94 backdrop-blur-md" : "border-white/10 bg-[#1A2418]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F7F1E4]`}>Rockyaad</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C9A227] uppercase">Jamaican · Carmichael</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F7F1E4]/78 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="hover:text-[#C9A227]">Kitchen</a>
            <a href="#hours" className="hover:text-[#C9A227]">Hours</a>
            <a href="#contact" className="hover:text-[#C9A227]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#C9A227]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F7F1E4] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C9A227] px-3.5 text-[13px] font-semibold text-[#1A2418] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2418] text-[#F7F1E4]">
          <div className="rockyaad-stripe pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <PepperMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C9A227] uppercase">Carmichael, California · Open daily</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>Jamaican breakfast, lunch, and dinner.</h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F7F1E4]/78">{lead.tagline} Takeout and delivery are available.</p>
            <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C9A227] px-6 text-base font-semibold text-[#1A2418]">Call {lead.phone}</a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#F7F1E4]/30 px-6 text-base font-semibold">Prepare an order note</button>
            </div>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="bg-[#2F6B3A] text-[#F7F1E4]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A227] uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="menu" aria-labelledby="rockyaad-menu">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6B3A] uppercase">From the kitchen</p>
              <h2 id="rockyaad-menu" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Oxtails, jerk chicken, and curry goat.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Kitchen categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`rockyaad-tab-${tab.id}`} aria-controls="rockyaad-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#1A2418] text-[#F7F1E4]" : "border border-[#1A2418]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="rockyaad-panel" role="tabpanel" aria-labelledby={`rockyaad-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 60} as="article" className="h-full border border-[#1A2418]/10 bg-white p-5">
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C9A227]/40 bg-[#F7F1E4] text-[#2F6B3A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#1A2418]/10 bg-[#F7F1E4] p-5 text-sm leading-relaxed">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="rockyaad-consult" className="bg-[#EFE6D2]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6B3A] uppercase">Request</p>
              <h2 id="rockyaad-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the restaurant, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4638]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the restaurant number to speak with Rockyaad Jamaican Restaurant directly.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 className={`${display} text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-4 text-base text-[#3E4638]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#1A2418]/10 bg-[#F7F1E4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2F6B3A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#1A2418]/10 bg-[#1A2418] p-6 text-[#F7F1E4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A227] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2418] text-[#F7F1E4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Rockyaad Jamaican Restaurant</p>
            <p className="mt-2 text-sm text-[#F7F1E4]/65">Carmichael, CA · Open daily</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F1E4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Order note" />
    </div>
  )
}

function PepperMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C9A227]/40" fill="none" aria-hidden>
      <path d="M120 40c30 20 40 70 10 140-40-20-50-80-10-140Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M120 40c8-16 24-18 28-8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    meal: <path d="M5 10h14v8H5zM8 10V7h8v3" />,
    plate: <><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="3" /></>,
    jerk: <path d="M8 18c0-6 8-6 8 0M12 6v6" />,
    curry: <path d="M6 16c2-8 10-8 12 0M9 10h6" />,
    takeout: <path d="M6 8h12l-1 12H7L6 8Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.rockyaad-page { color-scheme: light; }
.rockyaad-stripe {
  background:
    linear-gradient(90deg, rgba(47,107,58,0.18) 0 18%, transparent 18% 82%, rgba(201,162,39,0.18) 82%),
    linear-gradient(180deg, #1A2418 0%, #243022 100%);
}
`
