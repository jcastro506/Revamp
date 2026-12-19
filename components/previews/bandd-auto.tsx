"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const SCOPE = "bandd-page"

const THEME: ConsultTheme = {
  ink: "#1E1C1A",
  paper: "#F1EFEA",
  accent: "#3D4A55",
  muted: "#5C534A",
  surface: "#FFFcf8",
  field: "#F1EFEA",
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "repair", label: "Repair" },
  { id: "maintain", label: "Maintenance" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "General automotive diagnostics and repair": { category: "repair", icon: "diag" },
  "Routine maintenance and mechanical service": { category: "maintain", icon: "wrench" },
}

type IconName = "diag" | "wrench"

export function BanddAutoPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "repair" as const, icon: "diag" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F1EFEA] text-[#1E1C1A] selection:bg-[#D5D0C6] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#3D4A55]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1E1C1A" foreground="#F1EFEA" accent="#3D4A55" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#1E1C1A]/10 bg-[#F1EFEA]/94 shadow-[0_10px_30px_rgba(30,28,26,0.08)] backdrop-blur-md" : "border-[#1E1C1A]/12 bg-[#F1EFEA]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className="truncate text-[1.15rem] font-semibold tracking-[-0.03em]">B & D Auto</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#3D4A55] uppercase">Hopkinsville, KY</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1E1C1A]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#3D4A55]">
              The work
            </a>
            <a href="#shop" className="hover:text-[#3D4A55]">
              The shop
            </a>
            <a href="#contact" className="hover:text-[#3D4A55]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1E1C1A]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1E1C1A] px-3.5 text-[13px] font-semibold text-[#F1EFEA] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="bandd-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-4 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <BayMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-12 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#3D4A55] uppercase">Hopkinsville, Kentucky</p>
              <h1 className="pv-hero-in pv-hero-in-2 mt-4 text-[clamp(3.1rem,12vw,6rem)] leading-[0.88] tracking-[-0.04em]">
                B & D
                <span className="mt-1 block text-[0.42em] tracking-[0.14em] uppercase">Auto Repair</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-xl leading-snug text-[#5C534A]">{lead.tagline}</p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#1E1C1A] px-6 text-base font-semibold text-[#F1EFEA]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#1E1C1A]/20 px-6 text-base font-semibold"
                >
                  Prepare a shop note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 border border-[#3D4A55]/30 bg-white/80 p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#3D4A55] uppercase">Shop</p>
              <p className="mt-3 text-2xl leading-snug tracking-[-0.03em]">{lead.address}</p>
              <a href={tel} className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold hover:text-[#3D4A55]">
                {lead.phone}
              </a>
            </aside>
          </div>
        </section>

        <section id="services" aria-labelledby="bandd-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D4A55] uppercase">The work</p>
              <h2 id="bandd-services" className="mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]">
                Diagnostics, repair, and maintenance.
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
                    id={`bandd-tab-${tab.id}`}
                    aria-controls="bandd-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1E1C1A] text-[#F1EFEA]" : "border border-[#1E1C1A]/15 bg-white hover:border-[#3D4A55]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="bandd-panel" role="tabpanel" aria-labelledby={`bandd-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="flex gap-4 border border-[#1E1C1A]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#3D4A55]/30 bg-[#F1EFEA] text-[#3D4A55]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className="text-[1.3rem] leading-snug tracking-[-0.03em]">{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-label="The shop" className="bg-[#1E1C1A] text-[#F1EFEA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <ul className="grid gap-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-white/10 p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="bandd-consult" className="bg-[#F1EFEA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D4A55] uppercase">Request</p>
              <h2 id="bandd-consult" className="mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]">
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C534A]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with B & D Auto Repair LLC directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="bandd-contact" className="border-t border-[#1E1C1A]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <h2 id="bandd-contact" className="text-4xl tracking-[-0.03em]">
                {lead.serviceArea.join(" · ")}
              </h2>
              <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1E1C1A] text-[#F1EFEA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-2xl tracking-[-0.03em]">B & D Auto Repair LLC</p>
            <p className="mt-2 text-sm text-[#F1EFEA]/65">Hopkinsville, KY</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F1EFEA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop request" />
    </div>
  )
}

function BayMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#3D4A55]/25" fill="none" aria-hidden>
      <path d="M40 170h160" stroke="currentColor" strokeWidth="1.6" />
      <path d="M60 170V80h120v90" stroke="currentColor" strokeWidth="1.6" />
      <path d="M90 170v-50h60v50" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    diag: <path d="M5 12h4l2-5 3 10 2-5h3" />,
    wrench: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.bandd-page { color-scheme: light; }
.bandd-wash {
  background:
    radial-gradient(circle at 88% 10%, rgba(61,74,85,0.12), transparent 30%),
    linear-gradient(180deg, #F1EFEA 0%, #E6E2DA 100%);
}
`
