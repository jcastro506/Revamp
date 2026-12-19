"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "symphony-page"

const THEME: ConsultTheme = {
  ink: "#1A2230",
  paper: "#F7F5F1",
  accent: "#8A7A5A",
  muted: "#3A4554",
  surface: "#FFFcf8",
  field: "#F7F5F1",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All care" },
  { id: "clean", label: "Cleaning" },
  { id: "specialty", label: "Specialty" },
  { id: "home", label: "Home & pickup" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Eco-friendly dry cleaning and shirt laundering": { category: "clean", icon: "shirt" },
  "Suede, leather, silk, and linen specialty garment care": { category: "specialty", icon: "leather" },
  "Wedding and formal gown cleaning and preservation": { category: "specialty", icon: "gown" },
  "Table and bed linens, wash & fold, and custom alterations": { category: "home", icon: "linen" },
  "Pickup and delivery service": { category: "home", icon: "pickup" },
}

type IconName = "shirt" | "leather" | "gown" | "linen" | "pickup"

export function SymphonyCleanersPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)
  const award = lead.differentiators.find((point) => point.startsWith("Recognized as"))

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
        ...(SERVICE_META[name] ?? { category: "clean" as const, icon: "shirt" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F5F1] text-[#1A2230] selection:bg-[#D9E0EA] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8A7A5A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A2230" foreground="#F7F5F1" accent="#8A7A5A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#1A2230]/10 bg-[#F7F5F1]/94 shadow-[0_10px_30px_rgba(26,34,48,0.08)] backdrop-blur-md" : "border-[#1A2230]/10 bg-[#F7F5F1]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.25rem] leading-none tracking-[-0.03em]`}>Symphony</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#8A7A5A] uppercase">Cleaners · Upper East Side</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1A2230]/75 lg:flex" aria-label="Preview sections">
            <a href="#care" className="hover:text-[#8A7A5A]">
              Garment care
            </a>
            <a href="#shop" className="hover:text-[#8A7A5A]">
              The shop
            </a>
            <a href="#contact" className="hover:text-[#8A7A5A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1A2230]/20 px-3 text-[11px] font-semibold tracking-[0.14em] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1A2230] px-3.5 text-[13px] font-semibold text-[#F7F5F1] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="symphony-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <HangerMark />
          </div>
          <div className="relative mx-auto max-w-4xl px-5 pt-14 pb-12 text-center sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#8A7A5A] uppercase">Upper East Side · First Avenue</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 text-[clamp(3.4rem,12vw,6.4rem)] leading-[0.88] tracking-[-0.03em]`}>Symphony</h1>
            <p className="pv-hero-in pv-hero-in-3 mt-3 text-[15px] font-medium tracking-[0.22em] uppercase">Cleaners</p>
            <div className="mx-auto mt-6 h-px w-16 bg-[#8A7A5A]" aria-hidden />
            <p className={`${display} pv-hero-in pv-hero-in-4 mx-auto mt-6 max-w-lg text-xl leading-snug text-[#3A4554] italic md:text-2xl`}>{lead.tagline}</p>
            {award ? <p className="pv-hero-in pv-hero-in-4 mt-5 text-sm tracking-[0.08em] text-[#2C3E5A]">{award}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#1A2230] px-6 text-base font-semibold text-[#F7F5F1]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#1A2230]/20 px-6 text-base font-semibold"
              >
                Prepare a pickup note
              </button>
            </div>
          </div>
        </section>

        <section id="care" aria-labelledby="symphony-care">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-center text-[11px] font-semibold tracking-[0.22em] text-[#8A7A5A] uppercase">Garment care</p>
              <h2 id="symphony-care" className={`${display} mt-3 text-center text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Cleaning, specialty fabrics, and pickup.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`symphony-tab-${tab.id}`}
                    aria-controls="symphony-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1A2230] text-[#F7F5F1]" : "border border-[#1A2230]/15 bg-white hover:border-[#8A7A5A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="symphony-panel" role="tabpanel" aria-labelledby={`symphony-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#1A2230]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#8A7A5A]/35 text-[#8A7A5A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="symphony-shop" className="bg-[#1A2230] text-[#F7F5F1]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="symphony-shop" className={`${display} text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                First Avenue, between 70th and 71st.
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-white/10 p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="symphony-consult" className="bg-[#F7F5F1]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A7A5A] uppercase">Inquiry</p>
              <h2 id="symphony-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3A4554]">
                This preview form does not send a request to a server. Use it to prepare a call or email about cleaning,
                alterations, or pickup.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="symphony-contact" className="border-t border-[#1A2230]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <h2 id="symphony-contact" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
                The shop
              </h2>
              <p className={`${display} mt-3 text-3xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#3A4554]">{lead.serviceArea.join(" · ")}</p>
              <a href={tel} className="mt-5 inline-flex min-h-11 items-center text-xl font-semibold underline-offset-4 hover:underline">
                {lead.phone}
              </a>
              <a href={`mailto:${lead.email}`} className="mt-2 block break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2230] text-[#F7F5F1]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Symphony Cleaners</p>
            <p className="mt-2 text-sm text-[#F7F5F1]/65">Upper East Side, New York, NY</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F5F1]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Garment care inquiry" />
    </div>
  )
}

function HangerMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#8A7A5A]/30" fill="none" aria-hidden>
      <path d="M120 48c10 0 16 8 16 16 0 10-16 14-16 24" stroke="currentColor" strokeWidth="1.6" />
      <path d="M48 150 120 88l72 62" stroke="currentColor" strokeWidth="1.6" />
      <path d="M56 150h128" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    shirt: <path d="M8 6h8l3 4v10H5V10l3-4Z" />,
    leather: <path d="M7 8h10v10H7zM9 8V6h6v2" />,
    gown: <path d="M12 4 8 10h8L12 4ZM8 10v10h8V10" />,
    linen: <path d="M5 8h14v10H5zM5 12h14" />,
    pickup: <path d="M4 16h16M7 16V9h10v7M9 9V7h6v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.symphony-page { color-scheme: light; }
.symphony-wash {
  background:
    radial-gradient(circle at 50% 0%, rgba(138,122,90,0.12), transparent 36%),
    linear-gradient(180deg, #F7F5F1 0%, #EFEBE3 100%);
}
`
