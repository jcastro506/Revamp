"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "shy-page"
const HOURS_NOTE = "Call (208) 253-6233 for current hours and take-out orders."

const THEME: ConsultTheme = {
  ink: "#2A1C16",
  paper: "#F4E8D4",
  accent: "#B8332A",
  muted: "#5A4338",
  surface: "#FBF3E4",
  field: "#F4E8D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "pizza", label: "Pizzas & Gluten-Free" },
  { id: "kitchen", label: "Sandwiches & Italian Dishes" },
  { id: "patio", label: "Patio & Take-Out" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  Pizza: {
    category: "pizza",
    icon: "pizza",
    note: "Pizza with homemade sauces at Shy Simon's Pizza in Council.",
  },
  "Gluten-free pizza": {
    category: "pizza",
    icon: "gf",
    note: "Gluten-free pizza options.",
  },
  "Sandwiches and wraps": {
    category: "kitchen",
    icon: "wrap",
    note: "Sandwiches and wraps from the Council kitchen.",
  },
  "Italian-style dishes": {
    category: "kitchen",
    icon: "dish",
    note: "Italian-style dishes alongside pizza.",
  },
  "Take-out": {
    category: "patio",
    icon: "box",
    note: HOURS_NOTE,
  },
  "Outdoor seating": {
    category: "patio",
    icon: "patio",
    note: "Patio / outdoor dining in Council.",
  },
}

type IconName = "pizza" | "gf" | "wrap" | "dish" | "box" | "patio"

export function ShySimonsPizzaPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

  const [category, setCategory] = useState<CategoryId>("pizza")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const tel = toTelHref(lead.phone)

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
        ...(SERVICE_META[name] ?? { category: "pizza" as const, icon: "pizza" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4E8D4] text-[#2A1C16] selection:bg-[#B8332A]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B8332A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A1C16" foreground="#F4E8D4" accent="#C45A3A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#2A1C16]/10 bg-[#F4E8D4]/94 shadow-[0_12px_40px_rgba(42,28,22,0.1)] backdrop-blur-md" : "border-[#2A1C16]/10 bg-[#F4E8D4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em]`}>Shy Simon&apos;s</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#B8332A] uppercase">Pizza · Council, ID</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A1C16]/75 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="transition-colors hover:text-[#B8332A]">
              Menu
            </a>
            <a href="#hours" className="transition-colors hover:text-[#B8332A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#B8332A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#2A1C16]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#B8332A]"
            >
              Preview form
            </button>
            <a
              href={tel}
              className="hidden min-h-11 items-center bg-[#B8332A] px-3.5 text-[13px] font-semibold text-[#F4E8D4] transition hover:bg-[#C9443A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="shy-flour pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-x-0 top-0 h-2 bg-[#B8332A]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-4 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <OvenMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-14 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#B8332A] uppercase">
              Pizza restaurant · Council, Idaho
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(3rem,9vw,6rem)] leading-[0.88] tracking-[-0.04em]`}>
              Shy Simon&apos;s Pizza
              <span className="mt-2 block italic text-[#B8332A]">homemade sauces in Council.</span>
            </h1>
            <p className={`${display} pv-hero-in pv-hero-in-3 mt-5 max-w-xl text-2xl leading-snug italic`}>{lead.tagline}</p>
            <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#5A4338]">{HOURS_NOTE}</p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={tel}
                className="inline-flex min-h-14 items-center justify-center bg-[#B8332A] px-6 text-base font-semibold text-[#F4E8D4] transition hover:-translate-y-0.5 hover:bg-[#C9443A]"
              >
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#2A1C16]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#4A6B3A] hover:text-[#4A6B3A]"
              >
                Preview demo form
              </button>
            </div>
          </div>
        </section>

        <section id="hours" className="scroll-mt-24 bg-[#2A1C16] text-[#F4E8D4]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C45A3A] uppercase">Hours and take-out</p>
              <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{HOURS_NOTE}</p>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#B8332A] text-[#F4E8D4]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:px-8 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4E8D4]/75 uppercase">Kitchen</p>
              <p className={`${display} mt-2 text-2xl leading-snug md:text-3xl`}>Homemade sauces and gluten-free pizza options.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4E8D4]/75 uppercase">Council</p>
              <p className={`${display} mt-2 text-2xl leading-snug md:text-3xl`}>Patio / outdoor dining. Chamber of Commerce member.</p>
            </Reveal>
          </div>
        </section>

        <section id="menu" aria-labelledby="shy-menu" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B8332A] uppercase">The menu</p>
              <h2 id="shy-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Pizza, sandwiches, and patio dining in Council.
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
                    id={`shy-tab-${tab.id}`}
                    aria-controls="shy-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#2A1C16] text-[#F4E8D4]" : "border border-[#2A1C16]/15 bg-[#FBF3E4] hover:border-[#B8332A]/40"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="shy-panel"
              role="tabpanel"
              aria-labelledby={`shy-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#2A1C16]/10 bg-[#FBF3E4] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#B8332A]/45"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#4A6B3A]/40 text-[#4A6B3A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4338]">{service.note}</p>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal
                  key={point}
                  delay={reduced ? 0 : index * 70}
                  as="li"
                  className="border border-[#2A1C16]/10 bg-[#F4E8D4] p-5 text-sm leading-relaxed"
                >
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="shy-consult" className="bg-[#E4D2B4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B8332A] uppercase">Visit</p>
              <h2 id="shy-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the restaurant, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4338]">
                This preview form does not send a request to a server. {HOURS_NOTE}
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#2A1C16]/10 bg-[#FBF3E4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B8332A] uppercase">Council, ID</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A4338]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm text-[#5A4338]">{HOURS_NOTE}</p>
              <a href={tel} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A1C16] text-[#F4E8D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Shy Simon&apos;s Pizza</p>
            <p className="mt-2 text-sm text-[#F4E8D4]/65">Council, ID · Patio / outdoor dining</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4E8D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Pizza preview note" />
    </div>
  )
}

function OvenMark() {
  return (
    <svg viewBox="0 0 220 220" className="h-full w-full" fill="none" aria-hidden>
      <path d="M40 150c0-50 30-90 70-90s70 40 70 90" stroke="#B8332A" strokeWidth="1.4" opacity="0.45" />
      <ellipse cx="110" cy="150" rx="70" ry="18" stroke="#C45A3A" strokeWidth="1.3" opacity="0.4" />
      <circle cx="110" cy="118" r="28" stroke="#4A6B3A" strokeWidth="1.2" opacity="0.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    pizza: <path d="M12 4 20 18H4L12 4Zm0 6v4" />,
    gf: <path d="M6 12a6 6 0 1 0 12 0 6 6 0 0 0-12 0Zm3 0h6" />,
    wrap: <path d="M6 8h12v8H6zM8 8c0-2 2-3 4-3s4 1 4 3" />,
    dish: <path d="M5 12a7 7 0 1 0 14 0 7 7 0 0 0-14 0Zm3 0h8" />,
    box: <path d="M5 9h14v10H5zM5 9l7-4 7 4" />,
    patio: <path d="M5 17h14M8 17V10h8v7M12 10V7" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.shy-page { color-scheme: light; }
.shy-flour {
  background:
    radial-gradient(circle at 82% 14%, rgba(184,51,42,0.14), transparent 30%),
    radial-gradient(circle at 12% 80%, rgba(74,107,58,0.12), transparent 32%),
    linear-gradient(180deg, #F4E8D4 0%, #EBDCC4 100%);
}
`
