"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "davenport-page"
const TEL = "tel:+15179240308"

const THEME: ConsultTheme = {
  ink: "#1E2420",
  paper: "#F3EEE4",
  accent: "#B8432F",
  muted: "#4F564F",
  surface: "#FBF7F0",
  field: "#F3EEE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "paint", label: "Painting" },
  { id: "home", label: "Home & yard" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Interior painting": {
    category: "paint",
    icon: "interior",
    note: "Interior painting from Davenport Family Painting & Handyman Services.",
  },
  "Exterior painting": {
    category: "paint",
    icon: "exterior",
    note: "Exterior painting in Coldwater.",
  },
  "Handyman services": {
    category: "home",
    icon: "handyman",
    note: "Handyman tasks from the family-owned Coldwater business.",
  },
  "Pressure washing": {
    category: "home",
    icon: "wash",
    note: "Pressure washing in Coldwater.",
  },
  Remodeling: {
    category: "home",
    icon: "remodel",
    note: "Remodeling from Davenport Family Painting & Handyman Services.",
  },
  "Deck construction": {
    category: "home",
    icon: "deck",
    note: "Deck construction in Coldwater.",
  },
  "Yard maintenance": {
    category: "home",
    icon: "yard",
    note: "Yard maintenance in Coldwater.",
  },
}

const HOURS_BOARD = [
  { day: "Mon–Fri", hours: "8 a.m.–5 p.m." },
  { day: "Sat–Sun", hours: "Closed" },
] as const

type IconName = "interior" | "exterior" | "handyman" | "wash" | "remodel" | "deck" | "yard"

export function DavenportFamilyPaintingHandymanServicesColdwaterPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "home" as const, icon: "handyman" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EEE4] text-[#1E2420] selection:bg-[#B8432F]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B8432F]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1E2420" foreground="#F3EEE4" accent="#B8432F" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#B8432F]/25 bg-[#1E2420]/94 shadow-[0_12px_40px_rgba(18,22,18,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#1E2420]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F3EEE4] sm:text-[1.28rem]`}>
              Davenport Family
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.16em] text-[#E08A78] uppercase">
              Painting & Handyman · Coldwater
            </p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EEE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#E08A78]">
              Work
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E08A78]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E08A78]">
              Contact
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E08A78]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EEE4] uppercase transition hover:border-[#E08A78] hover:bg-[#B8432F]/15 sm:px-3.5 sm:text-[12px]"
            >
              <span className="sm:hidden">Note</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B8432F] px-3.5 text-[13px] font-semibold whitespace-nowrap text-[#F3EEE4] transition hover:bg-[#C85440] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1E2420] text-[#F3EEE4]">
          <div className="davenport-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="davenport-stripe pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-10 -right-6 hidden h-[26rem] w-[26rem] will-change-transform md:block"
            aria-hidden
          >
            <RollerMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-8 pb-40 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-20 md:pb-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E08A78] uppercase">
                Painting & handyman services · Coldwater, MI
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-3 max-w-xl text-[clamp(2.15rem,7.8vw,5.2rem)] leading-[0.92] tracking-[-0.045em] md:mt-4`}>
                Family painting,
                <span className="mt-2 block italic text-[#E08A78]">and the rest of the house list.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-4 max-w-lg text-base leading-relaxed text-[#F3EEE4]/78 sm:text-lg md:mt-6">
                Davenport Family Painting & Handyman Services is a family-owned Coldwater business owned by Melody and JD
                Davenport. They offer interior and exterior painting, pressure washing, remodeling, deck construction,
                yard maintenance and handyman tasks, with free estimates.
              </p>
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm tracking-[0.04em] text-[#F3EEE4]/70 md:mt-4">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-row sm:gap-3 md:mt-8">
                <a
                  href={TEL}
                  className="inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#B8432F] px-2 text-[13px] font-semibold tracking-tight text-[#F3EEE4] transition hover:-translate-y-0.5 hover:bg-[#C85440] sm:min-h-14 sm:px-6 sm:text-base"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#F3EEE4]/30 px-2 text-[13px] font-semibold tracking-tight text-[#F3EEE4] transition hover:-translate-y-0.5 hover:border-[#E08A78] hover:text-[#E08A78] sm:min-h-14 sm:px-6 sm:text-base"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#B8432F]/40 bg-[#2A312C]/92 p-6 shadow-[0_20px_50px_rgba(8,10,8,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B8432F]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E08A78] uppercase">Free estimates</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Call for a free estimate</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed text-[#F3EEE4]/72">{lead.address}</p> : null}
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#E08A78]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Owners</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((point) => (
              <li key={point} className="bg-[#1E2420] px-5 py-4 text-[12px] font-semibold tracking-[0.1em] text-[#F3EEE4]/88 uppercase sm:px-6">
                {point}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#B8432F] text-[#F3EEE4]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3EEE4]/75 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {HOURS_BOARD.map((row) => (
                  <li key={row.day} className="border border-white/20 bg-[#A53A29] px-4 py-4">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F3EEE4]/75 uppercase">{row.day}</p>
                    <p className={`${display} mt-2 text-xl tracking-[-0.03em]`}>{row.hours}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section id="work" aria-labelledby="davenport-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B8432F] uppercase">The work</p>
              <h2 id="davenport-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Painting, plus handyman and home improvement work.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4F564F]">
                Filter the published services. Free estimates are part of how the family business works.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Work categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`davenport-tab-${tab.id}`}
                    aria-controls="davenport-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1E2420] text-[#F3EEE4]" : "border border-[#1E2420]/15 bg-[#FBF7F0] hover:border-[#B8432F]/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="davenport-panel"
              role="tabpanel"
              aria-labelledby={`davenport-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1E2420]/10 bg-[#FBF7F0] p-6 shadow-[0_12px_30px_rgba(30,36,32,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B8432F]/45"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B8432F]/30 bg-[#F3EEE4] text-[#B8432F] transition group-hover:bg-[#1E2420] group-hover:text-[#E08A78]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4F564F]">{service.note}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-sm leading-relaxed text-[#4F564F]">{lead.serviceArea.join(" · ")}</p>
          </div>
        </section>

        <section aria-labelledby="davenport-family" className="bg-[#1E2420] text-[#F3EEE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E08A78] uppercase">The family business</p>
              <h2 id="davenport-family" className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Melody and JD Davenport, in Coldwater.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3EEE4]/78">
                The family-owned business held a ribbon cutting and joined the Branch County Chamber in 2026.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/12 bg-[#2A312C] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E08A78] uppercase">Owners</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Melody and JD Davenport</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EEE4]/72">Family-owned Coldwater business.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#2A312C] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E08A78] uppercase">2026</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Ribbon cutting and chamber</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EEE4]/72">
                  Held a ribbon cutting and joined the Branch County Chamber in 2026.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="davenport-consult" className="bg-[#E6D9C8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B8432F] uppercase">Call for a free estimate</p>
              <h2 id="davenport-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Davenport Family, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4F564F]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Davenport Family
                Painting & Handyman Services directly.
              </p>
              <a
                href={TEL}
                className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1E2420] px-5 text-sm font-semibold text-[#F3EEE4]"
              >
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="davenport-contact" className="scroll-mt-24 border-t border-[#1E2420]/10 bg-[#FBF7F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B8432F] uppercase">Coldwater, MI</p>
              <h2 id="davenport-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address ?? lead.location}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1E2420]/10 bg-[#F3EEE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B8432F] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4F564F]">{lead.serviceArea.join(" · ")}</p>
                  {lead.hours ? <p className="mt-3 text-sm text-[#4F564F]">{lead.hours}</p> : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1E2420]/10 bg-[#1E2420] p-6 text-[#F3EEE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E08A78] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#E08A78]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F3EEE4]/65">Free estimates · Melody and JD Davenport</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1E2420] text-[#F3EEE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Davenport Family Painting & Handyman Services</p>
            <p className="mt-2 text-sm text-[#F3EEE4]/65">Coldwater, MI · Family-owned</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EEE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Estimate preview note"
      />
    </div>
  )
}

function RollerMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E08A78]/28" fill="none" aria-hidden>
      <rect x="92" y="88" width="180" height="52" rx="8" stroke="currentColor" strokeWidth="1.4" />
      <path d="M272 114h48v86" stroke="currentColor" strokeWidth="1.4" />
      <path d="M300 200h40v92" stroke="currentColor" strokeWidth="1.3" />
      <path d="M118 168h128" stroke="currentColor" strokeWidth="1" />
      <path d="M118 196h96" stroke="currentColor" strokeWidth="1" />
      <path d="M118 224h112" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    interior: (
      <>
        <path d="M5 19V8l7-4 7 4v11" />
        <path d="M10 19v-6h4v6" />
      </>
    ),
    exterior: (
      <>
        <path d="M4 19h16" />
        <path d="M6 19V10l6-5 6 5v9" />
      </>
    ),
    handyman: (
      <>
        <path d="M14 6 18 10 10 18H6v-4L14 6Z" />
        <path d="M13 7l4 4" />
      </>
    ),
    wash: (
      <>
        <path d="M12 4c3 4 6 6.5 6 10a6 6 0 1 1-12 0c0-3.5 3-6 6-10Z" />
      </>
    ),
    remodel: (
      <>
        <path d="M4 18h16" />
        <path d="M7 18V9h10v9" />
        <path d="M10 9V6h4v3" />
      </>
    ),
    deck: (
      <>
        <path d="M4 16h16" />
        <path d="M6 16V10h12v6" />
        <path d="M8 10V7M16 10V7" />
      </>
    ),
    yard: (
      <>
        <path d="M12 20V10" />
        <path d="M12 12c-4-1-6-4-6-7 4 0 6 2 6 7Z" />
        <path d="M12 13c4-1 6-4 6-7-4 0-6 2-6 7Z" />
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
.davenport-page { color-scheme: light; }
.davenport-wash {
  background:
    radial-gradient(circle at 84% 10%, rgba(184,67,47,0.28), transparent 32%),
    radial-gradient(circle at 10% 88%, rgba(243,238,228,0.08), transparent 30%),
    linear-gradient(180deg, #1E2420 0%, #2A312C 100%);
}
.davenport-stripe {
  background-image: repeating-linear-gradient(135deg, rgba(243,238,228,0.035) 0 1px, transparent 1px 16px);
}
`
