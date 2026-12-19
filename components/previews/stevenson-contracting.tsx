"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "stevenson-page"

const THEME: ConsultTheme = {
  ink: "#2A241C",
  paper: "#F1EBE1",
  accent: "#8A5A32",
  muted: "#4A433A",
  surface: "#FFFcf7",
  field: "#F1EBE1",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All systems" },
  { id: "new", label: "New & reroof" },
  { id: "repair", label: "Repair" },
  { id: "care", label: "Care & coatings" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Commercial and industrial new roofs and reroofs": { category: "new", icon: "roof" },
  "Single-ply, built-up, rubber, metal, and shingle roofing systems": { category: "new", icon: "systems" },
  "Low and No Odor Modified Roof Systems": { category: "new", icon: "lowodor" },
  "Roof repairs and roof restoration": { category: "repair", icon: "repair" },
  "24/7 emergency roofing repair service": { category: "repair", icon: "alert" },
  "Roof coating systems": { category: "care", icon: "coat" },
  "Preventative roofing maintenance programs and inspections": { category: "care", icon: "inspect" },
}

type IconName = "roof" | "systems" | "lowodor" | "repair" | "alert" | "coat" | "inspect"

export function StevensonContractingPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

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
        ...(SERVICE_META[name] ?? { category: "new" as const, icon: "roof" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F1EBE1] text-[#2A241C] selection:bg-[#C4A574]/40 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8A5A32]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#2A241C" foreground="#F1EBE1" accent="#C4A574" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A574]/30 bg-[#2F3338]/95 shadow-[0_12px_40px_rgba(20,22,24,0.28)] backdrop-blur-md" : "border-white/10 bg-[#2F3338]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F1EBE1] sm:text-[1.4rem]`}>
              Stevenson Contracting
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">Orefield, PA · Commercial roofing</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F1EBE1]/78 lg:flex" aria-label="Preview sections">
            <a href="#systems" className="hover:text-[#C4A574]">
              Systems
            </a>
            <a href="#credentials" className="hover:text-[#C4A574]">
              Credentials
            </a>
            <a href="#contact" className="hover:text-[#C4A574]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A574]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F1EBE1] uppercase"
            >
              Evaluate
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C4A574] px-3.5 text-[13px] font-semibold text-[#2A241C] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2F3338] text-[#F1EBE1]">
          <div className="stevenson-timber pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div className="stevenson-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-6 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <RoofMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-14 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A574] uppercase">
                Commercial roofing · Orefield, PA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,8.5vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Commercial and industrial roofing, over 30 years in the field.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F1EBE1]/78">
                {lead.legalName} is led by {lead.principal}. The shop publishes free consultation, roof evaluation, and
                estimate, plus 24/7 emergency roofing repair.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C4A574] px-6 text-base font-semibold text-[#2A241C]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F1EBE1]/30 px-6 text-base font-semibold"
                >
                  Request a roof evaluation
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 border border-[#C4A574]/35 bg-[#26221C]/80 p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">Principal</p>
              <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>{lead.principal}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F1EBE1]/55 uppercase">Office</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F1EBE1]/55 uppercase">24/7 line</dt>
                  <dd className="mt-1">
                    <a href={tel} className="text-lg font-semibold hover:text-[#C4A574]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="bg-[#2A241C] text-[#F1EBE1]" aria-label="Emergency line">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-7 sm:px-8 md:flex-row md:items-end md:justify-between">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">24/7 emergency roofing repair</p>
            <a href={tel} className={`${display} text-4xl tracking-tight hover:text-[#C4A574] sm:text-5xl`}>
              {lead.phone}
            </a>
          </div>
        </section>

        <section id="systems" aria-labelledby="stevenson-systems">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A32] uppercase">Roof systems</p>
              <h2 id="stevenson-systems" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Seven published roofing services.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Roofing categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`stevenson-tab-${tab.id}`}
                    aria-controls="stevenson-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#2A241C] text-[#F1EBE1]" : "border border-[#2A241C]/15 bg-white hover:border-[#C4A574]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="stevenson-panel" role="tabpanel" aria-labelledby={`stevenson-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#2A241C]/10 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#C4A574]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C4A574]/40 bg-[#F1EBE1] text-[#8A5A32]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.35rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="credentials" aria-labelledby="stevenson-credentials" className="bg-[#2F3338] text-[#F1EBE1]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A574] uppercase">Credentials</p>
              <h2 id="stevenson-credentials" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Licensed, insured, bonded, and NRCA.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 50} as="li" className="border border-white/10 px-5 py-4 text-sm leading-relaxed text-[#F1EBE1]/84">
                  {point}
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A574] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="stevenson-consult" className="bg-[#F1EBE1]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A32] uppercase">Free evaluation</p>
              <h2 id="stevenson-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call for a free roof evaluation.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A433A]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the 24/7
                number to speak with Stevenson Contracting directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="stevenson-contact" className="border-t border-[#2A241C]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="stevenson-contact" className={`${display} text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Office, fax, and email.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#2A241C]/10 bg-[#F1EBE1] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5A32] uppercase">Office</p>
                  <p className={`${display} mt-3 text-2xl leading-snug`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2A241C]/10 bg-[#2A241C] p-6 text-[#F1EBE1]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold hover:text-[#C4A574]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#2A241C]/10 bg-[#F1EBE1] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5A32] uppercase">Fax and email</p>
                  {lead.fax ? (
                    <>
                      <p className="mt-3 text-2xl font-semibold tracking-tight">{lead.fax}</p>
                      <p className="mt-1 text-sm text-[#4A433A]">Fax</p>
                    </>
                  ) : null}
                  <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A241C] text-[#F1EBE1]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Stevenson Contracting, LLC</p>
            <p className="mt-2 text-sm text-[#F1EBE1]/65">Orefield, PA</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F1EBE1]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Roof evaluation" />
    </div>
  )
}

function RoofMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A574]/28" fill="none" aria-hidden>
      <path d="M60 250 210 110 360 250" stroke="currentColor" strokeWidth="2" />
      <path d="M110 250v90h200v-90" stroke="currentColor" strokeWidth="1.6" />
      <path d="M150 250v90M210 250v90M270 250v90" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    roof: <path d="M3 13 12 5l9 8M6 12v7h12v-7" />,
    systems: <path d="M4 16h16M6 16V9h12v7M9 9V6h6v3" />,
    lowodor: <path d="M5 17c3-8 11-8 14 0M8 10h8" />,
    repair: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
    alert: <path d="M12 4 3 20h18L12 4Zm0 6v5M12 16.5v.5" />,
    coat: <path d="M5 18h14M7 18V9l5-4 5 4v9" />,
    inspect: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="m16 16 4 4" />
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
.stevenson-page { color-scheme: light; }
.stevenson-timber {
  background-image:
    linear-gradient(90deg, rgba(196,165,116,0.08) 1px, transparent 1px),
    linear-gradient(rgba(196,165,116,0.05) 1px, transparent 1px);
  background-size: 28px 28px;
}
.stevenson-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
