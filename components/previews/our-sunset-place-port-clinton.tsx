"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "sunset-page"
const TEL = "tel:+14197323875"

const THEME: ConsultTheme = {
  ink: "#1A2740",
  paper: "#F6EFE4",
  accent: "#C45A32",
  muted: "#4A5568",
  surface: "#FFF8F0",
  field: "#F6EFE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the stay" },
  { id: "stay", label: "Lodging" },
  { id: "table", label: "Breakfast & dinner" },
  { id: "gather", label: "Wedding & reunion" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Bed and breakfast lodging": {
    category: "stay",
    icon: "house",
    note: "Bed and breakfast lodging at Our Sunset Place on Catawba Island.",
  },
  "Breakfast served on the deck in season": {
    category: "table",
    icon: "deck",
    note: "Breakfast is served, on the deck in season.",
  },
  "Accommodations for wedding and reunion guests": {
    category: "gather",
    icon: "gather",
    note: "Our Sunset Place hosts wedding and reunion guests.",
  },
  "Complimentary dinner by Chef Bart for winter stays (Jan 1–Apr 15)": {
    category: "table",
    icon: "dinner",
    note: "Complimentary dinner by Chef Bart for winter stays, Jan 1–Apr 15.",
  },
}

type IconName = "house" | "deck" | "gather" | "dinner"

export function OurSunsetPlacePortClintonPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "stay" as const, icon: "house" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6EFE4] text-[#1A2740] selection:bg-[#C45A32]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E8A15A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A2740" foreground="#F6EFE4" accent="#E8A15A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#E8A15A]/25 bg-[#1A2740]/94 shadow-[0_12px_40px_rgba(16,24,40,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#1A2740]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F6EFE4] sm:text-[1.28rem]`}>
              Our Sunset Place
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E8A15A] uppercase">Catawba Island · Lake Erie</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6EFE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#stay" className="transition-colors hover:text-[#E8A15A]">
              The stay
            </a>
            <a href="#winter" className="transition-colors hover:text-[#E8A15A]">
              Winter dinner
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E8A15A]">
              Call to book
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E8A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6EFE4] uppercase transition hover:border-[#E8A15A] hover:bg-[#E8A15A]/10 sm:px-3.5 sm:text-[12px]"
            >
              <span className="sm:hidden">Note</span>
              <span className="hidden sm:inline">Stay note</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C45A32] px-3.5 text-[13px] font-semibold tracking-tight text-[#F6EFE4] transition hover:bg-[#D46A42] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2740] text-[#F6EFE4]">
          <div className="sunset-sky pointer-events-none absolute inset-0" aria-hidden />
          <div className="sunset-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-6 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block"
            aria-hidden
          >
            <LakeHorizonMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.18fr)_minmax(17rem,0.82fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E8A15A] uppercase">
                Lakefront bed & breakfast · Port Clinton, OH
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8.2vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Lake Erie light,
                <span className="mt-2 block italic text-[#F0C48A]">from Catawba Island.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F6EFE4]/80">
                Our Sunset Place is a Lake Erie bed and breakfast hosted by Bart Erwin, known as Chef Bart. It describes
                itself as the only lakefront B&B in Ottawa County and the islands.
              </p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.04em] text-[#F6EFE4]/72">
                  Hosted by {lead.principal}.
                </p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C45A32] px-6 text-base font-semibold tracking-tight text-[#F6EFE4] transition hover:-translate-y-0.5 hover:bg-[#D46A42]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6EFE4]/30 px-6 text-base font-semibold tracking-tight text-[#F6EFE4] transition hover:-translate-y-0.5 hover:border-[#E8A15A] hover:text-[#E8A15A]"
                >
                  Preview demo form
                </button>
              </div>
              <p className="pv-hero-in pv-hero-in-6 mt-4 text-sm text-[#F6EFE4]/68">Booking is by phone.</p>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#E8A15A]/35 bg-[#243552]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#C45A32] via-[#E8A15A] to-[#F0C48A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8A15A] uppercase">East Sand Road</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Catawba Island</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6EFE4]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6EFE4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#E8A15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6EFE4]/55 uppercase">Shores</dt>
                  <dd className="mt-1 leading-relaxed">{lead.serviceArea.join(" · ")}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A2740] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F6EFE4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="stay" aria-labelledby="sunset-stay" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A32] uppercase">The stay</p>
              <h2 id="sunset-stay" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Lodging, deck breakfast, and winter dinner.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5568]">
                Filter the published stay. Room names, amenities, and rates are not listed here.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Stay offerings">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`sunset-tab-${tab.id}`}
                    aria-controls="sunset-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#1A2740] text-[#F6EFE4]"
                        : "border border-[#1A2740]/15 bg-[#FFF8F0] text-[#1A2740] hover:border-[#C45A32] hover:text-[#C45A32]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="sunset-panel" role="tabpanel" aria-labelledby={`sunset-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A2740]/10 bg-[#FFF8F0] p-5 shadow-[0_10px_30px_rgba(26,39,64,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C45A32]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C45A32]/40 bg-[#F6EFE4] text-[#C45A32] transition group-hover:bg-[#1A2740] group-hover:text-[#E8A15A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#243552] text-[#F6EFE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8A15A] uppercase">On the water</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Breakfast is served, on the deck in season.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F6EFE4]/76">
                Our Sunset Place sits on Lake Erie shores and islands, at 2803 East Sand Rd on Catawba Island in Port
                Clinton.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <div className="sunset-deck relative overflow-hidden border border-[#E8A15A]/30 p-8">
                <DeckMark />
                <p className={`${display} relative mt-6 text-2xl tracking-[-0.03em]`}>Deck breakfast in season</p>
                <p className="relative mt-3 text-sm leading-relaxed text-[#F6EFE4]/72">
                  Call {lead.phone} to ask about a stay. Booking is by phone.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="winter" aria-labelledby="sunset-winter" className="scroll-mt-24 bg-[#C45A32] text-[#F6EFE4]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F6EFE4]/75 uppercase">Winter stays · Jan 1–Apr 15</p>
              <h2 id="sunset-winter" className={`${display} mt-3 max-w-3xl text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Complimentary dinner by Chef Bart.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F6EFE4]/86">
                Winter special: complimentary dinner by Chef Bart for stays Jan 1–Apr 15. Call to book a winter stay.
              </p>
              <a
                href={TEL}
                className="mt-7 inline-flex min-h-12 items-center bg-[#1A2740] px-5 text-sm font-semibold tracking-wide text-[#F6EFE4] transition hover:bg-[#243552]"
              >
                Call {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="sunset-consult" className="bg-[#F6EFE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A32] uppercase">Call to book</p>
              <h2 id="sunset-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Our Sunset Place, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5568]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Our Sunset Place.
                Booking is by phone.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#1A2740]/10 bg-[#FFF8F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A32] uppercase">Port Clinton / Catawba Island, OH</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#4A5568]">{lead.serviceArea.join(" · ")}</p>
              {lead.principal ? (
                <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">Hosted by {lead.principal}, known as Chef Bart.</p>
              ) : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2740] text-[#F6EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Our Sunset Place</p>
            <p className="mt-2 text-sm text-[#F6EFE4]/65">Catawba Island · Lake Erie bed and breakfast</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6EFE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Stay note" />
    </div>
  )
}

function LakeHorizonMark() {
  return (
    <svg viewBox="0 0 320 320" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="214" cy="92" r="46" fill="#E8A15A" opacity="0.28" />
      <circle cx="214" cy="92" r="28" fill="#F0C48A" opacity="0.45" />
      <path d="M18 188c42-18 78-8 118 0s86 18 166-8" stroke="#E8A15A" strokeWidth="1.4" opacity="0.45" />
      <path d="M18 214c48-14 86-4 128 6s90 10 156-10" stroke="#F6EFE4" strokeWidth="1.1" opacity="0.22" />
      <path d="M18 240c40-10 82 0 124 8s92 8 160-8" stroke="#C45A32" strokeWidth="1.1" opacity="0.28" />
      <path d="M72 188v-46h38v46" stroke="#F6EFE4" strokeWidth="1.4" opacity="0.35" />
      <path d="M64 142h54l-8-18H72l-8 18Z" stroke="#E8A15A" strokeWidth="1.4" opacity="0.4" />
    </svg>
  )
}

function DeckMark() {
  return (
    <svg viewBox="0 0 240 88" className="relative h-16 w-full text-[#E8A15A]" fill="none" aria-hidden>
      <path d="M8 62h224" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
      <path d="M20 62V38h48v24M172 62V34h48v28" stroke="#F6EFE4" strokeWidth="1.3" opacity="0.4" />
      <path d="M8 74c36-10 70-4 108 2s78 8 116-6" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
      <circle cx="196" cy="22" r="10" fill="currentColor" opacity="0.35" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    house: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    deck: (
      <>
        <path d="M4 16h16" />
        <path d="M6 16V9h5v7M13 16V8h5v8" />
        <path d="M4 19h16" />
      </>
    ),
    gather: (
      <>
        <circle cx="8" cy="9" r="2.2" />
        <circle cx="16" cy="9" r="2.2" />
        <path d="M4.5 18c.6-3 2.2-4.5 3.5-4.5S11 15 11.5 18M12.5 18c.6-3 2.2-4.5 3.5-4.5S19.4 15 20 18" />
      </>
    ),
    dinner: (
      <>
        <path d="M7 4v8a3 3 0 0 0 6 0V4" />
        <path d="M10 12v8" />
        <path d="M16 4v16" />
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
.sunset-page { color-scheme: light; }
.sunset-sky {
  background:
    radial-gradient(circle at 78% 18%, rgba(232,161,90,0.38), transparent 28%),
    radial-gradient(circle at 18% 82%, rgba(196,90,50,0.18), transparent 32%),
    linear-gradient(180deg, #1A2740 0%, #243552 58%, #1A2740 100%);
}
.sunset-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
.sunset-deck {
  background:
    linear-gradient(180deg, rgba(232,161,90,0.12), transparent 42%),
    repeating-linear-gradient(90deg, rgba(246,239,228,0.05) 0 1px, transparent 1px 28px),
    #1A2740;
}
`
