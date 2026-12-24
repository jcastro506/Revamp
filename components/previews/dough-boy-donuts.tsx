"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "doughboy-page"

const THEME: ConsultTheme = {
  ink: "#1B3348",
  paper: "#F8F1E4",
  accent: "#C4842A",
  muted: "#3E4A54",
  surface: "#FFFBF4",
  field: "#F8F1E4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the counter" },
  { id: "bake", label: "From the case" },
  { id: "morning", label: "Breakfast & coffee" },
  { id: "shop", label: "Shop" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Homemade donuts": { category: "bake", icon: "donut" },
  "Muffins and other pastries": { category: "bake", icon: "muffin" },
  "Breakfast sandwiches": { category: "morning", icon: "sandwich" },
  "New England Coffee and hot/cold beverages": { category: "morning", icon: "coffee" },
  "Gift certificates": { category: "shop", icon: "gift" },
  "Retail and wholesale": { category: "shop", icon: "wholesale" },
}

type IconName = "donut" | "muffin" | "sandwich" | "coffee" | "gift" | "wholesale"

export function DoughBoyDonutsPreview({ lead }: { lead: LeadPreview }) {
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
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F8F1E4] text-[#1B3348] selection:bg-[#C4842A]/28 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4842A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1B3348" foreground="#F8F1E4" accent="#C4842A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#1B3348]/10 bg-[#F8F1E4]/94 backdrop-blur-md" : "border-[#1B3348]/10 bg-[#F8F1E4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em]`}>Dough Boy</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#C4842A] uppercase">Donuts · Limerick, Maine</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1B3348]/75 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="hover:text-[#C4842A]">
              The counter
            </a>
            <a href="#hours" className="hover:text-[#C4842A]">
              Hours
            </a>
            <a href="#contact" className="hover:text-[#C4842A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1B3348]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Visit note
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1B3348] px-3.5 text-[13px] font-semibold text-[#F8F1E4] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="doughboy-morning pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <LakeDonutMark />
          </div>
          <div className="relative mx-auto max-w-4xl px-5 pt-14 pb-12 text-center sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#C4842A] uppercase">Limerick, Maine · Sokokis Lake</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 text-[clamp(2.8rem,10vw,5.6rem)] leading-[0.9] tracking-[-0.03em]`}>
              Dough Boy Donuts
            </h1>
            <div className="mx-auto mt-6 h-px w-16 bg-[#C4842A]" aria-hidden />
            <p className={`${display} pv-hero-in pv-hero-in-3 mx-auto mt-6 max-w-lg text-xl leading-snug italic md:text-2xl`}>{lead.tagline}</p>
            {lead.established ? <p className="pv-hero-in pv-hero-in-3 mx-auto mt-3 max-w-lg text-sm text-[#3E4A54]">{lead.established}</p> : null}
            {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mx-auto mt-5 max-w-md text-sm leading-relaxed">{lead.hours}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#1B3348] px-6 text-base font-semibold text-[#F8F1E4]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#1B3348]/20 px-6 text-base font-semibold"
              >
                Prepare a visit note
              </button>
            </div>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="bg-[#1B3348] text-[#F8F1E4]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4842A] uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section className="bg-[#C4842A] text-[#1B3348]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">By boat or by road</p>
              <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug md:text-3xl`}>
                Dock space for customers arriving by boat on Sokokis Lake.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="menu" aria-labelledby="doughboy-menu">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-center text-[11px] font-semibold tracking-[0.22em] text-[#C4842A] uppercase">Morning counter</p>
              <h2 id="doughboy-menu" className={`${display} mt-3 text-center text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Homemade donuts, pastries, breakfast, and coffee.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Shop categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`doughboy-tab-${tab.id}`}
                    aria-controls="doughboy-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#1B3348] text-[#F8F1E4]" : "border border-[#1B3348]/15 bg-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="doughboy-panel" role="tabpanel" aria-labelledby={`doughboy-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#1B3348]/10 bg-white p-5 text-center"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center border border-[#C4842A]/40 text-[#C4842A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.25rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal
                  key={point}
                  delay={reduced ? 0 : index * 70}
                  as="li"
                  className="border border-[#1B3348]/10 bg-[#F8F1E4] p-5 text-center text-sm leading-relaxed"
                >
                  {point}
                </Reveal>
              ))}
            </ul>
            {lead.principal ? (
              <Reveal className="mt-8">
                <p className="text-center text-sm text-[#3E4A54]">Owner {lead.principal}</p>
              </Reveal>
            ) : null}
          </div>
        </section>

        <section aria-labelledby="doughboy-consult" className="bg-[#F3E2C4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4842A] uppercase">Visit</p>
              <h2 id="doughboy-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A54]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with Dough Boy Donuts directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="border-t border-[#1B3348]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 text-center sm:px-8">
            <Reveal>
              <h2 className="text-[11px] font-semibold tracking-[0.22em] uppercase">The shop</h2>
              <p className={`${display} mt-4 text-2xl leading-relaxed`}>{lead.address}</p>
              <p className="mt-2 text-sm tracking-[0.08em] text-[#3E4A54]">{lead.serviceArea.join(" · ")}</p>
              <div className="mt-5 flex flex-col items-center">
                <a href={tel} className="inline-flex min-h-11 items-center text-xl font-semibold">
                  {lead.phone}
                </a>
                <a href={`mailto:${lead.email}`} className="inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                  {lead.email}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1B3348] text-[#F8F1E4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Dough Boy Donuts</p>
            <p className="mt-2 text-sm text-[#F8F1E4]/65">Limerick, ME · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F8F1E4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop note" />
    </div>
  )
}

function LakeDonutMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#1B3348]/22" fill="none" aria-hidden>
      <circle cx="120" cy="108" r="62" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="120" cy="108" r="24" stroke="currentColor" strokeWidth="1.4" />
      <path d="M40 188c28-16 52-16 80 0s52 16 80 0" stroke="currentColor" strokeWidth="1.4" />
      <path d="M52 204c24-12 48-12 72 0s48 12 72 0" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    donut: (
      <>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    muffin: <path d="M7 14h10v6H7zM8 14c0-4 8-4 8 0" />,
    sandwich: <path d="M5 10h14v3H5zM5 14h14v3H5z" />,
    coffee: <path d="M7 8h8v10H7zM15 10h3v5h-3" />,
    gift: <path d="M6 11h12v8H6zM12 11v8M6 11l3-4h6l3 4" />,
    wholesale: <path d="M5 8h14v12H5zM9 8V6h6v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.doughboy-page { color-scheme: light; }
.doughboy-morning {
  background:
    radial-gradient(circle at 50% 0%, rgba(196,132,42,0.16), transparent 38%),
    linear-gradient(180deg, #F8F1E4 0%, #F3E2C4 100%);
}
`
