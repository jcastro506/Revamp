"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "depot-page"

const THEME: ConsultTheme = {
  ink: "#2A221C",
  paper: "#F7F3EC",
  accent: "#A24B32",
  muted: "#4A3B34",
  surface: "#FFFcf7",
  field: "#F7F3EC",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All care" },
  { id: "hair", label: "Hair" },
  { id: "nails", label: "Nails" },
  { id: "salon", label: "The salon" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Haircuts, coloring, and styling": { category: "hair", icon: "hair" },
  "Manicures, pedicures, and full nail salon services": { category: "nails", icon: "nails" },
  "Friendly full-service beauty care in historic downtown High Springs": { category: "salon", icon: "salon" },
}

type IconName = "hair" | "nails" | "salon"

export function HairAndNailDepotPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "salon" as const, icon: "salon" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F3EC] text-[#2A221C] selection:bg-[#E8D3C4] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#A24B32]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A221C" foreground="#F7F3EC" accent="#A24B32" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#2A221C]/10 bg-[#F7F3EC]/94 shadow-[0_10px_30px_rgba(42,34,28,0.08)] backdrop-blur-md" : "border-[#2A221C]/12 bg-[#F7F3EC]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] italic leading-none tracking-[-0.03em]`}>The Depot</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#A24B32] uppercase">Hair & Nails · High Springs</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A221C]/75 lg:flex" aria-label="Preview sections">
            <a href="#care" className="hover:text-[#A24B32]">
              Care
            </a>
            <a href="#hours" className="hover:text-[#A24B32]">
              Hours
            </a>
            <a href="#contact" className="hover:text-[#A24B32]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#2A221C]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#A24B32] px-3.5 text-[13px] font-semibold text-[#F7F3EC] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="depot-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-4 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <MainStreetMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-12 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#A24B32] uppercase">
                High Springs, Florida{lead.foundedYear ? ` · Since ${lead.foundedYear}` : ""}
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.6rem,9vw,5rem)] leading-[0.94] tracking-[-0.035em]`}>
                The Hair and Nail Depot
              </h1>
              <p className={`${display} pv-hero-in pv-hero-in-3 mt-5 max-w-xl text-2xl leading-snug text-[#4A3B34] italic`}>{lead.tagline}</p>
              {lead.established ? <p className="pv-hero-in pv-hero-in-3 mt-3 max-w-xl text-base leading-relaxed text-[#4A3B34]">{lead.established}</p> : null}
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#A24B32] px-6 text-base font-semibold text-[#F7F3EC]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#2A221C]/20 px-6 text-base font-semibold"
                >
                  Prepare an appointment note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 border border-[#A24B32]/30 bg-white/80 p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#A24B32] uppercase">Main Street</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>{lead.address}</p>
              {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#4A3B34]">{lead.hours}</p> : null}
            </aside>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" aria-label="Hours" className="bg-[#2A221C] text-[#F7F3EC]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F7F3EC]/70 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="care" aria-labelledby="depot-care">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A24B32] uppercase">Hair and nails</p>
              <h2 id="depot-care" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Care on Main Street.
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
                    id={`depot-tab-${tab.id}`}
                    aria-controls="depot-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#2A221C] text-[#F7F3EC]" : "border border-[#2A221C]/15 bg-white hover:border-[#A24B32]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="depot-panel" role="tabpanel" aria-labelledby={`depot-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#2A221C]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#A24B32]/30 bg-[#F7F3EC] text-[#A24B32]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.25rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="Main Street" className="bg-[#EFE4D6]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <ul className="grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#2A221C]/10 bg-[#F7F3EC] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="depot-consult" className="bg-[#F7F3EC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A24B32] uppercase">Inquiry</p>
              <h2 id="depot-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the salon, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A3B34]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the salon
                number to speak with The Hair and Nail Depot directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="depot-contact" className="border-t border-[#2A221C]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <h2 id="depot-contact" className={`${display} text-3xl italic tracking-[-0.03em]`}>
                {lead.serviceArea.join(" · ")}
              </h2>
              <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A221C] text-[#F7F3EC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl italic tracking-[-0.03em]`}>The Hair and Nail Depot</p>
            <p className="mt-2 text-sm text-[#F7F3EC]/65">High Springs, FL · Since 2018</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F3EC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Salon inquiry" />
    </div>
  )
}

function MainStreetMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#A24B32]/25" fill="none" aria-hidden>
      <path d="M40 170h160" stroke="currentColor" strokeWidth="1.6" />
      <path d="M60 170V90h40v80M140 170V80h40v90" stroke="currentColor" strokeWidth="1.6" />
      <path d="M70 110h20M150 100h20" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    hair: <path d="M7 7l10 10M17 7 7 17" />,
    nails: <path d="M8 18V8a4 4 0 0 1 8 0v10" />,
    salon: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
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
.depot-page { color-scheme: light; }
.depot-wash {
  background:
    radial-gradient(circle at 86% 8%, rgba(162,75,50,0.12), transparent 30%),
    linear-gradient(180deg, #F7F3EC 0%, #EFE4D6 100%);
}
`
