"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "chapala-page"

const THEME: ConsultTheme = {
  ink: "#2C1A12",
  paper: "#F3E6D0",
  accent: "#C45C32",
  muted: "#5A3A2A",
  surface: "#FBF3E6",
  field: "#F3E6D0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "The whole case" },
  { id: "bread", label: "Pan dulce & bread" },
  { id: "sweets", label: "Sweets" },
  { id: "cafe", label: "Cafe & orders" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Pan dulce": { category: "bread", icon: "pan" },
  Bolillo: { category: "bread", icon: "bolillo" },
  "Custom bread": { category: "bread", icon: "custom" },
  Pastries: { category: "bread", icon: "pastry" },
  Tamales: { category: "sweets", icon: "tamale" },
  Gelatina: { category: "sweets", icon: "gelatina" },
  Flan: { category: "sweets", icon: "flan" },
  "Fresh coffee": { category: "cafe", icon: "coffee" },
  Beverages: { category: "cafe", icon: "drink" },
  "Phone orders Monday-Friday 9:30am-3pm": { category: "cafe", icon: "phone" },
}

type IconName = "pan" | "bolillo" | "custom" | "pastry" | "tamale" | "gelatina" | "flan" | "coffee" | "drink" | "phone"

export function ChapalaBakeryPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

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
        ...(SERVICE_META[name] ?? { category: "bread" as const, icon: "pan" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3E6D0] text-[#2C1A12] selection:bg-[#C45C32]/24 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C45C32]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2C1A12" foreground="#F3E6D0" accent="#E0A03A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#2C1A12]/10 bg-[#F3E6D0]/94 backdrop-blur-md" : "border-[#2C1A12]/10 bg-[#C45C32] text-[#F3E6D0]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em]`}>Chapala Bakery</p>
            <p className={`mt-1 text-[10px] font-semibold tracking-[0.2em] uppercase ${scrolled ? "text-[#C45C32]" : "text-[#F3E6D0]/80"}`}>
              Montebello · Panadería
            </p>
          </a>
          <nav className={`hidden items-center gap-6 text-[13px] lg:flex ${scrolled ? "text-[#2C1A12]/75" : "text-[#F3E6D0]/85"}`} aria-label="Preview sections">
            <a href="#case" className="hover:text-[#E0A03A]">
              The case
            </a>
            <a href="#contact" className="hover:text-[#E0A03A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className={`inline-flex min-h-11 items-center border px-3 text-[11px] font-semibold tracking-[0.12em] uppercase ${
                scrolled ? "border-[#2C1A12]/20" : "border-[#F3E6D0]/40"
              }`}
            >
              Order note
            </button>
            <a
              href={tel}
              className={`hidden min-h-11 items-center px-3.5 text-[13px] font-semibold sm:inline-flex ${
                scrolled ? "bg-[#2C1A12] text-[#F3E6D0]" : "bg-[#F3E6D0] text-[#2C1A12]"
              }`}
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2C1A12] text-[#F3E6D0]">
          <div className="chapala-masa pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <PanMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#E0A03A] uppercase">
              Montebello, California · Established {lead.foundedYear}
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.9rem,9vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
              Chapala Bakery
              <span className="mt-2 block italic text-[#E8B56A]">Welcome / Bienvenidos.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F3E6D0]/78">{lead.tagline}</p>
            <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#F3E6D0]/70">
              Phone orders Monday–Friday 9:30am–3pm. Call the bakery to confirm current hours.
            </p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C45C32] px-6 text-base font-semibold text-[#F3E6D0]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#F3E6D0]/30 px-6 text-base font-semibold"
              >
                Prepare an order note
              </button>
            </div>
          </div>
        </section>

        <section className="bg-[#C45C32] text-[#F3E6D0]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E6D0]/80 uppercase">Whittier Blvd</p>
              <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug md:text-3xl`}>
                Mexican bakery at 2472 W Whittier Blvd, established in 1996.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="case" aria-labelledby="chapala-case" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C32] uppercase">From the case</p>
              <h2 id="chapala-case" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Pan dulce, bolillo, sweets, and custom bread.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Bakery categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`chapala-tab-${tab.id}`}
                    aria-controls="chapala-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#2C1A12] text-[#F3E6D0]" : "border border-[#2C1A12]/15 bg-[#FBF3E6]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="chapala-panel" role="tabpanel" aria-labelledby={`chapala-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 55}
                  as="article"
                  className="h-full border border-[#2C1A12]/10 bg-[#FBF3E6] p-5"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C45C32]/35 bg-[#F3E6D0] text-[#C45C32]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.25rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#2C1A12]/10 bg-[#F3E6D0] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="chapala-consult" className="bg-[#E8D3B4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C32] uppercase">Order</p>
              <h2 id="chapala-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the bakery, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A3A2A]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the bakery
                number to speak with Chapala Bakery directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 bg-[#FBF3E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C32] uppercase">Montebello, CA</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-4 text-base text-[#5A3A2A]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm text-[#5A3A2A]">Call to confirm hours.</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#2C1A12]/10 bg-[#F3E6D0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C45C32] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#2C1A12]/10 bg-[#2C1A12] p-6 text-[#F3E6D0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0A03A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2C1A12] text-[#F3E6D0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Chapala Bakery</p>
            <p className="mt-2 text-sm text-[#F3E6D0]/65">Montebello, CA · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3E6D0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Order note" />
    </div>
  )
}

function PanMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#E0A03A]/35" fill="none" aria-hidden>
      <ellipse cx="120" cy="128" rx="70" ry="42" stroke="currentColor" strokeWidth="1.6" />
      <path d="M70 118c16-22 84-22 100 0" stroke="currentColor" strokeWidth="1.3" />
      <path d="M92 128c8 10 48 10 56 0" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    pan: <path d="M6 14c2-6 10-6 12 0v3H6v-3Z" />,
    bolillo: <path d="M5 12c0-3 14-3 14 0v3c0 3-14 3-14 0v-3Z" />,
    custom: <path d="M7 8h10v10H7zM9 8V6h6v2" />,
    pastry: <path d="M6 15c2-7 10-7 12 0H6Zm3-2h6" />,
    tamale: <path d="M8 6h8v12H8zM8 10h8" />,
    gelatina: <path d="M7 10h10v8H7zM9 10V8h6v2" />,
    flan: <path d="M6 16h12l-2-8H8l-2 8Z" />,
    coffee: <path d="M7 8h8v10H7zM15 10h3v5h-3" />,
    drink: <path d="M8 6h8l-1 12H9L8 6Z" />,
    phone: <path d="M8 5h8v14H8zM10 16h4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.chapala-page { color-scheme: light; }
.chapala-masa {
  background:
    radial-gradient(circle at 18% 20%, rgba(196,92,50,0.28), transparent 34%),
    radial-gradient(circle at 86% 10%, rgba(224,160,58,0.18), transparent 28%),
    linear-gradient(180deg, #2C1A12 0%, #3A2418 100%);
}
`
