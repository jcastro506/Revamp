"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "pmv-page"

const THEME: ConsultTheme = {
  ink: "#2A2622",
  paper: "#F4F0EA",
  accent: "#8A7348",
  muted: "#4A453E",
  surface: "#FFFcf8",
  field: "#F4F0EA",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "memorial", label: "Memorials" },
  { id: "sign", label: "Signage" },
  { id: "install", label: "Installation" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Custom monuments": { category: "memorial", icon: "stone" },
  "Bronze cemetery memorials": { category: "memorial", icon: "bronze" },
  "Natural stone cemetery memorials": { category: "memorial", icon: "stone" },
  "Plaques and markers": { category: "memorial", icon: "plaque" },
  Headstones: { category: "memorial", icon: "head" },
  "Custom signage": { category: "sign", icon: "sign" },
  "Monument installation": { category: "install", icon: "install" },
}

type IconName = "stone" | "bronze" | "plaque" | "head" | "sign" | "install"

export function PrestigeMonumentPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "memorial" as const, icon: "stone" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F0EA] text-[#2A2622] selection:bg-[#8A7348]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8A7348]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A2622" foreground="#F4F0EA" accent="#C4B08A" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-[#2A2622]/10 bg-[#F4F0EA]/94 backdrop-blur-md" : "border-[#2A2622]/10 bg-[#F4F0EA]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em]`}>Prestige Monument</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#8A7348] uppercase">& Vault Co. · Jacksonville</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A2622]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#8A7348]">Work</a>
            <a href="#craft" className="hover:text-[#8A7348]">Craft</a>
            <a href="#contact" className="hover:text-[#8A7348]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#2A2622]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#2A2622] px-3.5 text-[13px] font-semibold text-[#F4F0EA] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A2622] text-[#F4F0EA]">
          <div className="pmv-stone pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-8 hidden h-72 w-56 will-change-transform md:block" aria-hidden>
            <MonumentMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#C4B08A] uppercase">Jacksonville, Florida · Since 1968</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.04em]`}>Custom monuments, memorials, and signs.</h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F4F0EA]/78">{lead.tagline}</p>
            <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C4B08A] px-6 text-base font-semibold text-[#2A2622]">Call {lead.phone}</a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#F4F0EA]/30 px-6 text-base font-semibold">Prepare a memorial note</button>
            </div>
          </div>
        </section>

        <section id="craft" className="border-b border-[#2A2622]/10">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <ul className="grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#2A2622]/10 bg-white p-5 text-sm leading-relaxed">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" aria-labelledby="pmv-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A7348] uppercase">The shop</p>
              <h2 id="pmv-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Memorials built to specification.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`pmv-tab-${tab.id}`} aria-controls="pmv-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#2A2622] text-[#F4F0EA]" : "border border-[#2A2622]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="pmv-panel" role="tabpanel" aria-labelledby={`pmv-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 60} as="article" className="flex gap-4 border border-[#2A2622]/10 bg-white p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#8A7348]/40 text-[#8A7348]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="pmv-consult" className="bg-[#EAE4DA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A7348] uppercase">Inquiry</p>
              <h2 id="pmv-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the shop, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A453E]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop number to speak with Prestige Monument & Vault Co. directly.</p>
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
              <p className="mt-4 text-base text-[#4A453E]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#2A2622]/10 bg-[#F4F0EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A7348] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#2A2622]/10 bg-[#2A2622] p-6 text-[#F4F0EA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4B08A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2622] text-[#F4F0EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Prestige Monument & Vault Co.</p>
            <p className="mt-2 text-sm text-[#F4F0EA]/65">Jacksonville, FL · Since 1968</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F0EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Memorial inquiry" />
    </div>
  )
}

function MonumentMark() {
  return (
    <svg viewBox="0 0 200 260" className="h-full w-full text-[#C4B08A]/40" fill="none" aria-hidden>
      <path d="M40 230V90c0-40 120-40 120 0v140" stroke="currentColor" strokeWidth="1.6" />
      <path d="M28 230h144" stroke="currentColor" strokeWidth="1.6" />
      <path d="M70 140h60" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    stone: <path d="M7 20V9c0-4 10-4 10 0v11H7Z" />,
    bronze: <path d="M5 8h14v10H5zM8 12h8" />,
    plaque: <path d="M6 6h12v12H6z" />,
    head: <path d="M8 20V10c0-3 8-3 8 0v10H8Z" />,
    sign: <path d="M5 7h14v8H5zM12 15v5" />,
    install: <path d="M4 18h16M8 18V8h8v10" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.pmv-page { color-scheme: light; }
.pmv-stone {
  background:
    radial-gradient(circle at 20% 20%, rgba(196,176,138,0.12), transparent 28%),
    linear-gradient(180deg, #2A2622 0%, #35302B 100%);
}
`
