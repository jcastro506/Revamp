"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "nikib-page"

const THEME: ConsultTheme = {
  ink: "#1F1C18",
  paper: "#F7F0E4",
  accent: "#8E2A22",
  muted: "#4A433C",
  surface: "#FFF9F0",
  field: "#F7F0E4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the menu" },
  { id: "pizza", label: "Pizza" },
  { id: "kitchen", label: "Kitchen" },
  { id: "service", label: "Service" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Pizza (including specialty pizzas and the 20-inch Big Jo-Jo's)": { category: "pizza", icon: "pizza" },
  "Pizza buffet Friday & Saturday 5-8 PM": { category: "pizza", icon: "buffet" },
  Subs: { category: "kitchen", icon: "sub" },
  Salads: { category: "kitchen", icon: "salad" },
  "Pasta (baked ziti)": { category: "kitchen", icon: "pasta" },
  Appetizers: { category: "kitchen", icon: "app" },
  "Dine-in, carry-out and delivery": { category: "service", icon: "service" },
}

type IconName = "pizza" | "buffet" | "sub" | "salad" | "pasta" | "app" | "service"

export function NikiBsPizzeriaPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "kitchen" as const, icon: "pizza" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F0E4] text-[#1F1C18] selection:bg-[#C24A2E]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8E2A22]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1F1C18" foreground="#F7F0E4" accent="#C24A2E" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#1F1C18]/10 bg-[#F7F0E4]/94 backdrop-blur-md" : "border-[#1F1C18]/10 bg-[#F7F0E4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em]`}>Niki B&apos;s</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#8E2A22] uppercase">Pizzeria · Whitehouse</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1F1C18]/75 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="hover:text-[#8E2A22]">
              Menu
            </a>
            <a href="#hours" className="hover:text-[#8E2A22]">
              Hours
            </a>
            <a href="#contact" className="hover:text-[#8E2A22]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1F1C18]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Order note
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#8E2A22] px-3.5 text-[13px] font-semibold text-[#F7F0E4] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="nikib-flour pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-x-0 top-0 h-2 bg-[#8E2A22]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-4 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <OvenMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-14 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#8E2A22] uppercase">Whitehouse, Ohio · Family-owned pizzeria</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(3rem,9vw,6rem)] leading-[0.88] tracking-[-0.04em]`}>
              Niki B&apos;s Pizzeria
              <span className="mt-2 block italic text-[#8E2A22]">family-owned pizza in Whitehouse.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-4 text-sm tracking-[0.04em] text-[#4A5340]">Formerly Jo-Jo&apos;s Pizza</p>
            <p className={`${display} pv-hero-in pv-hero-in-3 mt-5 max-w-xl text-2xl leading-snug italic`}>{lead.tagline}</p>
            {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#4A433C]">{lead.hours}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#8E2A22] px-6 text-base font-semibold text-[#F7F0E4]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#1F1C18]/20 px-6 text-base font-semibold"
              >
                Prepare an order note
              </button>
            </div>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="bg-[#1F1C18] text-[#F7F0E4]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C24A2E] uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section className="bg-[#C24A2E] text-[#F7F0E4]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:px-8 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F7F0E4]/75 uppercase">Weekend buffet</p>
              <p className={`${display} mt-2 text-2xl leading-snug md:text-3xl`}>Pizza buffet Friday & Saturday 5–8 PM</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F7F0E4]/75 uppercase">Weeknight pizza</p>
              <p className={`${display} mt-2 text-2xl leading-snug md:text-3xl`}>Half-price pizza nights Monday & Wednesday</p>
            </Reveal>
          </div>
        </section>

        <section id="menu" aria-labelledby="nikib-menu">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E2A22] uppercase">The menu</p>
              <h2 id="nikib-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Pizza, the Friday and Saturday buffet, and the rest of the kitchen.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`nikib-tab-${tab.id}`}
                    aria-controls="nikib-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#1F1C18] text-[#F7F0E4]" : "border border-[#1F1C18]/15 bg-[#FFF9F0]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="nikib-panel" role="tabpanel" aria-labelledby={`nikib-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#1F1C18]/10 bg-[#FFF9F0] p-5 shadow-[0_12px_30px_rgba(31,28,24,0.05)]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#8E2A22]/30 bg-[#F7F0E4] text-[#8E2A22]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4A5340] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </p>
                    <h3 className={`${display} mt-2 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  </div>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#1F1C18]/10 bg-[#F7F0E4] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="nikib-consult" className="bg-[#EFE3D0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E2A22] uppercase">Order</p>
              <h2 id="nikib-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the restaurant, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A433C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the restaurant
                number to speak with Niki B&apos;s Pizzeria directly. Questions can also go to Niki at {lead.email}.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="bg-[#FFF9F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E2A22] uppercase">Whitehouse, OH</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-4 text-base text-[#4A433C]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#1F1C18]/10 bg-[#F7F0E4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8E2A22] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#1F1C18]/10 bg-[#1F1C18] p-6 text-[#F7F0E4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C24A2E] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1F1C18] text-[#F7F0E4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Niki B&apos;s Pizzeria</p>
            <p className="mt-2 text-sm text-[#F7F0E4]/65">Whitehouse, OH · Formerly Jo-Jo&apos;s Pizza</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F0E4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Order note" />
    </div>
  )
}

function OvenMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#8E2A22]/28" fill="none" aria-hidden>
      <path d="M48 168c0-52 32-96 72-96s72 44 72 96" stroke="currentColor" strokeWidth="1.8" />
      <path d="M72 168h96" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="120" cy="128" r="28" stroke="currentColor" strokeWidth="1.4" />
      <path d="M120 100v56M92 128h56" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    pizza: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    buffet: <path d="M5 16h14v3H5zM7 16V9h10v7" />,
    sub: <path d="M5 11h14v4H5zM8 11V9h8v2" />,
    salad: <path d="M6 14c2-6 10-6 12 0M8 14h8v4H8z" />,
    pasta: <path d="M7 8c2 8 8 8 10 0M8 16h8" />,
    app: <path d="M6 15h12l-2-8H8L6 15Z" />,
    service: <path d="M6 8h12l-1 12H7L6 8Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.nikib-page { color-scheme: light; }
.nikib-flour {
  background:
    radial-gradient(circle at 12% 18%, rgba(194,74,46,0.12), transparent 32%),
    repeating-linear-gradient(90deg, rgba(142,42,34,0.05) 0 10px, transparent 10px 20px),
    linear-gradient(180deg, #F7F0E4 0%, #EFE3D0 100%);
}
`
