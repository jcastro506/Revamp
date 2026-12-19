"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "font-sans font-semibold tracking-[-0.04em]"
const SCOPE = "glec-page"

const THEME: ConsultTheme = {
  ink: "#0C2C38",
  paper: "#E7F0F3",
  accent: "#C9A227",
  muted: "#34515C",
  surface: "#F7FBFC",
  field: "#E7F0F3",
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "home", label: "Residential" },
  { id: "business", label: "Commercial" },
  { id: "power", label: "Generators" },
  { id: "emergency", label: "24/7" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Residential electrical services": { category: "home", icon: "home" },
  "Commercial electrical services": { category: "business", icon: "shop" },
  "Generator installation & service (authorized Generac PowerPro dealer)": { category: "power", icon: "gen" },
  "24/7 emergency electrical service": { category: "emergency", icon: "clock" },
  "Interior & exterior electrical": { category: "home", icon: "wire" },
}

type IconName = "home" | "shop" | "gen" | "clock" | "wire"

export function GreatLakesElectricalPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "home" as const, icon: "home" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)
  const generator = lead.services.find((item) => item.toLowerCase().includes("generator"))
  const licenses = lead.differentiators.filter((point) => point.toLowerCase().includes("licensed"))

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E7F0F3] text-[#0C2C38] selection:bg-[#C9A227]/30 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C9A227]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#0C2C38" foreground="#E7F0F3" accent="#C9A227" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#0C2C38]/10 bg-[#E7F0F3]/94 shadow-[0_10px_30px_rgba(12,44,56,0.08)] backdrop-blur-md" : "border-[#0C2C38]/10 bg-[#E7F0F3]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.02rem] leading-none sm:text-[1.15rem]`}>Great Lakes Electrical</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] text-[#1F6A78] uppercase">Toledo · Since 1987</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#0C2C38]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#1F6A78]">
              Services
            </a>
            <a href="#generator" className="hover:text-[#1F6A78]">
              Generators
            </a>
            <a href="#contact" className="hover:text-[#1F6A78]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#0C2C38]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#0C2C38] px-3.5 text-[13px] font-semibold text-[#E7F0F3] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="glec-sky pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute inset-x-0 bottom-0 will-change-transform" aria-hidden>
            <LakeHorizon />
          </div>
          <div className="relative z-10 mx-auto max-w-6xl px-5 pt-14 pb-28 sm:px-8 md:pt-16 md:pb-32">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#1F6A78] uppercase">Electrical · Toledo, OH</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.7rem,8vw,5.4rem)] leading-[0.92]`}>
              Residential, commercial, and generator work since 1987.
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#34515C]">
              {lead.tagline}. Great Lakes Electrical Contracting, Inc. is family owned, with free estimates and 24/7
              emergency electrical service.
            </p>
            <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#0C2C38] px-6 text-base font-semibold text-[#E7F0F3]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#0C2C38]/20 bg-white/70 px-6 text-base font-semibold"
              >
                {lead.primaryCta}
              </button>
            </div>
          </div>
        </section>

        <section className="border-y border-[#0C2C38]/10 bg-[#0C2C38] text-[#E7F0F3]">
          <ul className="mx-auto grid max-w-6xl gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#0C2C38] px-5 py-4 text-[12px] font-semibold tracking-[0.08em] uppercase sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="glec-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F6A78] uppercase">The work</p>
              <h2 id="glec-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95]`}>
                Five published electrical services.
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
                    id={`glec-tab-${tab.id}`}
                    aria-controls="glec-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#0C2C38] text-[#E7F0F3]" : "border border-[#0C2C38]/15 bg-white hover:border-[#1F6A78]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="glec-panel" role="tabpanel" aria-labelledby={`glec-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group border border-[#0C2C38]/10 bg-white p-6 transition hover:-translate-y-1 hover:border-[#C9A227]/80"
                >
                  <span className="flex h-12 w-12 items-center justify-center bg-[#E7F0F3] text-[#1F6A78] transition group-hover:bg-[#0C2C38] group-hover:text-[#C9A227]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.35rem] leading-snug`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {generator ? (
          <section id="generator" aria-labelledby="glec-gen" className="bg-[#123844] text-[#E7F0F3]">
            <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center md:py-20">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9A227] uppercase">Standby power</p>
                <h2 id="glec-gen" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96]`}>
                  Generator installation and service.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#E7F0F3]/75">{generator}.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80}>
                <div className="border border-[#C9A227]/35 bg-[#0C2C38] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A227] uppercase">Licensed in two states</p>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                    {licenses.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm text-[#E7F0F3]/65">{lead.serviceArea.join(" · ")}</p>
                </div>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section aria-labelledby="glec-consult" className="bg-[#E7F0F3]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F6A78] uppercase">Estimate</p>
              <h2 id="glec-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96]`}>
                Call 24/7 for an estimate.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#34515C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with Great Lakes Electrical Contracting, Inc. directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="glec-contact" className="border-t border-[#0C2C38]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F6A78] uppercase">Toledo, OH</p>
              <h2 id="glec-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95]`}>
                {lead.address}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#0C2C38]/10 bg-[#0C2C38] p-6 text-[#E7F0F3]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A227] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C9A227]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80}>
                <article className="h-full border border-[#0C2C38]/10 bg-[#E7F0F3] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1F6A78] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all text-xl underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0C2C38] text-[#E7F0F3]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl`}>Great Lakes Electrical Contracting, Inc.</p>
            <p className="mt-2 text-sm text-[#E7F0F3]/65">Toledo, OH · Since 1987</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E7F0F3]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Electrical request" />
    </div>
  )
}

function LakeHorizon() {
  return (
    <svg viewBox="0 0 1200 180" preserveAspectRatio="none" className="block h-28 w-full text-[#1F6A78]/50 md:h-36" fill="none" aria-hidden>
      <path d="M0 90c80 30 160-30 240 0s160 30 240 0 160-30 240 0 160 30 240 0 160-30 240 0v90H0Z" fill="currentColor" />
      <path d="M0 118c90 22 170-18 260 0s170 22 260 0 170-22 260 0 170 18 260 0 110-16 160 0" stroke="#C9A227" strokeWidth="2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    shop: <path d="M4 10h16v9H4zM7 10V7h10v3" />,
    gen: <path d="M5 9h14v9H5zM8 9V6h8v3M12 12v3" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v5l3 2" />
      </>
    ),
    wire: <path d="M4 12h6l2-4 2 8 2-4h4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.glec-page { color-scheme: light; }
.glec-sky {
  background:
    radial-gradient(70% 50% at 80% 0%, rgba(201,162,39,0.18), transparent 50%),
    linear-gradient(180deg, #F4FBFC 0%, #D5E6EB 58%, #C3D9E0 100%);
}
`
