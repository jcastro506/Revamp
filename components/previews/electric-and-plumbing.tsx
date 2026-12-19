"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const SCOPE = "eps-page"

const THEME: ConsultTheme = {
  ink: "#1A1F24",
  paper: "#F3F1EC",
  accent: "#C4782A",
  muted: "#2A3138",
  surface: "#FFFcf7",
  field: "#F3F1EC",
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "electrical", label: "Electrical" },
  { id: "plumbing", label: "Plumbing" },
  { id: "emergency", label: "24-hour" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Residential and commercial electrical service and repairs": { category: "electrical", icon: "bolt" },
  "Residential and commercial plumbing service and repairs": { category: "plumbing", icon: "pipe" },
  "24-hour emergency electrical and plumbing response": { category: "emergency", icon: "clock" },
}

type IconName = "bolt" | "pipe" | "clock"

export function ElectricAndPlumbingPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "electrical" as const, icon: "bolt" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3F1EC] text-[#1A1F24] selection:bg-[#E4D2B0] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4782A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1F24" foreground="#F3F1EC" accent="#C4782A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4782A]/30 bg-[#1A1F24]/94 shadow-[0_12px_40px_rgba(16,20,24,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1A1F24]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className="truncate text-[1.05rem] font-semibold tracking-[0.06em] text-[#F3F1EC] uppercase">Electric & Plumbing</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4782A] uppercase">Honesdale · {lead.hours ?? lead.location}</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3F1EC]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C4782A]">
              Two trades
            </a>
            <a href="#places" className="hover:text-[#C4782A]">
              Addresses
            </a>
            <a href="#contact" className="hover:text-[#C4782A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4782A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3F1EC] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C4782A] px-3.5 text-[13px] font-semibold text-[#1A1F24] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1F24] text-[#F3F1EC]">
          <div className="eps-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div className="eps-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <TradeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-14 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4782A] uppercase">{lead.businessName}</p>
              {lead.principal ? <p className="pv-hero-in mt-2 text-sm tracking-[0.08em]">{lead.principal}</p> : null}
              <h1 className="pv-hero-in pv-hero-in-2 mt-4 text-[clamp(2.6rem,10vw,5.4rem)] leading-[0.9] font-semibold tracking-[-0.045em]">
                Electric
                <span className="mt-1 block text-[0.72em] font-medium tracking-[-0.03em] text-[#F3F1EC]/70">and Plumbing</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F3F1EC]/78">{lead.tagline}</p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C4782A] px-6 text-base font-semibold text-[#1A1F24]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3F1EC]/30 px-6 text-base font-semibold"
                >
                  Prepare a service note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 border border-[#C4782A]/35 bg-[#22282E]/80 p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4782A] uppercase">{lead.hours ?? "Call the shop"}</p>
              <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-3xl font-semibold tracking-tight hover:text-[#C4782A]">
                {lead.phone}
              </a>
              <p className="mt-4 text-sm text-[#F3F1EC]/70">Honesdale, PA</p>
            </aside>
          </div>
        </section>

        <section id="services" aria-labelledby="eps-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4782A] uppercase">Two trades</p>
              <h2 id="eps-services" className="mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
                Electrical, plumbing, and 24-hour response.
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
                    id={`eps-tab-${tab.id}`}
                    aria-controls="eps-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1A1F24] text-[#F3F1EC]" : "border border-[#1A1F24]/15 bg-white hover:border-[#C4782A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="eps-panel" role="tabpanel" aria-labelledby={`eps-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#1A1F24]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4782A]/35 bg-[#F3F1EC] text-[#C4782A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className="mt-5 text-[1.2rem] leading-snug font-semibold tracking-[-0.03em]">{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="The contractor" className="bg-[#1A1F24] text-[#F3F1EC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <ul className="grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-white/10 p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="places" aria-labelledby="eps-places" className="bg-[#F3F1EC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="eps-places" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
                Listed addresses
              </h2>
            </Reveal>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {(lead.locations ?? []).map((place, index) => (
                <Reveal key={place.label} delay={reduced ? 0 : index * 70} as="article" className="border border-[#1A1F24]/10 bg-white p-6">
                  <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase">{place.label}</h3>
                  <p className="mt-2 text-lg leading-snug">{place.address}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="eps-consult" className="bg-[#F3F1EC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 pb-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4782A] uppercase">Request</p>
              <h2 id="eps-consult" className="mt-3 text-[clamp(2rem,4.5vw,3.1rem)] leading-[0.96] font-semibold tracking-[-0.04em]">
                Call 24 hours, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#2A3138]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with Electric and Plumbing Services LLC directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="eps-contact" className="border-t border-[#1A1F24]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <h2 id="eps-contact" className="text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
                {lead.serviceArea.join(" · ")}
              </h2>
              <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1F24] text-[#F3F1EC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-2xl font-semibold tracking-[-0.03em]">Electric and Plumbing Services LLC</p>
            <p className="mt-2 text-sm text-[#F3F1EC]/65">Honesdale, PA</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3F1EC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Service request" />
    </div>
  )
}

function TradeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4782A]/28" fill="none" aria-hidden>
      <path d="M210 70 170 180h50l-20 90 80-130h-50l30-70Z" stroke="currentColor" strokeWidth="2" />
      <path d="M90 300h80v-40h70" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    bolt: <path d="M13 3 6 13h6l-1 8 8-12h-6l0-6Z" />,
    pipe: <path d="M4 12h6l2-4 2 8 2-4h4" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l3 2" />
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
.eps-page { color-scheme: light; }
.eps-grid {
  background-image:
    linear-gradient(rgba(196,120,42,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,120,42,0.08) 1px, transparent 1px);
  background-size: 40px 40px;
}
.eps-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
