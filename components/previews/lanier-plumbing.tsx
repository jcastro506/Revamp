"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "lanier-page"

const THEME: ConsultTheme = {
  ink: "#1C2A32",
  paper: "#EFEBE3",
  accent: "#2F6F7E",
  muted: "#3E4E56",
  surface: "#FFFcf7",
  field: "#EFEBE3",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "water", label: "Water heaters" },
  { id: "leaks", label: "Leaks & drains" },
  { id: "fixtures", label: "Fixtures" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Conventional and tankless water heater service and installation": { category: "water", icon: "heater" },
  "Leak detection and water supply line repair": { category: "leaks", icon: "leak" },
  "Shower, bathtub, toilet, and sink repair and installation": { category: "fixtures", icon: "fixture" },
  "Garbage disposal and dishwasher installation": { category: "fixtures", icon: "disposal" },
  "Clogged drain clearing and full water system inspections": { category: "leaks", icon: "drain" },
}

type IconName = "heater" | "leak" | "fixture" | "disposal" | "drain"

export function LanierPlumbingPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 20)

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
        ...(SERVICE_META[name] ?? { category: "leaks" as const, icon: "leak" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EFEBE3] text-[#1C2A32] selection:bg-[#D5E0E4] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4784A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2A32" foreground="#EFEBE3" accent="#2F6F7E" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#2F6F7E]/25 bg-[#1C2A32]/94 shadow-[0_12px_40px_rgba(16,28,36,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1C2A32]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#EFEBE3] sm:text-[1.4rem]`}>Lanier Plumbing</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4784A] uppercase">Austin · Since {lead.foundedYear}</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EFEBE3]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C4784A]">
              Services
            </a>
            <a href="#shop" className="hover:text-[#C4784A]">
              The shop
            </a>
            <a href="#contact" className="hover:text-[#C4784A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4784A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EFEBE3] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#2F6F7E] px-3.5 text-[13px] font-semibold text-[#EFEBE3] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2A32] text-[#EFEBE3]">
          <div className="lanier-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div className="lanier-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-12 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <PipeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:items-end md:pt-16">
            <p className={`${display} pv-hero-in text-[clamp(5.2rem,18vw,9rem)] leading-[0.8] tracking-[-0.06em] text-[#C4784A] tabular-nums`}>
              {lead.foundedYear}
            </p>
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4784A] uppercase">Plumbing · Austin, TX</p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.94] tracking-[-0.04em]`}>
                {lead.businessName}
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-5 max-w-lg text-lg leading-relaxed text-[#EFEBE3]/78">{lead.tagline}</p>
              {lead.established ? <p className="pv-hero-in pv-hero-in-3 mt-3 max-w-lg text-sm leading-relaxed text-[#EFEBE3]/65">{lead.established}</p> : null}
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#2F6F7E] px-6 text-base font-semibold text-[#EFEBE3]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EFEBE3]/30 px-6 text-base font-semibold"
                >
                  Prepare a service note
                </button>
              </div>
            </div>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.serviceArea.map((place) => (
              <li key={place} className="bg-[#1C2A32] px-5 py-4 text-[12px] font-semibold tracking-[0.12em] text-[#EFEBE3]/88 uppercase">
                {place}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="lanier-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6F7E] uppercase">The work</p>
              <h2 id="lanier-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Five published plumbing services.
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
                    id={`lanier-tab-${tab.id}`}
                    aria-controls="lanier-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1C2A32] text-[#EFEBE3]" : "border border-[#1C2A32]/15 bg-white text-[#1C2A32] hover:border-[#2F6F7E]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="lanier-panel" role="tabpanel" aria-labelledby={`lanier-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="group h-full border border-[#1C2A32]/10 bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#2F6F7E]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#2F6F7E]/40 bg-[#EFEBE3] text-[#2F6F7E] transition group-hover:bg-[#1C2A32] group-hover:text-[#C4784A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#2F6F7E] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="lanier-shop" className="bg-[#1C2A32] text-[#EFEBE3]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4784A] uppercase">The shop</p>
              <h2 id="lanier-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Family owned in Austin since 1931.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 50} as="li" className="border border-white/10 px-4 py-4 text-sm leading-relaxed text-[#EFEBE3]/84">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="lanier-consult" className="bg-[#EFEBE3]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6F7E] uppercase">Request</p>
              <h2 id="lanier-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4E56]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with Lanier Plumbing directly.
              </p>
              <a href={tel} className="mt-6 inline-flex min-h-12 items-center bg-[#1C2A32] px-5 text-sm font-semibold text-[#EFEBE3]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="lanier-contact" className="border-t border-[#1C2A32]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6F7E] uppercase">Austin, TX</p>
              <h2 id="lanier-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Shop, phone, and email.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1C2A32]/10 bg-[#EFEBE3] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2F6F7E] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C2A32]/10 bg-[#1C2A32] p-6 text-[#EFEBE3]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4784A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4784A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1C2A32]/10 bg-[#EFEBE3] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2F6F7E] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all text-base underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2A32] text-[#EFEBE3]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Lanier Plumbing</p>
            <p className="mt-2 text-sm text-[#EFEBE3]/65">Austin, TX · Since 1931</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EFEBE3]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Plumbing request" />
    </div>
  )
}

function PipeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4784A]/30" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="168" stroke="currentColor" strokeWidth="1" />
      <path d="M80 210h100v-80h90v160h70" stroke="currentColor" strokeWidth="2.2" />
      <rect x="188" y="188" width="44" height="44" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    heater: (
      <>
        <rect x="7" y="4" width="10" height="16" rx="2" />
        <path d="M10 9h4M10 13h4" />
      </>
    ),
    leak: <path d="M12 4c4 6 6 8 6 11a6 6 0 1 1-12 0c0-3 2-5 6-11Z" />,
    fixture: <path d="M5 10h8a4 4 0 0 1 4 4v1M9 10V6h4" />,
    disposal: <path d="M8 5h8v6H8zM6 11h12v8H6z" />,
    drain: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.lanier-page { color-scheme: light; }
.lanier-grid {
  background-image:
    linear-gradient(rgba(196,120,74,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(47,111,126,0.08) 1px, transparent 1px);
  background-size: 42px 42px;
}
.lanier-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
