"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "justmeats-page"

const THEME: ConsultTheme = {
  ink: "#3A2218",
  paper: "#F4EBDD",
  accent: "#7A2E2A",
  muted: "#5A4034",
  surface: "#FFF9F0",
  field: "#F4EBDD",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the case" },
  { id: "cuts", label: "Cuts" },
  { id: "house", label: "House items" },
  { id: "specialty", label: "Specialty" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Fresh hand-cut steaks and prime rib": { category: "cuts", icon: "steak" },
  "House carne asada": { category: "house", icon: "carne" },
  "Hatch chile hamburger patties": { category: "house", icon: "patty" },
  "Pork chops and specialty cuts": { category: "cuts", icon: "pork" },
  "Fresh and frozen wild game and goat meat": { category: "specialty", icon: "game" },
  "Specialty grocery items": { category: "specialty", icon: "grocery" },
}

type IconName = "steak" | "carne" | "patty" | "pork" | "game" | "grocery"

export function JustMeatsPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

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
        ...(SERVICE_META[name] ?? { category: "cuts" as const, icon: "steak" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EBDD] text-[#3A2218] selection:bg-[#B08A4F]/30 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#7A2E2A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3A2218" foreground="#F4EBDD" accent="#B08A4F" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#3A2218]/10 bg-[#F4EBDD]/94 backdrop-blur-md" : "border-[#3A2218]/10 bg-[#F4EBDD]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.25rem] leading-none tracking-[-0.03em]`}>Just Meats</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#7A2E2A] uppercase">Butcher · Lake Havasu City</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#3A2218]/75 lg:flex" aria-label="Preview sections">
            <a href="#case" className="hover:text-[#7A2E2A]">
              The case
            </a>
            <a href="#hours" className="hover:text-[#7A2E2A]">
              Hours
            </a>
            <a href="#contact" className="hover:text-[#7A2E2A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#3A2218]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase">
              Order note
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#7A2E2A] px-3.5 text-[13px] font-semibold text-[#F4EBDD] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="justmeats-paper pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-x-0 top-0 h-2 bg-[#7A2E2A]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-12 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <CleaverMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#7A2E2A] uppercase">
              Lake Havasu City, Arizona · Open 7 days
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(3.1rem,9vw,6rem)] leading-[0.88] tracking-[-0.04em]`}>
              A full-service butcher shop
              <span className="mt-2 block italic text-[#7A2E2A]">on Lake Havasu Ave.</span>
            </h1>
            <p className={`${display} pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-2xl leading-snug italic`}>{lead.tagline}</p>
            {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#5A4034]">{lead.hours}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#7A2E2A] px-6 text-base font-semibold text-[#F4EBDD]">
                Call {lead.phone}
              </a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#3A2218]/20 px-6 text-base font-semibold">
                Prepare an order note
              </button>
            </div>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="bg-[#3A2218] text-[#F4EBDD]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B08A4F] uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="case" aria-labelledby="justmeats-case">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7A2E2A] uppercase">The case</p>
              <h2 id="justmeats-case" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Steaks, carne asada, hatch chile patties, and wild game.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Market categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`justmeats-tab-${tab.id}`}
                    aria-controls="justmeats-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#3A2218] text-[#F4EBDD]" : "border border-[#3A2218]/15 bg-[#FFF9F0]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="justmeats-panel" role="tabpanel" aria-labelledby={`justmeats-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#3A2218]/10 bg-[#FFF9F0] p-5 shadow-[0_12px_30px_rgba(58,34,24,0.05)]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#7A2E2A]/30 bg-[#F4EBDD] text-[#7A2E2A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08A4F] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </p>
                    <h3 className={`${display} mt-2 text-[1.35rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  </div>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#3A2218]/10 bg-[#F4EBDD] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="justmeats-consult" className="bg-[#E8D8C4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7A2E2A] uppercase">Order</p>
              <h2 id="justmeats-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4034]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with Just Meats directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="bg-[#FFF9F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7A2E2A] uppercase">Lake Havasu City, AZ</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-4 text-base text-[#5A4034]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#3A2218]/10 bg-[#F4EBDD] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7A2E2A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#3A2218]/10 bg-[#3A2218] p-6 text-[#F4EBDD]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08A4F] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#3A2218] text-[#F4EBDD]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Just Meats</p>
            <p className="mt-2 text-sm text-[#F4EBDD]/65">Lake Havasu City, AZ · Open 7 days a week</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EBDD]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Market note" />
    </div>
  )
}

function CleaverMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#7A2E2A]/28" fill="none" aria-hidden>
      <path d="M58 62h108v78H92L58 112V62Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M92 140v52" stroke="currentColor" strokeWidth="1.6" />
      <path d="M78 78h68" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    steak: <path d="M5 16 16 5l3 3-11 11H5v-3Z" />,
    carne: <path d="M5 12h14v6H5zM8 12V8h8v4" />,
    patty: (
      <>
        <ellipse cx="12" cy="12" rx="8" ry="5" />
        <path d="M6 12h12" />
      </>
    ),
    pork: <path d="M6 8h12v10H6zM9 8V6h6v2" />,
    game: (
      <>
        <path d="M12 20V9" />
        <path d="M8 9c0-3 2-5 4-5s4 2 4 5" />
      </>
    ),
    grocery: <path d="M6 8h12l-1 12H7L6 8Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.justmeats-page { color-scheme: light; }
.justmeats-paper {
  background:
    repeating-linear-gradient(0deg, rgba(122,46,42,0.045) 0 1px, transparent 1px 26px),
    linear-gradient(180deg, #F4EBDD 0%, #E8D8C4 100%);
}
`
