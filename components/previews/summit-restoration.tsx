"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "summit-page"
const TEL = "tel:+17027404731"

const THEME: ConsultTheme = {
  ink: "#10161A",
  paper: "#E7E0D4",
  accent: "#C46A2C",
  muted: "#3E4A50",
  surface: "#F4EFE6",
  field: "#E7E0D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "water", label: "Water" },
  { id: "fire", label: "Fire & smoke" },
  { id: "mold", label: "Mold" },
  { id: "ready", label: "Emergency & equipment" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Water mitigation": {
    category: "water",
    icon: "water",
    note: "Water mitigation is a published restoration service for Summit Restoration, Inc.",
  },
  "Fire and smoke restoration": {
    category: "fire",
    icon: "fire",
    note: "Fire and smoke restoration is listed with the company's restoration work.",
  },
  "Mold remediation": {
    category: "mold",
    icon: "mold",
    note: "Mold remediation is a named service alongside water and fire work.",
  },
  "Equipment rental": {
    category: "ready",
    icon: "gear",
    note: "Equipment rental is available from Summit Restoration, Inc.",
  },
  "Emergency restoration service": {
    category: "ready",
    icon: "alert",
    note: "Emergency restoration service is offered 24/7, 365 days.",
  },
}

type IconName = "water" | "fire" | "mold" | "gear" | "alert"

export function SummitRestorationPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 20)

  const [category, setCategory] = useState<CategoryId>("water")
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
        ...(SERVICE_META[name] ?? { category: "ready" as const, icon: "alert" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E7E0D4] text-[#10161A] selection:bg-[#C46A2C]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C46A2C]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#10161A" foreground="#E7E0D4" accent="#C46A2C" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C46A2C]/25 bg-[#10161A]/94 shadow-[0_12px_40px_rgba(8,12,16,0.34)] backdrop-blur-md" : "border-white/10 bg-[#10161A]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E7E0D4] sm:text-[1.35rem]`}>
              Summit Restoration
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C46A2C] uppercase">Las Vegas · 24/7 emergency</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E7E0D4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C46A2C]">
              Services
            </a>
            <a href="#area" className="transition-colors hover:text-[#C46A2C]">
              Service area
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C46A2C]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C46A2C]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E7E0D4] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#C46A2C] px-3.5 text-[13px] font-semibold text-[#10161A] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#10161A] text-[#E7E0D4]">
          <div className="summit-night pointer-events-none absolute inset-0" aria-hidden />
          <div className="summit-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 -right-10 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <RidgeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C46A2C] uppercase">
                Water, fire & mold restoration · Las Vegas, NV
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,9.2vw,6rem)] leading-[0.88] tracking-[-0.045em]`}>
                24/7 emergency
                <span className="mt-1 block italic text-[#E0A36A]">restoration in the valley.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#E7E0D4]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#E7E0D4]/72">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C46A2C] px-6 text-base font-semibold tracking-tight text-[#10161A] transition hover:-translate-y-0.5 hover:bg-[#E0A36A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E7E0D4]/30 px-6 text-base font-semibold tracking-tight text-[#E7E0D4] transition hover:-translate-y-0.5 hover:border-[#C46A2C] hover:text-[#C46A2C]"
                >
                  Prepare an emergency note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C46A2C]/35 bg-[#182026]/84 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C46A2C]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C46A2C] uppercase">Owner / President</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.principal}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#E7E0D4]/72">
                Independent, family-owned company founded in 2005 by William Dellaechaie.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E7E0D4]/55 uppercase">Office</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E7E0D4]/55 uppercase">Emergency line</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#C46A2C]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#10161A] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E7E0D4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section className="bg-[#C46A2C] text-[#10161A]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Emergency hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="summit-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A1C] uppercase">Restoration work</p>
              <h2 id="summit-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Water, fire, mold, equipment, and emergency service.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4A50]">
                Filter by the kind of job. Every service listed here is taken from Summit Restoration&apos;s published work.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Restoration categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`summit-tab-${tab.id}`}
                    aria-controls="summit-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#10161A] text-[#E7E0D4]"
                        : "border border-[#10161A]/15 bg-[#F4EFE6] text-[#10161A] hover:border-[#C46A2C] hover:text-[#8A4A1C]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="summit-panel" role="tabpanel" aria-labelledby={`summit-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#10161A]/10 bg-[#F4EFE6] p-5 shadow-[0_10px_30px_rgba(16,22,26,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C46A2C]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C46A2C]/40 bg-[#E7E0D4] text-[#8A4A1C] transition group-hover:bg-[#10161A] group-hover:text-[#C46A2C]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A4A1C] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4A50]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="area" aria-labelledby="summit-area" className="scroll-mt-24 bg-[#10161A] text-[#E7E0D4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C46A2C] uppercase">Where the company works</p>
              <h2 id="summit-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Las Vegas Valley, Clark County, Henderson, and North Las Vegas.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {lead.serviceArea.map((place, index) => (
                <Reveal key={place} delay={reduced ? 0 : index * 70} as="li" className="border border-white/10 bg-[#182026] px-5 py-4 text-lg">
                  {place}
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-8">
              <ul className="grid gap-3 sm:grid-cols-2">
                {lead.differentiators.map((point) => (
                  <li key={point} className="border border-white/10 px-4 py-3 text-sm leading-relaxed text-[#E7E0D4]/82">
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="summit-consult" className="bg-[#D9CFC0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A1C] uppercase">24/7 line</p>
              <h2 id="summit-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call for emergency service, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A50]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the emergency number
                to speak with Summit Restoration, Inc. directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#10161A] px-5 text-sm font-semibold text-[#E7E0D4]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-[#10161A]/20 px-5 text-sm font-semibold">
                  Open emergency drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="summit-contact" className="scroll-mt-24 border-t border-[#10161A]/10 bg-[#F4EFE6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A1C] uppercase">Las Vegas, NV</p>
              <h2 id="summit-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Call the 24/7 emergency line.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#10161A]/10 bg-[#E7E0D4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A4A1C] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4A50]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#10161A]/10 bg-[#10161A] p-6 text-[#E7E0D4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C46A2C] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C46A2C]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm text-[#E7E0D4]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#10161A] text-[#E7E0D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Summit Restoration, Inc.</p>
            <p className="mt-2 text-sm text-[#E7E0D4]/65">Las Vegas, NV · Family owned since 2005</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E7E0D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Emergency note" />
    </div>
  )
}

function RidgeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C46A2C]/30" fill="none" aria-hidden>
      <path d="M40 300 L140 140 L210 230 L280 110 L380 300" stroke="currentColor" strokeWidth="1.6" />
      <path d="M70 300h280" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="300" cy="92" r="28" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    water: <path d="M12 4c4 6 6 9 6 12a6 6 0 1 1-12 0c0-3 2-6 6-12Z" />,
    fire: <path d="M12 20c4 0 6-3 6-6 0-4-3-5-3-8-3 2-4 4-4 6-2-1-3-3-3-5-2 2-2 5-2 7 0 3 2 6 6 6Z" />,
    mold: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M9 12h6M12 9v6" />
      </>
    ),
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 5v2M12 17v2M5 12h2M17 12h2M7 7l1.5 1.5M15.5 15.5 17 17M17 7l-1.5 1.5M8.5 15.5 7 17" />
      </>
    ),
    alert: <path d="M12 5 20 19H4L12 5Zm0 6v4M12 16.5v.5" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.summit-page { color-scheme: light; }
.summit-night {
  background:
    radial-gradient(circle at 18% 16%, rgba(196,106,44,0.22), transparent 32%),
    radial-gradient(circle at 82% 8%, rgba(90,140,160,0.16), transparent 28%),
    linear-gradient(180deg, #10161A 0%, #182026 100%);
}
.summit-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
