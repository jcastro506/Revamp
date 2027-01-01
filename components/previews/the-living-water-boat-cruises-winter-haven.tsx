"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "lwb-page"
const TEL = "tel:+18632680577"
const DEPARTURE = "Harborside restaurant, 2435 7th St SW, Winter Haven, FL"

const THEME: ConsultTheme = {
  ink: "#0E2A32",
  paper: "#F3F0E4",
  accent: "#C47A2A",
  muted: "#3E5558",
  surface: "#FBFAF4",
  field: "#F3F0E4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All tours" },
  { id: "water", label: "On the lakes" },
  { id: "private", label: "Private & groups" },
  { id: "gifts", label: "Gift cards" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "One- and two-hour historical wildlife boat tours": {
    category: "water",
    icon: "tour",
    note: "One- and two-hour historical wildlife boat tours on the Winter Haven Chain of Lakes.",
  },
  "Sunset cruises": {
    category: "water",
    icon: "sunset",
    note: "Sunset cruises. Tours run Monday through Saturday, sunrise to sunset.",
  },
  "Private proposals and celebrations": {
    category: "private",
    icon: "private",
    note: "Private proposals and celebrations on the water.",
  },
  "Group tours": {
    category: "private",
    icon: "group",
    note: "Group tours with The Living Water Boat Cruises.",
  },
  "Gift cards": {
    category: "gifts",
    icon: "gift",
    note: "Gift cards. Call for reservations Monday through Saturday, 8:30 a.m. to 6 p.m.",
  },
}

type IconName = "tour" | "sunset" | "private" | "group" | "gift"

export function TheLivingWaterBoatCruisesWinterHavenPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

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
        ...(SERVICE_META[name] ?? { category: "water" as const, icon: "tour" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3F0E4] text-[#0E2A32] selection:bg-[#2A7A78]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E0A14A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#0E2A32" foreground="#F3F0E4" accent="#E0A14A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#E0A14A]/25 bg-[#0E2A32]/94 shadow-[0_12px_40px_rgba(8,20,24,0.28)] backdrop-blur-md" : "border-white/10 bg-[#0E2A32]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F3F0E4] sm:text-[1.3rem]`}>
              The Living Water Boat Cruises
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E0A14A] uppercase">Winter Haven, FL · Boat tours</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3F0E4]/78 lg:flex" aria-label="Preview sections">
            <a href="#tours" className="transition-colors hover:text-[#E0A14A]">
              Tours
            </a>
            <a href="#depart" className="transition-colors hover:text-[#E0A14A]">
              Departure
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E0A14A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E0A14A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E0A14A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3F0E4] uppercase transition hover:border-[#E0A14A] hover:bg-[#E0A14A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#E0A14A] px-3.5 text-[13px] font-semibold tracking-tight text-[#0E2A32] transition hover:bg-[#EBB56A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#0E2A32] text-[#F3F0E4]">
          <div className="lwb-water pointer-events-none absolute inset-0" aria-hidden />
          <div className="lwb-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -right-6 top-8 hidden h-[30rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <BoatMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E0A14A] uppercase">
                Boat tours · Winter Haven, FL
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Historical wildlife tours
                <span className="mt-2 block italic text-[#F0D7A4]">on the Chain of Lakes.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3F0E4]/78">
                The Living Water Boat Cruises is family owned and operated. Owner and guide Rue Denton grew up in Winter
                Haven. Local guides bring extensive experience on the lakes.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#E0A14A] px-6 text-base font-semibold tracking-tight text-[#0E2A32] transition hover:-translate-y-0.5 hover:bg-[#EBB56A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3F0E4]/30 px-6 text-base font-semibold tracking-tight text-[#F3F0E4] transition hover:-translate-y-0.5 hover:border-[#E0A14A] hover:text-[#E0A14A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#E0A14A]/35 bg-[#143840]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#E0A14A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0A14A] uppercase">Departure point</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Harborside restaurant</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3F0E4]/55 uppercase">Departure point</dt>
                  <dd className="mt-1 leading-relaxed">{DEPARTURE}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3F0E4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#E0A14A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F3F0E4]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#0E2A32] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3F0E4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="tours" aria-labelledby="lwb-tours" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C47A2A] uppercase">On the water</p>
              <h2 id="lwb-tours" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Tours, cruises, private trips, and gift cards.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E5558]">
                Filter the published offerings. This preview does not invent routes, wildlife lists, or prices.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Tour categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`lwb-tab-${tab.id}`}
                    aria-controls="lwb-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#0E2A32] text-[#F3F0E4]" : "border border-[#0E2A32]/15 bg-[#FBFAF4] hover:border-[#C47A2A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="lwb-panel" role="tabpanel" aria-labelledby={`lwb-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#0E2A32]/10 bg-[#FBFAF4] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#2A7A78]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#2A7A78]/35 bg-[#F3F0E4] text-[#2A7A78] transition group-hover:bg-[#0E2A32] group-hover:text-[#E0A14A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E5558]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="depart" aria-labelledby="lwb-depart" className="scroll-mt-24 bg-[#143840] text-[#F3F0E4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E0A14A] uppercase">Departure point</p>
              <h2 id="lwb-depart" className={`${display} mt-3 max-w-xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Tours depart from Harborside restaurant.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F3F0E4]/78">
                The address is a departure point only. Tours leave from Harborside restaurant at 2435 7th St SW, Winter
                Haven, FL.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <article className="border border-[#E0A14A]/30 bg-[#0E2A32] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0A14A] uppercase">Departure point</p>
                <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{DEPARTURE}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#F3F0E4]/70">{lead.serviceArea.join(" · ")}</p>
              </article>
            </Reveal>
          </div>
        </section>

        <section id="hours" aria-labelledby="lwb-hours" className="scroll-mt-24 bg-[#E7E2D0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C47A2A] uppercase">Hours</p>
              <h2 id="lwb-hours" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Tours, reservations, and Sunday closed.
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <Reveal as="article" className="h-full border border-[#0E2A32]/10 bg-[#F3F0E4] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C47A2A] uppercase">Tours</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Mon–Sat</p>
                <p className="mt-2 text-sm leading-relaxed text-[#3E5558]">Sunrise to sunset</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70} as="article" className="h-full border border-[#0E2A32]/10 bg-[#F3F0E4] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C47A2A] uppercase">Reservations</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Mon–Sat</p>
                <p className="mt-2 text-sm leading-relaxed text-[#3E5558]">8:30 a.m.–6 p.m.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140} as="article" className="h-full border border-[#0E2A32]/10 bg-[#0E2A32] p-6 text-[#F3F0E4]">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0A14A] uppercase">Sunday</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Closed</p>
                <p className="mt-2 text-sm leading-relaxed text-[#F3F0E4]/70">Sunday closed</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="lwb-consult" className="bg-[#F3F0E4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C47A2A] uppercase">Reservations</p>
              <h2 id="lwb-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call for a tour, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E5558]">
                This preview form does not send a request to a server. Call {lead.phone} to reach The Living Water Boat
                Cruises directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#0E2A32] px-5 text-sm font-semibold text-[#F3F0E4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="lwb-contact" className="scroll-mt-24 border-t border-[#0E2A32]/10 bg-[#FBFAF4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C47A2A] uppercase">Winter Haven, FL</p>
              <h2 id="lwb-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Departure point, then the lakes.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#0E2A32]/10 bg-[#F3F0E4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C47A2A] uppercase">Departure point</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{DEPARTURE}</p>
                  <p className="mt-4 text-sm text-[#3E5558]">Tours depart from Harborside restaurant.</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#0E2A32]/10 bg-[#0E2A32] p-6 text-[#F3F0E4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0A14A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#E0A14A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#F3F0E4]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0E2A32] text-[#F3F0E4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>The Living Water Boat Cruises</p>
            <p className="mt-2 text-sm text-[#F3F0E4]/65">Winter Haven, FL · Family owned and operated</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3F0E4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-40 md:h-28" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Tour preview note" />
    </div>
  )
}

function BoatMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E0A14A]/30" fill="none" aria-hidden>
      <circle cx="300" cy="92" r="36" stroke="currentColor" strokeWidth="1.3" />
      <path d="M40 250c40-18 80-18 120 0s80 18 120 0 80-18 100 0" stroke="currentColor" strokeWidth="1.4" />
      <path d="M50 278c40-16 80-16 120 0s80 16 120 0 70-16 90 0" stroke="currentColor" strokeWidth="1.2" />
      <path d="M118 236h150l-22 42H140l-22-42Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M168 236V188h52l18 48" stroke="currentColor" strokeWidth="1.4" />
      <path d="M186 188v-28" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    tour: (
      <>
        <path d="M4 16c3-2 5-2 8 0s5 2 8 0" />
        <path d="M7 15 9 9h6l2 6" />
      </>
    ),
    sunset: (
      <>
        <path d="M4 16h16" />
        <path d="M7 16a5 5 0 0 1 10 0" />
        <path d="M12 6v3M5.5 9.5l2 2M18.5 9.5l-2 2" />
      </>
    ),
    private: (
      <>
        <path d="M12 19s-6-3.6-6-8a3.5 3.5 0 0 1 6-2.4A3.5 3.5 0 0 1 18 11c0 4.4-6 8-6 8Z" />
      </>
    ),
    group: (
      <>
        <circle cx="9" cy="9" r="2.4" />
        <circle cx="15.5" cy="9.5" r="2" />
        <path d="M4.5 18c.8-2.6 2.4-4 4.5-4s3.7 1.4 4.5 4" />
        <path d="M13 18c.5-1.8 1.6-2.8 3.2-2.8 1.5 0 2.6.9 3.3 2.8" />
      </>
    ),
    gift: (
      <>
        <rect x="4" y="10" width="16" height="10" />
        <path d="M12 10v10M4 14h16" />
        <path d="M12 10c-2-4-6-3-6 0 3 0 6 0 6 0Zm0 0c2-4 6-3 6 0-3 0-6 0-6 0Z" />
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
.lwb-page { color-scheme: light; }
.lwb-water {
  background:
    radial-gradient(circle at 78% 14%, rgba(224,161,74,0.22), transparent 28%),
    radial-gradient(circle at 12% 80%, rgba(42,122,120,0.28), transparent 34%),
    linear-gradient(180deg, #0E2A32 0%, #0A2228 100%);
}
.lwb-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
