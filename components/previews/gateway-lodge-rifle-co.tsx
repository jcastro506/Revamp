"use client"

import { useEffect, useRef, useState } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "gateway-lodge-page"
const TEL = "tel:+19706251777"

const THEME: ConsultTheme = {
  ink: "#2A2118",
  paper: "#F3E6D0",
  accent: "#8B3A2A",
  muted: "#5A4638",
  surface: "#FBF4E8",
  field: "#F3E6D0",
  displayClass: display,
}

const PANELS = [
  { id: "lodge", label: "The lodge" },
  { id: "downtown", label: "Downtown Rifle" },
  { id: "reserve", label: "Call to reserve" },
] as const

type PanelId = (typeof PANELS)[number]["id"]

export function GatewayLodgeRifleCoPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [panel, setPanel] = useState<PanelId>("lodge")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3E6D0] text-[#2A2118] selection:bg-[#8B3A2A]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A46A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyTel phone={lead.phone} name={lead.businessName} />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4A46A]/30 bg-[#2A2118]/94 shadow-[0_12px_40px_rgba(28,18,12,0.3)] backdrop-blur-md"
            : "border-white/10 bg-[#2A2118]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F3E6D0] sm:text-[1.4rem]`}>
              Gateway Lodge
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Motel · Rifle, CO</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3E6D0]/78 lg:flex" aria-label="Preview sections">
            <a href="#stay" className="transition-colors hover:text-[#C4A46A]">
              Stay
            </a>
            <a href="#downtown" className="transition-colors hover:text-[#C4A46A]">
              Downtown
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A46A]">
              Reserve
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A46A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3E6D0] uppercase transition hover:border-[#C4A46A] hover:bg-[#C4A46A]/10 sm:px-3.5 sm:text-[12px]"
            >
              Note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#8B3A2A] px-3.5 text-[13px] font-semibold tracking-tight text-[#F3E6D0] transition hover:bg-[#A04836] sm:inline-flex"
            >
              Call to reserve
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A2118] text-[#F3E6D0]">
          <div className="gl-rail pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-4 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <LodgeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-28 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#C4A46A] uppercase">
                Family-operated motel · Historic downtown Rifle
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.6vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Gateway Lodge
                <span className="mt-2 block italic text-[#E4C99A]">on Railroad Avenue.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3E6D0]/78">
                A family-owned and operated motel in historic downtown Rifle, formerly the Winchester Motel. Affordable
                rooms sit near local restaurants and outdoor attractions.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#8B3A2A] px-6 text-base font-semibold tracking-tight text-[#F3E6D0] transition hover:-translate-y-0.5 hover:bg-[#A04836]"
                >
                  Call to reserve · {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3E6D0]/30 px-6 text-base font-semibold tracking-tight text-[#F3E6D0] transition hover:-translate-y-0.5 hover:border-[#C4A46A] hover:text-[#C4A46A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 relative border border-[#C4A46A]/35 bg-[#3A2C22]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A46A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Railroad Avenue</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Rifle, Colorado</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D0]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D0]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C4A46A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D0]/55 uppercase">Stay</dt>
                  <dd className="mt-1 leading-relaxed">Motel rooms · Call to reserve</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2A2118] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3E6D0]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="stay" aria-labelledby="gl-stay" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B3A2A] uppercase">The lodge</p>
              <h2 id="gl-stay" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Motel rooms in historic downtown Rifle.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4638]">
                Gateway Lodge lists motel rooms. Call the lodge to reserve.
              </p>
            </Reveal>

            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Lodge information">
              {PANELS.map((tab) => {
                const selected = panel === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`gl-tab-${tab.id}`}
                    aria-controls="gl-panel"
                    onClick={() => setPanel(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#2A2118] text-[#F3E6D0]"
                        : "border border-[#2A2118]/15 bg-[#FBF4E8] text-[#2A2118] hover:border-[#8B3A2A] hover:text-[#8B3A2A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div id="gl-panel" role="tabpanel" aria-labelledby={`gl-tab-${panel}`} className="mt-8">
              {panel === "lodge" ? (
                <Reveal className="grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
                  <article className="border border-[#2A2118]/10 bg-[#FBF4E8] p-7 shadow-[0_16px_40px_rgba(42,33,24,0.06)]">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#8B3A2A]/35 bg-[#F3E6D0] text-[#8B3A2A]">
                      <KeyIcon />
                    </span>
                    <h3 className={`${display} mt-5 text-[1.7rem] leading-snug tracking-[-0.03em]`}>Motel rooms</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5A4638]">
                      Affordable rooms at Gateway Lodge, a family-operated motel at 520 Railroad Avenue in Rifle.
                    </p>
                    <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#8B3A2A] px-5 text-sm font-semibold text-[#F3E6D0]">
                      Call to reserve
                    </a>
                  </article>
                  <article className="border border-[#2A2118]/10 bg-[#2A2118] p-7 text-[#F3E6D0]">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A46A] uppercase">Family operated</p>
                    <p className={`${display} mt-4 text-3xl leading-snug tracking-[-0.03em]`}>
                      Family owned and operated for many years.
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#F3E6D0]/75">
                      A high percentage of the lodge’s business comes from repeat customers and referrals.
                    </p>
                  </article>
                </Reveal>
              ) : null}
              {panel === "downtown" ? (
                <Reveal className="grid gap-4 md:grid-cols-2">
                  <article className="border border-[#2A2118]/10 bg-[#FBF4E8] p-7">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8B3A2A] uppercase">Location</p>
                    <h3 className={`${display} mt-3 text-[1.7rem] leading-snug tracking-[-0.03em]`}>Historic downtown Rifle</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5A4638]">
                      Gateway Lodge is located in historic downtown Rifle, near local restaurants and outdoor attractions.
                    </p>
                  </article>
                  <article className="border border-[#2A2118]/10 bg-[#E8D3B4] p-7">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8B3A2A] uppercase">Former name</p>
                    <h3 className={`${display} mt-3 text-[1.7rem] leading-snug tracking-[-0.03em]`}>Formerly the Winchester Motel</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#5A4638]">
                      The family-operated motel on Railroad Avenue was formerly the Winchester Motel.
                    </p>
                  </article>
                </Reveal>
              ) : null}
              {panel === "reserve" ? (
                <Reveal className="border border-[#2A2118]/10 bg-[#2A2118] p-8 text-[#F3E6D0] md:p-10">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A46A] uppercase">Reservations</p>
                  <h3 className={`${display} mt-3 text-[clamp(2rem,4vw,3rem)] leading-[0.96] tracking-[-0.04em]`}>Call to reserve</h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F3E6D0]/75">
                    Call Gateway Lodge at {lead.phone} to reserve a motel room in Rifle.
                  </p>
                  <a href={TEL} className="mt-7 inline-flex min-h-14 items-center bg-[#8B3A2A] px-6 text-base font-semibold text-[#F3E6D0]">
                    Call {lead.phone}
                  </a>
                </Reveal>
              ) : null}
            </div>
          </div>
        </section>

        <section id="downtown" aria-labelledby="gl-downtown" className="scroll-mt-24 bg-[#8B3A2A] text-[#F3E6D0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-3">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E6D0]/75 uppercase">Downtown</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>Located in historic downtown Rifle.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E6D0]/75 uppercase">Nearby</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>Near local restaurants and outdoor attractions.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 140}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E6D0]/75 uppercase">Guests</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>Repeat customers and referrals make up a high percentage of business.</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="gl-consult" className="bg-[#E8D3B4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B3A2A] uppercase">Call to reserve</p>
              <h2 id="gl-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the lodge, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4638]">
                This preview form does not send a request to a server. Call {lead.phone} to reserve at Gateway Lodge.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#2A2118] px-5 text-sm font-semibold text-[#F3E6D0]">
                  Call to reserve
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#2A2118]/20 px-5 text-sm font-semibold"
                >
                  Open reservation drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="gl-contact" className="scroll-mt-24 border-t border-[#2A2118]/10 bg-[#FBF4E8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B3A2A] uppercase">Rifle, CO</p>
              <h2 id="gl-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                520 Railroad Avenue
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#2A2118]/10 bg-[#F3E6D0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B3A2A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5A4638]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2A2118]/10 bg-[#2A2118] p-6 text-[#F3E6D0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A46A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4A46A]">
                    {lead.phone}
                  </a>
                  <p className="mt-3 text-sm text-[#F3E6D0]/70">Call to reserve</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2118] text-[#F3E6D0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Gateway Lodge</p>
            <p className="mt-2 text-sm text-[#F3E6D0]/65">Rifle, CO · Family-operated motel</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3E6D0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Lodge preview note" />
    </div>
  )
}

function StickyTel({ phone, name }: { phone: string; name: string }) {
  return (
    <a
      href={TEL}
      className="fixed inset-x-0 bottom-0 z-50 flex min-h-16 items-center justify-between gap-4 px-5 md:hidden"
      style={{
        backgroundColor: "#2A2118",
        color: "#F3E6D0",
        boxShadow: "inset 0 3px 0 0 #C4A46A",
        paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
      }}
      aria-label={`Call ${name} at ${phone}`}
    >
      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">Call to reserve</span>
      <span className="text-lg leading-none font-semibold tracking-tight whitespace-nowrap">{phone}</span>
    </a>
  )
}

function LodgeMark() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" fill="none" aria-hidden>
      <path d="M40 168 130 78l90 90" stroke="#C4A46A" strokeWidth="1.5" opacity="0.45" />
      <rect x="78" y="128" width="104" height="72" stroke="#E4C99A" strokeWidth="1.3" opacity="0.35" />
      <rect x="116" y="156" width="28" height="44" stroke="#C4A46A" strokeWidth="1.2" opacity="0.4" />
      <path d="M36 214h188" stroke="#8B3A2A" strokeWidth="1.4" opacity="0.4" />
      <path d="M48 214v10M78 214v10M108 214v10M138 214v10M168 214v10M198 214v10" stroke="#C4A46A" strokeWidth="1.1" opacity="0.3" />
    </svg>
  )
}

function KeyIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <circle cx="8" cy="12" r="3.2" />
      <path d="M11 12h9v3h-2v-3" />
    </svg>
  )
}

const PAGE_CSS = `
.gateway-lodge-page { color-scheme: light; }
.gl-rail {
  background:
    radial-gradient(circle at 78% 10%, rgba(196,164,106,0.22), transparent 32%),
    radial-gradient(circle at 12% 90%, rgba(139,58,42,0.2), transparent 28%),
    repeating-linear-gradient(90deg, rgba(196,164,106,0.06) 0 1px, transparent 1px 36px),
    linear-gradient(180deg, #2A2118 0%, #3A2C22 100%);
}
`
