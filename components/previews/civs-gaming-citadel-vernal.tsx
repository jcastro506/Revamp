"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "civs-page"
const TEL = "tel:+14357892487"

const THEME: ConsultTheme = {
  ink: "#0B1018",
  paper: "#E8EEF4",
  accent: "#3DDCFF",
  muted: "#3A4654",
  surface: "#F4F7FB",
  field: "#E8EEF4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the citadel" },
  { id: "digital", label: "Digital play" },
  { id: "table", label: "Tabletop" },
  { id: "hobby", label: "Hobby shop" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "PC gaming": {
    category: "digital",
    icon: "pc",
    note: "PC gaming at Civ's Gaming Citadel in downtown Vernal.",
  },
  "Virtual reality gaming": {
    category: "digital",
    icon: "vr",
    note: "Virtual reality gaming in the Vernal lounge.",
  },
  "PlayStation and Xbox gaming": {
    category: "digital",
    icon: "console",
    note: "PlayStation and Xbox gaming at Civ's Gaming Citadel.",
  },
  "Retro gaming": {
    category: "digital",
    icon: "retro",
    note: "Retro gaming alongside the lounge's other digital play.",
  },
  "Board games": {
    category: "table",
    icon: "board",
    note: "Board games at Civ's Gaming Citadel.",
  },
  "Private Dungeons & Dragons space": {
    category: "table",
    icon: "dnd",
    note: "A private Dungeons & Dragons space at the Vernal lounge.",
  },
  "Trading cards and hobby supplies": {
    category: "hobby",
    icon: "cards",
    note: "Trading cards and hobby supplies in the shop.",
  },
}

type IconName = "pc" | "vr" | "console" | "retro" | "board" | "dnd" | "cards"

const HOURS_ROWS = [
  { day: "Monday–Thursday", time: "12 p.m.–12 a.m." },
  { day: "Friday", time: "12 p.m.–2 a.m." },
  { day: "Saturday", time: "10 a.m.–2 a.m." },
  { day: "Sunday", time: "Closed" },
] as const

export function CivsGamingCitadelVernalPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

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
        ...(SERVICE_META[name] ?? { category: "digital" as const, icon: "pc" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8EEF4] text-[#0B1018] selection:bg-[#3DDCFF]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#3DDCFF]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#0B1018" foreground="#E8EEF4" accent="#3DDCFF" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#3DDCFF]/25 bg-[#0B1018]/94 shadow-[0_12px_40px_rgba(6,10,16,0.35)] backdrop-blur-md"
            : "border-white/10 bg-[#0B1018]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E8EEF4] sm:text-[1.35rem]`}>
              Civ&apos;s Gaming Citadel
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#3DDCFF] uppercase">Vernal · Main Street</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8EEF4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#3DDCFF]">
              Play
            </a>
            <a href="#hours" className="transition-colors hover:text-[#3DDCFF]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#3DDCFF]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#3DDCFF]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8EEF4] uppercase transition hover:border-[#3DDCFF] hover:bg-[#3DDCFF]/10 sm:px-3.5 sm:text-[12px]"
            >
              Visit note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#3DDCFF] px-3.5 text-[13px] font-semibold tracking-tight text-[#0B1018] transition hover:bg-[#6AE6FF] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#0B1018] text-[#E8EEF4]">
          <div className="civs-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden />
          <div className="civs-glow pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-6 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <CitadelMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-24 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#3DDCFF] uppercase">
                Gaming lounge & hobby shop · Vernal, UT
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8.6vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Digital play and tabletop,
                <span className="mt-2 block italic text-[#F0C14A]">under one citadel.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#E8EEF4]/78">
                Civ&apos;s Gaming Citadel is a downtown Vernal gaming lounge and hobby shop: PC, virtual reality and
                console gaming, board games, a private Dungeons & Dragons space and trading cards. Owner Joshua Jensen.
              </p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#E8EEF4]/68">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#3DDCFF] px-6 text-base font-semibold tracking-tight text-[#0B1018] transition hover:-translate-y-0.5 hover:bg-[#6AE6FF]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E8EEF4]/30 px-6 text-base font-semibold tracking-tight text-[#E8EEF4] transition hover:-translate-y-0.5 hover:border-[#3DDCFF] hover:text-[#3DDCFF]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#3DDCFF]/35 bg-[#121A26]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#3DDCFF]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#3DDCFF] uppercase">Downtown Vernal</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>145 W Main St</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF4]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#3DDCFF]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF4]/55 uppercase">Owner</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#0B1018] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E8EEF4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#121A26] text-[#E8EEF4]">
            <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#3DDCFF] uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {HOURS_ROWS.map((row, index) => (
                  <Reveal key={row.day} delay={reduced ? 0 : index * 60} as="li" className="border border-white/10 bg-[#0B1018] px-5 py-4">
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-[#3DDCFF] uppercase">{row.day}</p>
                    <p className={`${display} mt-2 text-2xl leading-snug`}>{row.time}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="bg-[#F0C14A] text-[#0B1018]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#0B1018]/70 uppercase">Private table</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>
                A private Dungeons & Dragons space inside the citadel.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#0B1018]/70 uppercase">Lounge and shop</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>
                A gaming lounge combined with a hobby shop on Main Street.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="civs-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1A6A80] uppercase">The citadel</p>
              <h2 id="civs-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                PC, virtual reality, consoles, boards, and hobby supplies.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3A4654]">
                Filter the published offerings from Civ&apos;s Gaming Citadel in Vernal.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Citadel offerings">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`civs-tab-${tab.id}`}
                    aria-controls="civs-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#0B1018] text-[#E8EEF4]"
                        : "border border-[#0B1018]/15 bg-[#F4F7FB] text-[#0B1018] hover:border-[#3DDCFF] hover:text-[#1A6A80]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="civs-panel" role="tabpanel" aria-labelledby={`civs-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#0B1018]/10 bg-[#F4F7FB] p-5 shadow-[0_10px_30px_rgba(11,16,24,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#3DDCFF]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#3DDCFF]/40 bg-[#E8EEF4] text-[#1A6A80] transition group-hover:bg-[#0B1018] group-hover:text-[#3DDCFF]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3A4654]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="civs-consult" className="bg-[#E8EEF4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1A6A80] uppercase">Call the citadel</p>
              <h2 id="civs-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Civ&apos;s Gaming Citadel, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3A4654]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Civ&apos;s Gaming Citadel
                in Vernal.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#0B1018]/10 bg-[#F4F7FB]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1A6A80] uppercase">Vernal, UT</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#3A4654]">{lead.serviceArea.join(" · ")}</p>
              {lead.hours ? <p className="mt-3 text-sm leading-relaxed text-[#3A4654]">{lead.hours}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#0B1018] text-[#E8EEF4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Civ&apos;s Gaming Citadel</p>
            <p className="mt-2 text-sm text-[#E8EEF4]/65">Vernal, UT · Downtown Main Street</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8EEF4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Visit note" />
    </div>
  )
}

function CitadelMark() {
  return (
    <svg viewBox="0 0 280 280" className="h-full w-full" fill="none" aria-hidden>
      <path d="M70 210V96l28-28 28 28v114" stroke="#3DDCFF" strokeWidth="1.4" opacity="0.45" />
      <path d="M154 210V78l28-28 28 28v132" stroke="#F0C14A" strokeWidth="1.4" opacity="0.4" />
      <path d="M58 210h164" stroke="#3DDCFF" strokeWidth="1.3" opacity="0.35" />
      <path d="M86 128h24M170 118h24" stroke="#3DDCFF" strokeWidth="1.2" opacity="0.4" />
      <rect x="92" y="150" width="16" height="22" stroke="#F0C14A" strokeWidth="1.2" opacity="0.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    pc: <path d="M5 6h14v9H5zM9 18h6M12 15v3" />,
    vr: <path d="M4 10h16v6H4zM8 13h2M14 13h2" />,
    console: <path d="M6 10h12v6H6zM9 13h.01M15 12v2M14 13h2" />,
    retro: <path d="M7 7h10v10H7zM10 11h4M10 14h2" />,
    board: <path d="M5 5h14v14H5zM5 12h14M12 5v14" />,
    dnd: <path d="M12 4 19 9v6l-7 5-7-5V9l7-5Z" />,
    cards: <path d="M8 6h9v13H8zM6 8h2v13H6z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.civs-page { color-scheme: light; }
.civs-grid {
  background-image:
    linear-gradient(rgba(61,220,255,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(61,220,255,0.08) 1px, transparent 1px);
  background-size: 36px 36px;
}
.civs-glow {
  background:
    radial-gradient(circle at 18% 20%, rgba(61,220,255,0.16), transparent 30%),
    radial-gradient(circle at 86% 12%, rgba(240,193,74,0.12), transparent 26%);
}
`
