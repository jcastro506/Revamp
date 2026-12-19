"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "font-sans font-semibold tracking-[-0.045em]"
const SCOPE = "ty-page"

const THEME: ConsultTheme = {
  ink: "#14181F",
  paper: "#F1EDE4",
  accent: "#D4921A",
  muted: "#3E4450",
  surface: "#FFFCF6",
  field: "#F1EDE4",
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "repairs", label: "Repairs" },
  { id: "build", label: "Wiring & light" },
  { id: "power", label: "Power" },
  { id: "inspect", label: "Inspections" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Electrical repairs (wiring, outlets, switches, panels)": { category: "repairs", icon: "panel" },
  "Residential, commercial & industrial electrical": { category: "repairs", icon: "plant" },
  "Interior wiring & rewiring": { category: "build", icon: "wire" },
  "Lighting installation, maintenance & retrofits": { category: "build", icon: "light" },
  Generators: { category: "power", icon: "gen" },
  "24/7 emergency service": { category: "power", icon: "clock" },
  "Certificate of occupancy inspections": { category: "inspect", icon: "check" },
}

type IconName = "panel" | "plant" | "wire" | "light" | "gen" | "clock" | "check"

export function TyElectricPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)
  const emergencyTel = lead.emergencyPhone ? toTelHref(lead.emergencyPhone) : undefined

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
        ...(SERVICE_META[name] ?? { category: "repairs" as const, icon: "panel" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F1EDE4] text-[#14181F] selection:bg-[#D4921A]/30 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#D4921A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#14181F" foreground="#F1EDE4" accent="#D4921A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#D4921A]/30 bg-[#14181F]/95 shadow-[0_12px_40px_rgba(12,14,18,0.32)] backdrop-blur-md" : "border-white/10 bg-[#14181F]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none text-[#F1EDE4] sm:text-[1.2rem]`}>TY Electric Corp.</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#D4921A] uppercase">Rochester · Since 1970</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F1EDE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#D4921A]">
              Services
            </a>
            <a href="#shop" className="hover:text-[#D4921A]">
              The shop
            </a>
            <a href="#contact" className="hover:text-[#D4921A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#D4921A]/55 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F1EDE4] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#D4921A] px-3.5 text-[13px] font-semibold text-[#14181F] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#14181F] text-[#F1EDE4]">
          <div className="ty-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden />
          <div className="ty-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-0 hidden h-[24rem] w-[24rem] will-change-transform md:block" aria-hidden>
            <PanelMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl md:grid-cols-[7.5rem_minmax(0,1fr)]">
            <div className="hidden items-end border-r border-white/10 px-4 py-16 md:flex">
              <p className={`${display} origin-bottom-left -rotate-90 whitespace-nowrap text-5xl tracking-[-0.06em] text-[#D4921A]`}>1970</p>
            </div>
            <div className="px-5 pt-14 pb-16 sm:px-8 md:pt-20">
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#D4921A] uppercase">Electrical · Rochester, NY</p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.92]`}>
                Family owned and operated since 1970.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F1EDE4]/78">
                TY Electric Corp. is a master electrician shop in Rochester, serving residential, commercial, and
                industrial electrical work with free estimates and same day service.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#D4921A] px-6 text-base font-semibold text-[#14181F]">
                  Call {lead.phone}
                </a>
                {emergencyTel && lead.emergencyPhone ? (
                  <a
                    href={emergencyTel}
                    className="inline-flex min-h-14 items-center justify-center border border-[#F1EDE4]/30 px-6 text-base font-semibold"
                  >
                    Emergency {lead.emergencyPhone}
                  </a>
                ) : null}
              </div>
              <p className="pv-hero-in pv-hero-in-5 mt-6 text-sm text-[#F1EDE4]/60 md:hidden">Family owned since 1970</p>
            </div>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#14181F] px-5 py-4 text-[12px] font-semibold tracking-[0.1em] text-[#F1EDE4]/88 uppercase sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="ty-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A6A12] uppercase">The work</p>
              <h2 id="ty-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95]`}>
                Seven published electrical services.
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
                    id={`ty-tab-${tab.id}`}
                    aria-controls="ty-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#14181F] text-[#F1EDE4]" : "border border-[#14181F]/15 bg-white hover:border-[#D4921A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="ty-panel" role="tabpanel" aria-labelledby={`ty-tab-${category}`} className="mt-8 grid gap-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="group flex items-center gap-4 border border-[#14181F]/10 bg-white px-5 py-4 transition hover:border-[#D4921A]/70"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#14181F] text-[#D4921A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.2rem] leading-snug sm:text-[1.4rem]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="ty-shop" className="bg-[#14181F] text-[#F1EDE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4921A] uppercase">Mt. Read Blvd</p>
              <h2 id="ty-shop" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96]`}>
                The Rochester shop.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#F1EDE4]/72">
                TY Electric Corp. publishes a Rochester address and serves the Rochester, NY area.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <article className="border border-white/10 bg-[#1C222C] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4921A] uppercase">Address</p>
                <p className={`${display} mt-3 text-2xl leading-snug`}>{lead.address}</p>
                <p className="mt-4 text-sm text-[#F1EDE4]/65">{lead.serviceArea.join(" · ")}</p>
              </article>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="ty-consult" className="bg-[#F1EDE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A6A12] uppercase">Free estimate</p>
              <h2 id="ty-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96]`}>
                Call for a free estimate.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4450]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with TY Electric Corp. directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="ty-contact" className="border-t border-[#14181F]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A6A12] uppercase">Rochester, NY</p>
              <h2 id="ty-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95]`}>
                Call the main line or the emergency line.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#14181F]/10 bg-[#F1EDE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9A6A12] uppercase">Main</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              {lead.emergencyPhone && emergencyTel ? (
                <Reveal delay={reduced ? 0 : 70}>
                  <article className="h-full border border-[#14181F]/10 bg-[#14181F] p-6 text-[#F1EDE4]">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4921A] uppercase">Emergency</p>
                    <a href={emergencyTel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#D4921A]">
                      {lead.emergencyPhone}
                    </a>
                  </article>
                </Reveal>
              ) : null}
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#14181F]/10 bg-[#F1EDE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9A6A12] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all text-base underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#14181F] text-[#F1EDE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl`}>TY Electric Corp.</p>
            <p className="mt-2 text-sm text-[#F1EDE4]/65">Rochester, NY · Since 1970</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F1EDE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Electrical request" />
    </div>
  )
}

function PanelMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#D4921A]/28" fill="none" aria-hidden>
      <rect x="90" y="70" width="240" height="280" stroke="currentColor" strokeWidth="2" />
      <path d="M130 120h160M130 170h160M130 220h160M130 270h100" stroke="currentColor" strokeWidth="2" />
      <circle cx="300" cy="270" r="10" stroke="currentColor" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    panel: <path d="M6 4h12v16H6zM9 8h6M9 12h6M9 16h4" />,
    plant: <path d="M4 20V9l8-5 8 5v11H4Zm5-6h6" />,
    wire: <path d="M4 12h6l2-4 2 8 2-4h4" />,
    light: (
      <>
        <path d="M9 18h6M10 21h4" />
        <path d="M12 3a6 6 0 0 1 3 11H9A6 6 0 0 1 12 3Z" />
      </>
    ),
    gen: <path d="M5 9h14v9H5zM8 9V6h8v3M12 12v3" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l3 2" />
      </>
    ),
    check: <path d="M5 12.5 10 17l9-10" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.ty-page { color-scheme: light; }
.ty-grid {
  background-image:
    linear-gradient(rgba(212,146,26,0.09) 1px, transparent 1px),
    linear-gradient(90deg, rgba(212,146,26,0.09) 1px, transparent 1px);
  background-size: 28px 28px;
}
.ty-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
