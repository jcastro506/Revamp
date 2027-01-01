"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "rusty-page"
const TEL = "tel:+18063462064"
const MENU_LINE = "Call for today's menu"

const THEME: ConsultTheme = {
  ink: "#1C120E",
  paper: "#F3E4D0",
  accent: "#C4532A",
  muted: "#5A4034",
  surface: "#FBF1E4",
  field: "#F3E4D0",
  displayClass: display,
}

const PANELS = [
  { id: "lunch", label: "Lunch window" },
  { id: "story", label: "The pit" },
  { id: "menu", label: "Today's menu" },
] as const

type PanelId = (typeof PANELS)[number]["id"]

const DAYS = [
  { day: "Wed", open: true },
  { day: "Thu", open: true },
  { day: "Fri", open: true },
  { day: "Sat", open: false },
  { day: "Sun", open: false },
  { day: "Mon", open: false },
  { day: "Tue", open: false },
] as const

export function RustyPitBbqHerefordPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [panel, setPanel] = useState<PanelId>("lunch")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const serviceName = useMemo(() => lead.services[0] ?? "Barbecue lunch service", [lead.services])

  return (
    <div
      className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3E4D0] text-[#1C120E] selection:bg-[#C4532A]/28 ${reduced ? "" : "pv-on"}`}
    >
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4532A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C120E" foreground="#F3E4D0" accent="#C4532A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4532A]/25 bg-[#1C120E]/94 shadow-[0_12px_40px_rgba(16,8,6,0.32)] backdrop-blur-md"
            : "border-white/10 bg-[#1C120E]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3E4D0] sm:text-[1.35rem]`}>
              Rusty Pit BBQ
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.2em] text-[#E08A4A] uppercase">Lunch only · Hereford</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3E4D0]/78 lg:flex" aria-label="Preview sections">
            <a href="#board" className="transition-colors hover:text-[#E08A4A]">
              The board
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E08A4A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E08A4A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4532A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3E4D0] uppercase"
            >
              Note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4532A] px-3.5 text-[13px] font-semibold text-[#F3E4D0] transition hover:bg-[#D4653A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C120E] text-[#F3E4D0]">
          <div className="rusty-smoke pointer-events-none absolute inset-0" aria-hidden />
          <div className="rusty-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-6 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <PitSmokeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E08A4A] uppercase">
                Barbecue restaurant · Hereford, TX
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,9.2vw,6rem)] leading-[0.88] tracking-[-0.045em]`}>
                Lunch only.
                <span className="mt-1 block italic text-[#E08A4A]">Wednesday to Friday.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3E4D0]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm leading-relaxed text-[#F3E4D0]/72">{lead.hours}</p>
              ) : null}
              <p className="pv-hero-in pv-hero-in-4 mt-3 text-base font-semibold text-[#E08A4A]">{MENU_LINE}.</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4532A] px-6 text-base font-semibold tracking-tight text-[#F3E4D0] transition hover:-translate-y-0.5 hover:bg-[#D4653A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3E4D0]/30 px-6 text-base font-semibold tracking-tight text-[#F3E4D0] transition hover:-translate-y-0.5 hover:border-[#E08A4A] hover:text-[#E08A4A]"
                >
                  Prepare a visit note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4532A]/40 bg-[#2A1A14]/82 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4532A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E08A4A] uppercase">Today&apos;s board</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{MENU_LINE}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#F3E4D0]/72">{serviceName} in Hereford.</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E4D0]/55 uppercase">Pit</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E4D0]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#E08A4A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C120E] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.03em] text-[#F3E4D0]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#C4532A] text-[#F3E4D0]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E4D0]/80 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="board" aria-labelledby="rusty-board" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4532A] uppercase">The board</p>
              <h2 id="rusty-board" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                A short lunch window, a competition start, and a call for the menu.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Rusty Pit sections">
              {PANELS.map((tab) => {
                const selected = panel === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`rusty-tab-${tab.id}`}
                    aria-controls="rusty-panel"
                    onClick={() => setPanel(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#1C120E] text-[#F3E4D0]"
                        : "border border-[#1C120E]/15 bg-[#FBF1E4] hover:border-[#C4532A]/60"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="rusty-panel" role="tabpanel" aria-labelledby={`rusty-tab-${panel}`} className="mt-8">
              {panel === "lunch" ? (
                <Reveal as="article" className="border border-[#1C120E]/10 bg-[#FBF1E4] p-6 md:p-8">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4532A] uppercase">{serviceName}</p>
                  <h3 className={`${display} mt-3 text-[clamp(1.8rem,4vw,2.6rem)] tracking-[-0.03em]`}>
                    Open Wednesday through Friday, 11 a.m. to 2 p.m.
                  </h3>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5A4034]">
                    Rusty Pit BBQ is a lunch-only barbecue restaurant. It is closed Saturday through Tuesday.
                  </p>
                  <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
                    {DAYS.map((item) => (
                      <li
                        key={item.day}
                        className={`flex min-h-16 flex-col items-center justify-center border px-2 text-center ${
                          item.open
                            ? "border-[#C4532A]/40 bg-[#1C120E] text-[#F3E4D0]"
                            : "border-[#1C120E]/10 bg-[#F3E4D0] text-[#5A4034]"
                        }`}
                      >
                        <span className="text-[11px] font-semibold tracking-[0.14em] uppercase">{item.day}</span>
                        <span className="mt-1 text-xs">{item.open ? "Lunch" : "Closed"}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ) : null}
              {panel === "story" ? (
                <Reveal as="article" className="grid gap-4 md:grid-cols-2">
                  <div className="border border-[#1C120E]/10 bg-[#1C120E] p-6 text-[#F3E4D0] md:p-8">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E08A4A] uppercase">Shane and Jaymi Kapka</p>
                    <h3 className={`${display} mt-3 text-[clamp(1.8rem,4vw,2.5rem)] tracking-[-0.03em]`}>
                      Started at barbecue competitions.
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-[#F3E4D0]/75">
                      Shane and Jaymi Kapka run Rusty Pit BBQ. They got their start at barbecue competitions and grew from
                      a small carry-out spot into the current Hereford location.
                    </p>
                  </div>
                  <div className="border border-[#1C120E]/10 bg-[#FBF1E4] p-6 md:p-8">
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4532A] uppercase">December 2023</p>
                    <h3 className={`${display} mt-3 text-[clamp(1.8rem,4vw,2.5rem)] tracking-[-0.03em]`}>
                      Featured by KFDA NewsChannel 10.
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-[#5A4034]">
                      KFDA NewsChannel 10 featured Rusty Pit BBQ in December 2023.
                    </p>
                  </div>
                </Reveal>
              ) : null}
              {panel === "menu" ? (
                <Reveal as="article" className="border border-dashed border-[#C4532A]/45 bg-[#FBF1E4] p-6 md:p-10">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4532A] uppercase">Menu</p>
                  <h3 className={`${display} mt-3 text-[clamp(2rem,5vw,3.2rem)] tracking-[-0.04em]`}>{MENU_LINE}.</h3>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5A4034]">
                    Call {lead.phone} during the Wednesday to Friday lunch window for today&apos;s menu.
                  </p>
                  <a
                    href={TEL}
                    className="mt-7 inline-flex min-h-12 items-center bg-[#1C120E] px-5 text-sm font-semibold text-[#F3E4D0] transition hover:bg-[#2A1A14]"
                  >
                    Call {lead.phone}
                  </a>
                </Reveal>
              ) : null}
            </div>
          </div>
        </section>

        <section aria-labelledby="rusty-consult" className="bg-[#E8D0B4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4532A] uppercase">Visit</p>
              <h2 id="rusty-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the pit, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4034]">
                This preview form does not send a request to a server. {MENU_LINE}. Call {lead.phone} to reach Rusty Pit
                BBQ.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#1C120E] px-5 text-sm font-semibold text-[#F3E4D0]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1C120E]/20 px-5 text-sm font-semibold"
                >
                  Open visit drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="rusty-contact" className="scroll-mt-24 border-t border-[#1C120E]/10 bg-[#FBF1E4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4532A] uppercase">Hereford, TX</p>
              <h2 id="rusty-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                Find the pit on 25 Mile Ave.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1C120E]/10 bg-[#F3E4D0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4532A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5A4034]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C120E]/10 bg-[#1C120E] p-6 text-[#F3E4D0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E08A4A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E08A4A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-3 text-sm text-[#F3E4D0]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1C120E]/10 bg-[#F3E4D0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4532A] uppercase">Owners</p>
                  <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{lead.principal}</p>
                  <p className="mt-3 text-sm text-[#5A4034]">{MENU_LINE}.</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C120E] text-[#F3E4D0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Rusty Pit BBQ</p>
            <p className="mt-2 text-sm text-[#F3E4D0]/65">Hereford, TX · Shane and Jaymi Kapka</p>
          </div>
          <PreviewCredit
            slug={lead.slug}
            className="max-w-md text-xs leading-7 text-[#F3E4D0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Visit note"
      />
    </div>
  )
}

function PitSmokeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E08A4A]/30" fill="none" aria-hidden>
      <ellipse cx="210" cy="268" rx="92" ry="28" stroke="currentColor" strokeWidth="1.4" />
      <path d="M130 268c8-70 36-118 80-150 44 32 72 80 80 150" stroke="currentColor" strokeWidth="1.5" />
      <path d="M186 168c8-28 16-48 24-70" stroke="currentColor" strokeWidth="1.3" />
      <path d="M214 176c10-26 14-46 10-72" stroke="currentColor" strokeWidth="1.2" />
      <path d="M168 300h84" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

const PAGE_CSS = `
.rusty-page { color-scheme: light; }
.rusty-smoke {
  background:
    radial-gradient(circle at 16% 18%, rgba(196,83,42,0.24), transparent 32%),
    radial-gradient(circle at 84% 8%, rgba(224,138,74,0.14), transparent 28%),
    linear-gradient(180deg, #1C120E 0%, #2A1A14 100%);
}
.rusty-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.11;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
