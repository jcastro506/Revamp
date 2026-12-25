"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "andrews-page"

const THEME: ConsultTheme = {
  ink: "#141618",
  paper: "#E8E4DC",
  accent: "#E08A2C",
  muted: "#3A3E42",
  surface: "#F4F1EA",
  field: "#E8E4DC",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "mobile", label: "Mobile" },
  { id: "shop", label: "Shop" },
  { id: "fab", label: "Fabrication" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Mobile on-site welding": { category: "mobile", icon: "truck" },
  "Shop welding (by appointment)": { category: "shop", icon: "shop" },
  "Custom metal fabrication": { category: "fab", icon: "fab" },
  "Fire escapes": { category: "fab", icon: "escape" },
  "Gas pipe welding": { category: "mobile", icon: "pipe" },
  "Trailer repair": { category: "mobile", icon: "trailer" },
  "Boat welding": { category: "shop", icon: "boat" },
  "Automotive welding repair": { category: "shop", icon: "auto" },
  "Wrought iron gates": { category: "fab", icon: "gate" },
  Staircases: { category: "fab", icon: "stair" },
  "ADA handrails": { category: "fab", icon: "rail" },
  "Aluminum, stainless steel and cast iron repair": { category: "shop", icon: "metal" },
}

type IconName = "truck" | "shop" | "fab" | "escape" | "pipe" | "trailer" | "boat" | "auto" | "gate" | "stair" | "rail" | "metal"

export function AndrewsMobileShopWeldingPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "fab" as const, icon: "fab" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8E4DC] text-[#141618] selection:bg-[#E08A2C]/30 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E08A2C]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#141618" foreground="#E8E4DC" accent="#E08A2C" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#E08A2C]/30 bg-[#141618]/94 shadow-[0_12px_40px_rgba(8,10,12,0.32)] backdrop-blur-md" : "border-white/10 bg-[#141618]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E8E4DC]`}>Andrew&apos;s Welding</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E08A2C] uppercase">Memphis · Mobile & shop</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8E4DC]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="hover:text-[#E08A2C]">
              Work
            </a>
            <a href="#area" className="hover:text-[#E08A2C]">
              Area
            </a>
            <a href="#contact" className="hover:text-[#E08A2C]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E08A2C]/55 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8E4DC] uppercase"
            >
              Job note
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#E08A2C] px-3.5 text-[13px] font-semibold text-[#141618] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#141618] text-[#E8E4DC]">
          <div className="andrews-steel pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-y-0 left-0 w-1.5 bg-[#E08A2C]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <SparkMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E08A2C] uppercase">
                Mobile and shop welding · Memphis, TN · Since {lead.foundedYear}
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.7rem,8.4vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Arc, steel,
                <span className="mt-2 block italic text-[#F0B35A]">and a truck that rolls 24/7.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#E8E4DC]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 inline-block border border-[#E08A2C]/45 px-4 py-3 text-sm leading-relaxed">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#E08A2C] px-6 text-base font-semibold text-[#141618]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E8E4DC]/30 px-6 text-base font-semibold"
                >
                  Prepare a job note
                </button>
              </div>
            </div>
            <div className="pv-hero-in pv-hero-in-6 self-start border border-[#E08A2C]/35 bg-[#1C2024]/80 p-6 md:mt-8">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E08A2C] uppercase">Shop</p>
                <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#E8E4DC]/70">Veteran-family owned and operated.</p>
                {lead.hours ? <p className="mt-3 text-sm leading-relaxed text-[#E8E4DC]/70">{lead.hours}</p> : null}
              </div>
              <div className="mt-6 grid gap-2">
                <a href={tel} className="inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline">
                  {lead.phone}
                </a>
                <a href={`mailto:${lead.email}`} className="inline-flex min-h-11 items-center break-all text-sm underline-offset-4 hover:underline">
                  {lead.email}
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#E08A2C] text-[#141618]">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 py-8 sm:px-8 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Mobile</p>
              <p className={`${display} mt-2 text-2xl leading-snug md:text-3xl`}>24/7 mobile on-site welding.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Shop</p>
              <p className={`${display} mt-2 text-2xl leading-snug md:text-3xl`}>Shop welding by appointment.</p>
            </Reveal>
          </div>
        </section>

        <section id="work" aria-labelledby="andrews-work" className="scroll-mt-24 bg-[#E8E4DC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B45A12] uppercase">The work</p>
              <h2 id="andrews-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Mobile calls, shop appointments, and custom fabrication.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Welding categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`andrews-tab-${tab.id}`}
                    aria-controls="andrews-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#141618] text-[#E8E4DC]" : "border border-[#141618]/15 bg-[#F4F1EA]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="andrews-panel" role="tabpanel" aria-labelledby={`andrews-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 55}
                  as="article"
                  className="h-full border border-[#141618]/10 bg-[#F4F1EA] p-5"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#E08A2C]/40 bg-[#E8E4DC] text-[#B45A12]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.25rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 60} as="li" className="border border-[#141618]/10 bg-[#F4F1EA] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="area" className="scroll-mt-24 border-t border-[#141618]/10 bg-[#F4F1EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B45A12] uppercase">Service area</p>
              <h2 className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Memphis and the surrounding counties.
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lead.serviceArea.map((place, index) => (
                <Reveal key={place} delay={reduced ? 0 : index * 50} as="li" className="border border-[#141618]/10 bg-[#E8E4DC] px-4 py-4 text-sm">
                  {place}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="andrews-consult" className="bg-[#D9D3C6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B45A12] uppercase">Job</p>
              <h2 id="andrews-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3A3E42]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with Andrew&apos;s Mobile &amp; Shop Welding directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 bg-[#141618] text-[#E8E4DC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E08A2C] uppercase">Memphis, TN</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              {lead.hours ? <p className="mt-4 text-base text-[#E8E4DC]/75">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-white/10 bg-[#1C2024] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E08A2C] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-white/10 bg-[#1C2024] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E08A2C] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0E1012] text-[#E8E4DC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Andrew&apos;s Mobile &amp; Shop Welding</p>
            <p className="mt-2 text-sm text-[#E8E4DC]/65">Memphis, TN · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8E4DC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Job note" />
    </div>
  )
}

function SparkMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#E08A2C]/28" fill="none" aria-hidden>
      <path d="M120 28 132 96l68-12-56 40 36 60-60-36-36 60 12-68-68 12 56-40-36-60 60 36Z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="120" cy="120" r="18" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    truck: <path d="M4 14h10V8H4v6Zm10 0h4l2 3v3h-2M6 18.5a1.5 1.5 0 1 0 0 .1M16 18.5a1.5 1.5 0 1 0 0 .1" />,
    shop: <path d="M5 19V9l7-4 7 4v10H5Zm4 0v-5h6v5" />,
    fab: <path d="M5 17 12 5l7 12H5Zm7-4v4" />,
    escape: <path d="M8 5h8v14H8zM8 9h8M8 13h8" />,
    pipe: <path d="M4 10h16v4H4zM8 10V7h8v3" />,
    trailer: <path d="M3 14h12V9H3v5Zm12 0h4l2 3H15M6 18.5h.1M16 18.5h.1" />,
    boat: <path d="M4 14h16l-2 4H6l-2-4Zm4-2 4-6 4 6" />,
    auto: <path d="M5 14h14l-1.5-4H6.5L5 14Zm2 3h.1M17 17h.1M7 11h10" />,
    gate: <path d="M6 5h12v14H6zM12 5v14M6 12h12" />,
    stair: <path d="M5 19h4v-4h4v-4h4V7h2" />,
    rail: <path d="M5 8h14M5 16h14M8 8v8M16 8v8" />,
    metal: <path d="M6 7h12v10H6zM9 10h6M9 14h6" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.andrews-page { color-scheme: light; }
.andrews-steel {
  background:
    linear-gradient(180deg, rgba(224,138,44,0.14), transparent 30%),
    repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 18px),
    repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 18px),
    linear-gradient(180deg, #141618 0%, #1C2024 100%);
}
`
