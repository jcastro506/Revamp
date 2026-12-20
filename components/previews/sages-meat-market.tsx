"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "sages-page"

const THEME: ConsultTheme = {
  ink: "#2A1C18",
  paper: "#F6F0E6",
  accent: "#8E2F2A",
  muted: "#4A3A34",
  surface: "#FFFCF7",
  field: "#F6F0E6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the market" },
  { id: "counter", label: "The counter" },
  { id: "shop", label: "Shop & orders" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Fresh hand-cut meats": { category: "counter", icon: "cut" },
  "House-made burgers and brats": { category: "counter", icon: "house" },
  "Deli items": { category: "counter", icon: "deli" },
  "Special orders": { category: "shop", icon: "order" },
  "Specialty grocery items": { category: "shop", icon: "grocery" },
}

type IconName = "cut" | "house" | "deli" | "order" | "grocery"

export function SagesMeatMarketPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "counter" as const, icon: "cut" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6F0E6] text-[#2A1C18] selection:bg-[#E8C8B8] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8E2F2A]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A1C18" foreground="#F6F0E6" accent="#C4A484" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-[#2A1C18]/10 bg-[#F6F0E6]/94 backdrop-blur-md" : "border-[#2A1C18]/10 bg-[#F6F0E6]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em]`}>Sages</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#8E2F2A] uppercase">Meat Market · Oswego</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A1C18]/75 lg:flex" aria-label="Preview sections">
            <a href="#counter" className="hover:text-[#8E2F2A]">The counter</a>
            <a href="#hours" className="hover:text-[#8E2F2A]">Hours</a>
            <a href="#contact" className="hover:text-[#8E2F2A]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#2A1C18]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#8E2F2A] px-3.5 text-[13px] font-semibold text-[#F6F0E6] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="sages-paper pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <CleaverMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#8E2F2A] uppercase">Oswego, Illinois · Family owned</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.04em]`}>A traditional butcher shop, deli, and specialty market.</h1>
            <p className={`${display} pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-2xl leading-snug italic`}>{lead.tagline}</p>
            {lead.principal ? <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#4A3A34]">{lead.principal}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#8E2F2A] px-6 text-base font-semibold text-[#F6F0E6]">Call {lead.phone}</a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#2A1C18]/20 px-6 text-base font-semibold">Prepare an order note</button>
            </div>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="bg-[#2A1C18] text-[#F6F0E6]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A484] uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="counter" aria-labelledby="sages-counter">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E2F2A] uppercase">The market</p>
              <h2 id="sages-counter" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Hand-cut meats, house-made items, and special orders.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Market categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`sages-tab-${tab.id}`} aria-controls="sages-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#2A1C18] text-[#F6F0E6]" : "border border-[#2A1C18]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="sages-panel" role="tabpanel" aria-labelledby={`sages-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 60} as="article" className="flex gap-4 border border-[#2A1C18]/10 bg-white p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#8E2F2A]/30 bg-[#F6F0E6] text-[#8E2F2A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#2A1C18]/10 bg-[#F6F0E6] p-5 text-sm leading-relaxed">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="sages-consult" className="bg-[#EBE2D4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E2F2A] uppercase">Order</p>
              <h2 id="sages-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the shop, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A3A34]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop number to speak with Sages Meat Market directly.</p>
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
              <p className="mt-4 text-base text-[#4A3A34]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#2A1C18]/10 bg-[#F6F0E6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8E2F2A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#2A1C18]/10 bg-[#2A1C18] p-6 text-[#F6F0E6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A484] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A1C18] text-[#F6F0E6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Sages Meat Market</p>
            <p className="mt-2 text-sm text-[#F6F0E6]/65">Oswego, IL · Family owned</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6F0E6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Market note" />
    </div>
  )
}

function CleaverMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#8E2F2A]/25" fill="none" aria-hidden>
      <path d="M70 70h90v70H90L70 120V70Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M90 140v50" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cut: <path d="M5 16 16 5l3 3-11 11H5v-3Z" />,
    house: <path d="M5 12h14v6H5zM8 12V8h8v4" />,
    deli: <path d="M6 8h12v10H6zM9 8V6h6v2" />,
    order: <path d="M7 5h10v14H7zM10 9h4M10 13h4" />,
    grocery: <path d="M6 8h12l-1 12H7L6 8Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.sages-page { color-scheme: light; }
.sages-paper {
  background:
    repeating-linear-gradient(0deg, rgba(142,47,42,0.04) 0 1px, transparent 1px 28px),
    linear-gradient(180deg, #F6F0E6 0%, #EBE2D4 100%);
}
`
