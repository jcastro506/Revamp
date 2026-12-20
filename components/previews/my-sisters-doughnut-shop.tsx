"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "doughnut-page"

const THEME: ConsultTheme = {
  ink: "#3A241C",
  paper: "#FBF4EA",
  accent: "#C46A6A",
  muted: "#5A4338",
  surface: "#FFFCF7",
  field: "#FBF4EA",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "bake", label: "From the case" },
  { id: "drink", label: "Coffee & takeout" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Fresh donuts": { category: "bake", icon: "donut" },
  "Flavor of the month": { category: "bake", icon: "flavor" },
  "Coffee cakes": { category: "bake", icon: "cake" },
  Coffee: { category: "drink", icon: "coffee" },
  Takeout: { category: "drink", icon: "takeout" },
}

type IconName = "donut" | "flavor" | "cake" | "coffee" | "takeout"

export function MySistersDoughnutShopPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "bake" as const, icon: "donut" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#FBF4EA] text-[#3A241C] selection:bg-[#F0D2C4] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C46A6A]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3A241C" foreground="#FBF4EA" accent="#C46A6A" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-[#3A241C]/10 bg-[#FBF4EA]/94 backdrop-blur-md" : "border-[#3A241C]/10 bg-[#FBF4EA]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em]`}>My Sister’s Lil</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#C46A6A] uppercase">Doughnut Shop · Oswego</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#3A241C]/75 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="hover:text-[#C46A6A]">The case</a>
            <a href="#hours" className="hover:text-[#C46A6A]">Hours</a>
            <a href="#contact" className="hover:text-[#C46A6A]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#3A241C]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C46A6A] px-3.5 text-[13px] font-semibold text-[#FBF4EA] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="doughnut-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <DonutMark />
          </div>
          <div className="relative mx-auto max-w-4xl px-5 pt-14 pb-12 text-center sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#C46A6A] uppercase">Downtown Oswego, Illinois</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 text-[clamp(2.8rem,10vw,5.6rem)] leading-[0.9] tracking-[-0.03em]`}>My Sister’s Lil Doughnut Shop</h1>
            <div className="mx-auto mt-6 h-px w-16 bg-[#C46A6A]" aria-hidden />
            <p className={`${display} pv-hero-in pv-hero-in-3 mx-auto mt-6 max-w-lg text-xl leading-snug italic md:text-2xl`}>{lead.tagline}</p>
            {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mx-auto mt-5 max-w-md text-sm leading-relaxed">{lead.hours}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C46A6A] px-6 text-base font-semibold text-[#FBF4EA]">Call {lead.phone}</a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#3A241C]/20 px-6 text-base font-semibold">Prepare a visit note</button>
            </div>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="bg-[#3A241C] text-[#FBF4EA]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F0D2C4] uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="menu" aria-labelledby="doughnut-menu">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-center text-[11px] font-semibold tracking-[0.22em] text-[#C46A6A] uppercase">Morning counter</p>
              <h2 id="doughnut-menu" className={`${display} mt-3 text-center text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Donuts, coffee, and coffee cakes.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Shop categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`doughnut-tab-${tab.id}`} aria-controls="doughnut-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#3A241C] text-[#FBF4EA]" : "border border-[#3A241C]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="doughnut-panel" role="tabpanel" aria-labelledby={`doughnut-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 70} as="article" className="h-full border border-[#3A241C]/10 bg-white p-5 text-center">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center border border-[#C46A6A]/30 text-[#C46A6A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#3A241C]/10 bg-[#FBF4EA] p-5 text-center text-sm leading-relaxed">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="doughnut-consult" className="bg-[#F3E6D8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C46A6A] uppercase">Visit</p>
              <h2 id="doughnut-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>Call the shop, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4338]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop number to speak with My Sister’s Lil Doughnut Shop directly.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="border-t border-[#3A241C]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 text-center sm:px-8">
            <Reveal>
              <h2 className="text-[11px] font-semibold tracking-[0.22em] uppercase">The shop</h2>
              <p className={`${display} mt-4 text-2xl leading-relaxed`}>{lead.address}</p>
              <p className="mt-2 text-sm tracking-[0.08em] text-[#5A4338]">{lead.serviceArea.join(" · ")}</p>
              <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#3A241C] text-[#FBF4EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>My Sister’s Lil Doughnut Shop</p>
            <p className="mt-2 text-sm text-[#FBF4EA]/65">Oswego, IL · Open every day</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#FBF4EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop note" />
    </div>
  )
}

function DonutMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C46A6A]/30" fill="none" aria-hidden>
      <circle cx="120" cy="120" r="70" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="120" cy="120" r="28" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    donut: <><circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2.5" /></>,
    flavor: <path d="M12 5v4M8 18c0-6 8-6 8 0" />,
    cake: <path d="M5 14h14v6H5zM7 14V10h10v4" />,
    coffee: <path d="M7 8h8v10H7zM15 10h3v5h-3" />,
    takeout: <path d="M6 8h12l-1 12H7L6 8Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.doughnut-page { color-scheme: light; }
.doughnut-wash {
  background:
    radial-gradient(circle at 50% 0%, rgba(196,106,106,0.12), transparent 36%),
    linear-gradient(180deg, #FBF4EA 0%, #F3E6D8 100%);
}
`
