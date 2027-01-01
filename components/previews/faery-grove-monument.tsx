"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "faery-page"
const TEL = "tel:+17194678629"

const THEME: ConsultTheme = {
  ink: "#1C2822",
  paper: "#EFE6D4",
  accent: "#C4A15A",
  muted: "#4A564C",
  surface: "#F7F0E2",
  field: "#EFE6D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "goods", label: "Gifts & goods" },
  { id: "craft", label: "Local craft" },
  { id: "events", label: "Community" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  Gifts: {
    category: "goods",
    icon: "gift",
    note: "Gifts at Faery Grove in downtown Monument.",
  },
  "Crystals and metaphysical goods": {
    category: "goods",
    icon: "crystal",
    note: "Crystals and metaphysical goods in the Monument shop.",
  },
  "Candles and wax melts": {
    category: "goods",
    icon: "candle",
    note: "Candles and wax melts at Faery Grove.",
  },
  "Locally handcrafted goods": {
    category: "craft",
    icon: "craft",
    note: "Locally handcrafted goods carried in the shop.",
  },
  "Community events": {
    category: "events",
    icon: "event",
    note: "Community events hosted by Faery Grove, including an annual Sunday with Santa tradition.",
  },
}

type IconName = "gift" | "crystal" | "candle" | "craft" | "event"

export function FaeryGroveMonumentPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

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
        ...(SERVICE_META[name] ?? { category: "goods" as const, icon: "gift" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)
  const hoursLine = lead.hours ?? "Call for current hours"

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EFE6D4] text-[#1C2822] selection:bg-[#C4A15A]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A15A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2822" foreground="#EFE6D4" accent="#C4A15A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4A15A]/25 bg-[#1C2822]/94 shadow-[0_12px_40px_rgba(16,24,20,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#1C2822]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#EFE6D4] sm:text-[1.4rem]`}>
              Faery Grove
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Monument · Front Street</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EFE6D4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4A15A]">
              The shop
            </a>
            <a href="#tradition" className="transition-colors hover:text-[#C4A15A]">
              Tradition
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EFE6D4] uppercase transition hover:border-[#C4A15A] hover:bg-[#C4A15A]/10 sm:px-3.5 sm:text-[12px]"
            >
              Shop note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A15A] px-3.5 text-[13px] font-semibold tracking-tight text-[#1C2822] transition hover:bg-[#D4B36E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2822] text-[#EFE6D4]">
          <div className="faery-night pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-6 -right-4 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <GroveMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-24 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#C4A15A] uppercase">
                Gift shop · Monument, CO
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,9vw,6rem)] leading-[0.9] tracking-[-0.045em]`}>
                A whimsical grove
                <span className="mt-2 block italic text-[#E4C98A]">on Front Street.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EFE6D4]/78">
                Faery Grove is a whimsical gift shop in downtown Monument since 2021, selling crystals, candles,
                metaphysical items and locally handcrafted goods. The owner is Brittany Thornton.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-lg text-sm leading-relaxed text-[#C4A15A]/90">{hoursLine}</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A15A] px-6 text-base font-semibold tracking-tight text-[#1C2822] transition hover:-translate-y-0.5 hover:bg-[#D4B36E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EFE6D4]/30 px-6 text-base font-semibold tracking-tight text-[#EFE6D4] transition hover:-translate-y-0.5 hover:border-[#C4A15A] hover:text-[#C4A15A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A15A]/35 bg-[#24332C]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A15A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Since 2021</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Downtown Monument</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE6D4]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE6D4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C4A15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE6D4]/55 uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">{hoursLine}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C2822] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EFE6D4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="tradition" aria-labelledby="faery-tradition" className="scroll-mt-24 bg-[#C4A15A] text-[#1C2822]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1C2822]/70 uppercase">Annual tradition</p>
              <h2 id="faery-tradition" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Sunday with Santa, held each year.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#1C2822]/80">
                Faery Grove hosts an annual Sunday with Santa event as a community tradition. Call the shop for current
                hours and event details.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <div className="border border-[#1C2822]/20 bg-[#EFE6D4] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">Community events</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Annual Sunday with Santa</p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A564C]">
                  Referenced here as a yearly tradition of the Monument shop.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="faery-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6A5430] uppercase">The shop</p>
              <h2 id="faery-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Crystals, candles, gifts, and locally handcrafted goods.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A564C]">
                Filter the published offerings from Faery Grove in Monument.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop offerings">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`faery-tab-${tab.id}`}
                    aria-controls="faery-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#1C2822] text-[#EFE6D4]"
                        : "border border-[#1C2822]/15 bg-[#F7F0E2] text-[#1C2822] hover:border-[#C4A15A] hover:text-[#6A5430]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="faery-panel" role="tabpanel" aria-labelledby={`faery-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C2822]/10 bg-[#F7F0E2] p-5 shadow-[0_10px_30px_rgba(28,40,34,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A15A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A15A]/40 bg-[#EFE6D4] text-[#6A5430] transition group-hover:bg-[#1C2822] group-hover:text-[#C4A15A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A564C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="faery-consult" className="bg-[#EFE6D4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6A5430] uppercase">Call the shop</p>
              <h2 id="faery-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Faery Grove, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A564C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Faery Grove in Monument.
                {` ${hoursLine}.`}
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#1C2822]/10 bg-[#F7F0E2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6A5430] uppercase">Monument, CO</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#4A564C]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#4A564C]">{hoursLine}</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2822] text-[#EFE6D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Faery Grove</p>
            <p className="mt-2 text-sm text-[#EFE6D4]/65">Monument, CO · {hoursLine}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EFE6D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop note" />
    </div>
  )
}

function GroveMark() {
  return (
    <svg viewBox="0 0 280 280" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="196" cy="62" r="22" stroke="#E4C98A" strokeWidth="1.3" opacity="0.55" />
      <path d="M40 230c28-70 52-96 78-96s40 28 62 28 46-40 70-18" stroke="#C4A15A" strokeWidth="1.3" opacity="0.4" />
      <path d="M78 230c10-48 22-78 40-78s28 30 40 78" stroke="#E4C98A" strokeWidth="1.2" opacity="0.35" />
      <path d="M148 92 160 118h-24L148 92Z" stroke="#C4A15A" strokeWidth="1.2" opacity="0.5" />
      <path d="M148 118v28" stroke="#C4A15A" strokeWidth="1.2" opacity="0.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    gift: <path d="M5 11h14v8H5zM5 11V8h14v3M12 8v11" />,
    crystal: <path d="M12 4 18 10l-6 10-6-10 6-6Z" />,
    candle: <path d="M10 10h4v9h-4zM12 6c0 2 1.4 2 1.4 3.4" />,
    craft: <path d="M6 16 12 6l6 10H6ZM9 16v3h6v-3" />,
    event: <path d="M6 8h12v11H6zM6 11h12M9 6v3M15 6v3" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.faery-page { color-scheme: light; }
.faery-night {
  background:
    radial-gradient(circle at 82% 12%, rgba(228,201,138,0.16), transparent 26%),
    radial-gradient(circle at 18% 78%, rgba(196,161,90,0.12), transparent 32%),
    repeating-linear-gradient(180deg, rgba(239,230,212,0.03) 0 1px, transparent 1px 22px),
    linear-gradient(180deg, #1C2822 0%, #24332C 100%);
}
`
