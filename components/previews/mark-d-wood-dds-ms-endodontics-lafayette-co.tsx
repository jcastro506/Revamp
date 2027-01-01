"use client"

import { useEffect, useRef, useState } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "wood-page"
const TEL = "tel:+13036049663"

const THEME: ConsultTheme = {
  ink: "#1C3330",
  paper: "#F3F0EA",
  accent: "#4F7A72",
  muted: "#3E524E",
  surface: "#FBFAF6",
  field: "#F3F0EA",
  displayClass: display,
}

const PANELS = [
  { id: "practice", label: "The practice" },
  { id: "area", label: "Service area" },
  { id: "visit", label: "Appointments" },
] as const

type PanelId = (typeof PANELS)[number]["id"]

export function MarkDWoodDdsMsEndodonticsPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [panel, setPanel] = useState<PanelId>("practice")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3F0EA] text-[#1C3330] selection:bg-[#4F7A72]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#4F7A72]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1C3330" foreground="#F3F0EA" accent="#8FB8B0" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#8FB8B0]/25 bg-[#1C3330]/94 shadow-[0_12px_40px_rgba(16,28,26,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#1C3330]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#F3F0EA] sm:text-[1.3rem]`}>
              Mark D. Wood
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#8FB8B0] uppercase">DDS, MS · Endodontics</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3F0EA]/78 lg:flex" aria-label="Preview sections">
            <a href="#practice" className="transition-colors hover:text-[#8FB8B0]">
              Practice
            </a>
            <a href="#area" className="transition-colors hover:text-[#8FB8B0]">
              Area
            </a>
            <a href="#contact" className="transition-colors hover:text-[#8FB8B0]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#8FB8B0]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3F0EA] uppercase transition hover:border-[#8FB8B0] hover:bg-[#8FB8B0]/10"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#8FB8B0] px-3.5 text-[13px] font-semibold tracking-tight text-[#1C3330] transition hover:bg-[#A3C7C0] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C3330] text-[#F3F0EA]">
          <div className="wood-wash pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-10 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <CanalMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-20 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#8FB8B0] uppercase">
                Endodontics · Lafayette, CO
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8.4vw,5.6rem)] leading-[0.92] tracking-[-0.045em]`}>
                A specialist practice
                <span className="mt-2 block italic text-[#C5DDD8]">limited to endodontics.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3F0EA]/78">
                Dr. Mark D. Wood runs a specialist practice limited to endodontics, also called root canal treatment.
                The Lafayette office is about 10 minutes from the Boulder valley and 15 minutes from Westminster.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.08em] text-[#C5DDD8]">Call for appointments</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#8FB8B0] px-6 text-base font-semibold tracking-tight text-[#1C3330] transition hover:-translate-y-0.5 hover:bg-[#A3C7C0]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3F0EA]/30 px-6 text-base font-semibold tracking-tight text-[#F3F0EA] transition hover:-translate-y-0.5 hover:border-[#8FB8B0] hover:text-[#8FB8B0]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#8FB8B0]/35 bg-[#243E3A]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#8FB8B0]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8FB8B0] uppercase">South Boulder Road</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Suite 103</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3F0EA]/55 uppercase">Office</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3F0EA]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#8FB8B0]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3F0EA]/55 uppercase">Appointments</dt>
                  <dd className="mt-1">Call for appointments</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C3330] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3F0EA]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="practice" aria-labelledby="wood-practice" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F7A72] uppercase">The work</p>
              <h2 id="wood-practice" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Endodontic treatment, and the office around it.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E524E]">
                The published work of this practice is endodontic (root canal) treatment. Use the tabs for the practice,
                the service area, and how to book.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Practice details">
              {PANELS.map((tab) => {
                const selected = panel === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`wood-tab-${tab.id}`}
                    aria-controls="wood-panel"
                    onClick={() => setPanel(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1C3330] text-[#F3F0EA]"
                        : "border border-[#1C3330]/15 bg-[#FBFAF6] text-[#1C3330] hover:border-[#4F7A72]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="wood-panel" role="tabpanel" aria-labelledby={`wood-tab-${panel}`} className="mt-8">
              {panel === "practice" ? (
                <Reveal as="article" className="border border-[#1C3330]/10 bg-[#FBFAF6] p-6 md:p-8">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4F7A72] uppercase">Listed service</p>
                  <h3 className={`${display} mt-3 text-[1.7rem] leading-snug tracking-[-0.03em]`}>{lead.services[0]}</h3>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3E524E]">
                    Dr. Mark D. Wood runs a specialist practice limited to endodontics. Call {lead.phone} for appointments
                    at the Lafayette office.
                  </p>
                </Reveal>
              ) : null}
              {panel === "area" ? (
                <div className="grid gap-4 md:grid-cols-3">
                  {lead.serviceArea.map((place, index) => (
                    <Reveal
                      key={place}
                      delay={reduced ? 0 : index * 70}
                      as="article"
                      className="border border-[#1C3330]/10 bg-[#FBFAF6] p-6"
                    >
                      <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4F7A72] uppercase">Serves</p>
                      <h3 className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{place}</h3>
                    </Reveal>
                  ))}
                </div>
              ) : null}
              {panel === "visit" ? (
                <Reveal as="article" className="grid gap-6 border border-[#1C3330]/10 bg-[#1C3330] p-6 text-[#F3F0EA] md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:p-8">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8FB8B0] uppercase">Appointments</p>
                    <h3 className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Call for appointments</h3>
                    <p className="mt-4 text-base leading-relaxed text-[#F3F0EA]/75">
                      Hours are not listed here. Call the office to schedule.
                    </p>
                    <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#8FB8B0] px-5 text-sm font-semibold text-[#1C3330]">
                      Call {lead.phone}
                    </a>
                  </div>
                  <div className="border border-white/10 p-5">
                    <p className="text-[11px] tracking-[0.16em] text-[#F3F0EA]/55 uppercase">Office</p>
                    <p className={`${display} mt-3 text-2xl leading-snug`}>{lead.address}</p>
                  </div>
                </Reveal>
              ) : null}
            </div>
          </div>
        </section>

        <section id="area" aria-labelledby="wood-area" className="scroll-mt-24 bg-[#243E3A] text-[#F3F0EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8FB8B0] uppercase">From the contact page</p>
              <h2 id="wood-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                About 10 minutes from the Boulder valley. About 15 from Westminster.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/10 bg-[#1C3330] p-6">
                <p className={`${display} text-5xl tracking-[-0.05em] text-[#8FB8B0]`}>10 min</p>
                <p className="mt-3 text-base leading-relaxed text-[#F3F0EA]/78">About 10 minutes from the Boulder valley.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/10 bg-[#1C3330] p-6">
                <p className={`${display} text-5xl tracking-[-0.05em] text-[#8FB8B0]`}>15 min</p>
                <p className="mt-3 text-base leading-relaxed text-[#F3F0EA]/78">About 15 minutes from Westminster.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="wood-consult" className="bg-[#E7E2D8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F7A72] uppercase">Call the office</p>
              <h2 id="wood-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call for appointments, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E524E]">
                This preview form does not send a request to a server. Call {lead.phone} to reach the practice directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#1C3330] px-5 text-sm font-semibold text-[#F3F0EA]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="wood-contact" className="scroll-mt-24 border-t border-[#1C3330]/10 bg-[#FBFAF6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F7A72] uppercase">Lafayette, CO</p>
              <h2 id="wood-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C3330]/10 bg-[#F3F0EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4F7A72] uppercase">Service area</p>
                  <p className="mt-3 text-base leading-relaxed text-[#3E524E]">{lead.serviceArea.join(" · ")}</p>
                  <p className="mt-4 text-sm text-[#3E524E]">Call for appointments</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C3330]/10 bg-[#1C3330] p-6 text-[#F3F0EA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8FB8B0] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#8FB8B0]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F3F0EA]/65">{lead.legalName ?? lead.businessName}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C3330] text-[#F3F0EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>{lead.businessName}</p>
            <p className="mt-2 text-sm text-[#F3F0EA]/65">Lafayette, CO · Practice limited to endodontics</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3F0EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Appointment note" />
    </div>
  )
}

function CanalMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="210" cy="200" r="150" stroke="#8FB8B0" strokeWidth="1.2" opacity="0.35" />
      <path d="M168 86c8 42 18 78 18 118 0 52-22 92-22 128" stroke="#8FB8B0" strokeWidth="1.6" opacity="0.45" />
      <path d="M252 86c-8 42-18 78-18 118 0 52 22 92 22 128" stroke="#C5DDD8" strokeWidth="1.4" opacity="0.35" />
      <path d="M210 92v236" stroke="#8FB8B0" strokeWidth="1.1" opacity="0.28" />
      <path d="M150 168c40 18 80 18 120 0" stroke="#C5DDD8" strokeWidth="1.1" opacity="0.3" />
    </svg>
  )
}

const PAGE_CSS = `
.wood-page { color-scheme: light; }
.wood-wash {
  background:
    radial-gradient(circle at 14% 18%, rgba(143,184,176,0.18), transparent 34%),
    radial-gradient(circle at 88% 6%, rgba(197,221,216,0.1), transparent 28%),
    repeating-linear-gradient(90deg, rgba(143,184,176,0.05) 0 1px, transparent 1px 32px),
    linear-gradient(180deg, #1C3330 0%, #243E3A 100%);
}
`
