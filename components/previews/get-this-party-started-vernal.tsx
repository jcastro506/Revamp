"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "party-page"
const TEL = "tel:+14357896703"

const THEME: ConsultTheme = {
  ink: "#2A1830",
  paper: "#F8F0E8",
  accent: "#C44A62",
  muted: "#5A4658",
  surface: "#FFF8F2",
  field: "#F8F0E8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "balloons", label: "Balloons" },
  { id: "party", label: "Party shop" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  Balloons: {
    category: "balloons",
    icon: "balloon",
    note: "Balloons at Get This Party Started in Vernal.",
  },
  "Balloon delivery": {
    category: "balloons",
    icon: "delivery",
    note: "Balloon delivery from the Vernal party shop.",
  },
  "Balloon arches and garlands": {
    category: "balloons",
    icon: "arch",
    note: "Balloon arches and garlands from Get This Party Started.",
  },
  "Party supplies": {
    category: "party",
    icon: "supplies",
    note: "Party supplies at the Vernal shop.",
  },
  "Greeting cards": {
    category: "party",
    icon: "card",
    note: "Greeting cards at Get This Party Started.",
  },
  Costumes: {
    category: "party",
    icon: "costume",
    note: "Costumes at the Vernal party shop.",
  },
  Gifts: {
    category: "party",
    icon: "gift",
    note: "Gifts at Get This Party Started in Vernal.",
  },
}

type IconName = "balloon" | "delivery" | "arch" | "supplies" | "card" | "costume" | "gift"

export function GetThisPartyStartedVernalPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "party" as const, icon: "supplies" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F8F0E8] text-[#2A1830] selection:bg-[#C44A62]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C44A62]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A1830" foreground="#F8F0E8" accent="#C44A62" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C44A62]/25 bg-[#2A1830]/94 shadow-[0_12px_40px_rgba(28,12,32,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#2A1830]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F8F0E8] sm:text-[1.25rem]`}>
              Get This Party Started
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E8B45A] uppercase">Party shop · Vernal</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F8F0E8]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#E8B45A]">
              The shop
            </a>
            <a href="#fest" className="transition-colors hover:text-[#E8B45A]">
              Fall Fest
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E8B45A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C44A62]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F8F0E8] uppercase transition hover:border-[#C44A62] hover:bg-[#C44A62]/10 sm:px-3.5 sm:text-[12px]"
            >
              Shop note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C44A62] px-3.5 text-[13px] font-semibold tracking-tight text-[#F8F0E8] transition hover:bg-[#D45A72] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A1830] text-[#F8F0E8]">
          <div className="party-confetti pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-4 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <BalloonMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-28 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#E8B45A] uppercase">
                Party supply store · Vernal, UT
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.6rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Get This Party Started
                <span className="mt-2 block italic text-[#F0C8A8]">Balloons, supplies, and gifts.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F8F0E8]/78">{lead.tagline}</p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.04em] text-[#F8F0E8]/72">
                  Locally owned by {lead.principal}.
                </p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C44A62] px-6 text-base font-semibold tracking-tight text-[#F8F0E8] transition hover:-translate-y-0.5 hover:bg-[#D45A72]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F8F0E8]/30 px-6 text-base font-semibold tracking-tight text-[#F8F0E8] transition hover:-translate-y-0.5 hover:border-[#E8B45A] hover:text-[#E8B45A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C44A62]/35 bg-[#3A2440]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C44A62]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8B45A] uppercase">Vernal shop</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Locally owned</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F8F0E8]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F8F0E8]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#E8B45A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F8F0E8]/55 uppercase">Owner</dt>
                    <dd className="mt-1 leading-relaxed">{lead.principal}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2A1830] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F8F0E8]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="fest" className="scroll-mt-24 bg-[#C44A62] text-[#F8F0E8]">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F8F0E8]/75 uppercase">Annual Fall Fest</p>
              <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-4xl`}>
                Annual Fall Fest, 12th edition in 2026.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F8F0E8]/82">
                Custom balloon arrangements and delivery from the locally owned Vernal shop.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="party-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C44A62] uppercase">The shop</p>
              <h2 id="party-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Balloons, arches, party supplies, cards, costumes, and gifts.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4658]">
                Filter the published offerings from Get This Party Started in Vernal.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Party shop offerings">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`party-tab-${tab.id}`}
                    aria-controls="party-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#2A1830] text-[#F8F0E8]"
                        : "border border-[#2A1830]/15 bg-[#FFF8F2] text-[#2A1830] hover:border-[#C44A62] hover:text-[#C44A62]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="party-panel" role="tabpanel" aria-labelledby={`party-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#2A1830]/10 bg-[#FFF8F2] p-5 shadow-[0_10px_30px_rgba(42,24,48,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C44A62]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C44A62]/40 bg-[#F8F0E8] text-[#C44A62] transition group-hover:bg-[#2A1830] group-hover:text-[#E8B45A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4658]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="party-balloons" className="bg-[#3A2440] text-[#F8F0E8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8B45A] uppercase">Balloon work</p>
              <h2 id="party-balloons" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Custom balloon arrangements and delivery.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {["Balloons", "Balloon delivery", "Balloon arches and garlands"].map((item, index) => (
                <Reveal key={item} delay={reduced ? 0 : index * 70} as="li" className="border border-white/10 bg-[#2A1830] p-6">
                  <p className={`${display} text-2xl tracking-[-0.03em]`}>{item}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="party-consult" className="bg-[#F8F0E8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C44A62] uppercase">Call the shop</p>
              <h2 id="party-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Get This Party Started, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4658]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Get This Party Started in
                Vernal.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#2A1830]/10 bg-[#FFF8F2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C44A62] uppercase">Vernal, UT</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A4658]">{lead.serviceArea.join(" · ")}</p>
              {lead.principal ? <p className="mt-3 text-sm leading-relaxed text-[#5A4658]">Locally owned by {lead.principal}.</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A1830] text-[#F8F0E8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Get This Party Started</p>
            <p className="mt-2 text-sm text-[#F8F0E8]/65">Vernal, UT · Locally owned party shop</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F8F0E8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Party shop note" />
    </div>
  )
}

function BalloonMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <ellipse cx="78" cy="86" rx="28" ry="36" stroke="#C44A62" strokeWidth="1.5" opacity="0.5" />
      <ellipse cx="120" cy="70" rx="30" ry="40" stroke="#E8B45A" strokeWidth="1.5" opacity="0.5" />
      <ellipse cx="164" cy="90" rx="26" ry="34" stroke="#F0C8A8" strokeWidth="1.5" opacity="0.4" />
      <path d="M78 122c0 28 8 40 8 52M120 110c0 32-6 46-6 64M164 124c0 26-10 40-10 50" stroke="#F8F0E8" strokeWidth="1" opacity="0.28" />
      <path d="M48 196c24-18 48-10 72 0s48 18 72 0" stroke="#C44A62" strokeWidth="1.2" opacity="0.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    balloon: (
      <>
        <ellipse cx="12" cy="10" rx="5" ry="6.5" />
        <path d="M12 16.5c0 2 1 3.5 1 5" />
      </>
    ),
    delivery: <path d="M4 15h10V8H4v7ZM14 11h4l2 4h-6v-4ZM7 17.5a1.5 1.5 0 1 0 0 .1M17 17.5a1.5 1.5 0 1 0 0 .1" />,
    arch: <path d="M5 18c0-8 3-12 7-12s7 4 7 12M8 18c0-5 1.5-8 4-8s4 3 4 8" />,
    supplies: <path d="M6 8h12v11H6zM9 8V6h6v2" />,
    card: <path d="M6 6h12v12H6zM9 10h6M9 13h4" />,
    costume: <path d="M8 6h8l2 4-3 1v8H9v-8L6 10l2-4Z" />,
    gift: <path d="M5 11h14v8H5zM12 11v8M5 11c0-2 2-4 4-3 1-2 5-2 6 0 2-1 4 1 4 3" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.party-page { color-scheme: light; }
.party-confetti {
  background:
    radial-gradient(circle at 16% 18%, rgba(196,74,98,0.22), transparent 30%),
    radial-gradient(circle at 84% 12%, rgba(232,180,90,0.16), transparent 26%),
    radial-gradient(circle at 70% 78%, rgba(240,200,168,0.1), transparent 24%),
    repeating-linear-gradient(135deg, rgba(232,180,90,0.05) 0 1px, transparent 1px 26px),
    linear-gradient(180deg, #2A1830 0%, #3A2440 100%);
}
`
