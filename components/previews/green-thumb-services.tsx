"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "greenthumb-page"

const THEME: ConsultTheme = {
  ink: "#1C3324",
  paper: "#F7F3EA",
  accent: "#6B8F71",
  muted: "#3E4A3C",
  surface: "#FFFCF6",
  field: "#EDE6D6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "interior", label: "Interior" },
  { id: "exterior", label: "Exterior" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Interior landscape design and weekly plant care": { category: "interior", icon: "interior" },
  "Plant replacement and lease programs": { category: "interior", icon: "lease" },
  "Living plant walls": { category: "interior", icon: "wall" },
  "Indoor water features": { category: "interior", icon: "water" },
  "Flower color programs": { category: "interior", icon: "flower" },
  "Exterior landscape and lawn care maintenance": { category: "exterior", icon: "lawn" },
  "Commercial and residential grounds care": { category: "exterior", icon: "grounds" },
}

type IconName = "interior" | "lease" | "wall" | "water" | "flower" | "lawn" | "grounds"

export function GreenThumbServicesPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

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
        ...(SERVICE_META[name] ?? { category: "interior" as const, icon: "interior" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F3EA] text-[#1C3324] selection:bg-[#6B8F71]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#6B8F71]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C3324" foreground="#F7F3EA" accent="#C9B48A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#1C3324]/10 bg-[#F7F3EA]/94 backdrop-blur-md" : "border-[#1C3324]/10 bg-[#F7F3EA]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em]`}>Green Thumb</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#6B8F71] uppercase">Services · Huntingdon</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1C3324]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#6B8F71]">
              Services
            </a>
            <a href="#craft" className="hover:text-[#6B8F71]">
              Craft
            </a>
            <a href="#contact" className="hover:text-[#6B8F71]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#1C3324]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase">
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1C3324] px-3.5 text-[13px] font-semibold text-[#F7F3EA] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="greenthumb-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-4 hidden h-[28rem] w-[28rem] will-change-transform md:block" aria-hidden>
            <LeafMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#6B8F71] uppercase">
                Interior & exterior landscaping · Huntingdon, PA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-xl text-[clamp(3.1rem,9vw,5.8rem)] leading-[0.9] tracking-[-0.04em]`}>
                Plants indoors.
                <span className="mt-1 block italic text-[#3E5A42]">Grounds outdoors.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#3E4A3C]">
                Green Thumb Services LLC is owner-operated by {lead.principal}. {lead.established}. Interior plantscaping,
                living walls, and exterior grounds care for Huntingdon County, Centre County, and State College.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#1C3324] px-6 text-base font-semibold text-[#F7F3EA]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#1C3324]/20 px-6 text-base font-semibold">
                  Prepare a landscape note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 border border-[#1C3324]/10 bg-[#EDE6D6]/80 p-6 shadow-[0_20px_50px_rgba(28,51,36,0.08)]">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#6B8F71] uppercase">Since March 1993</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.principal}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#3E4A3C]">Weekly interior maintenance starting at $25/week.</p>
              <p className="mt-4 text-sm leading-relaxed">{lead.address}</p>
            </aside>
          </div>
        </section>

        <section id="services" aria-labelledby="greenthumb-services" className="bg-[#1C3324] text-[#F7F3EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9B48A] uppercase">The work</p>
              <h2 id="greenthumb-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Interior plantscaping and exterior grounds care.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Landscape categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`greenthumb-tab-${tab.id}`}
                    aria-controls="greenthumb-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#C9B48A] text-[#1C3324]" : "border border-white/15 text-[#F7F3EA]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="greenthumb-panel" role="tabpanel" aria-labelledby={`greenthumb-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="flex gap-4 border border-white/10 bg-[#243C2C] p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C9B48A]/35 text-[#C9B48A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9B48A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </p>
                    <h3 className={`${display} mt-2 text-[1.35rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="craft" aria-labelledby="greenthumb-craft" className="bg-[#EDE6D6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B8F71] uppercase">On the record</p>
              <h2 id="greenthumb-craft" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Three decades of interior and exterior work.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-4 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#1C3324]/10 bg-[#F7F3EA] p-6 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#3E4A3C]">Serving {lead.serviceArea.join(" · ")}.</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="greenthumb-consult" className="bg-[#F7F3EA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B8F71] uppercase">Inquiry</p>
              <h2 id="greenthumb-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Green Thumb, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A3C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with Green Thumb Services LLC directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="greenthumb-contact" className="border-t border-[#1C3324]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B8F71] uppercase">Huntingdon, PA</p>
              <h2 id="greenthumb-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Visit, call, or write.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1C3324]/10 bg-[#F7F3EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6B8F71] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full bg-[#1C3324] p-6 text-[#F7F3EA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9B48A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold hover:text-[#C9B48A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1C3324]/10 bg-[#F7F3EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6B8F71] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C3324] text-[#F7F3EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Green Thumb Services LLC</p>
            <p className="mt-2 text-sm text-[#F7F3EA]/65">Huntingdon, PA · Founded in March 1993</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F3EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Landscape request" />
    </div>
  )
}

function LeafMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#6B8F71]/30" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="168" stroke="currentColor" strokeWidth="1" />
      <path d="M210 330C206 230 214 160 208 78" stroke="currentColor" strokeWidth="1.6" />
      <path d="M208 250C148 232 108 188 96 132" stroke="currentColor" strokeWidth="1.4" />
      <path d="M212 206C274 190 322 146 334 92" stroke="currentColor" strokeWidth="1.4" />
      <path d="M206 148C170 130 150 94 146 56" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    interior: (
      <>
        <path d="M12 20V10" />
        <path d="M12 12c-4-1-6-4-6-7 4 0 6 2 6 7Z" />
        <path d="M12 11c4-1 6-4 6-7-4 0-6 2-6 7Z" />
      </>
    ),
    lease: <path d="M7 5h10v14H7zM10 9h4M10 13h4" />,
    wall: (
      <>
        <rect x="5" y="4" width="14" height="16" />
        <path d="M5 10h14M5 15h14M10 4v16" />
      </>
    ),
    water: <path d="M12 4c4 6 6 9 6 12a6 6 0 1 1-12 0c0-3 2-6 6-12Z" />,
    flower: (
      <>
        <circle cx="12" cy="10" r="3" />
        <path d="M12 13v7M8 20h8" />
      </>
    ),
    lawn: <path d="M4 17c2-6 4-6 6 0 2-6 4-6 6 0 2-6 4-6 4 0" />,
    grounds: (
      <>
        <path d="M4 18h16" />
        <path d="M7 18V10l5-5 5 5v8" />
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
.greenthumb-page { color-scheme: light; }
.greenthumb-wash {
  background:
    radial-gradient(circle at 12% 18%, rgba(107,143,113,0.16), transparent 32%),
    radial-gradient(circle at 88% 8%, rgba(201,180,138,0.18), transparent 28%),
    linear-gradient(180deg, #F7F3EA 0%, #EDE6D6 100%);
}
`
