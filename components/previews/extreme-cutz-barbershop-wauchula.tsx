"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "cutz-page"
const TEL = "tel:+18632223123"

const THEME: ConsultTheme = {
  ink: "#161412",
  paper: "#F4EFE6",
  accent: "#B4232A",
  muted: "#4A433C",
  surface: "#FBF7F0",
  field: "#F4EFE6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "cut", label: "Haircuts" },
  { id: "detail", label: "Fades & line-ups" },
  { id: "beard", label: "Beard work" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  Haircuts: {
    category: "cut",
    icon: "cut",
    note: "Haircuts at Extreme Cutz Barbershop in Wauchula.",
  },
  "Fades and line-ups": {
    category: "detail",
    icon: "fade",
    note: "Clean fades and line-ups at the Wauchula shop.",
  },
  "Beard work": {
    category: "beard",
    icon: "beard",
    note: "Sharp beard work at Extreme Cutz Barbershop.",
  },
}

type IconName = "cut" | "fade" | "beard"

const HOURS_ROWS = [
  { day: "Monday–Friday", time: "10 a.m.–6 p.m." },
  { day: "Saturday", time: "8 a.m.–2 p.m." },
  { day: "Sunday", time: "Closed" },
] as const

export function ExtremeCutzBarbershopWauchulaPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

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
        ...(SERVICE_META[name] ?? { category: "cut" as const, icon: "cut" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EFE6] text-[#161412] selection:bg-[#B4232A]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B4232A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#161412" foreground="#F4EFE6" accent="#B4232A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#B4232A]/30 bg-[#161412]/94 shadow-[0_12px_40px_rgba(12,10,8,0.32)] backdrop-blur-md"
            : "border-white/10 bg-[#161412]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.12rem] leading-none tracking-[-0.03em] text-[#F4EFE6] sm:text-[1.3rem]`}>
              Extreme Cutz
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E8C9A0] uppercase">Barbershop · Wauchula</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4EFE6]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#E8C9A0]">
              Services
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E8C9A0]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E8C9A0]">
              Visit
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#B4232A]/55 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4EFE6] uppercase transition hover:border-[#B4232A] hover:bg-[#B4232A]/10 sm:px-3.5 sm:text-[12px]"
            >
              <span className="sm:hidden">Note</span>
              <span className="hidden sm:inline">Shop note</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B4232A] px-3.5 text-[13px] font-semibold tracking-tight text-[#F4EFE6] transition hover:bg-[#C4333A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#161412] text-[#F4EFE6]">
          <div className="cutz-pole pointer-events-none absolute inset-0" aria-hidden />
          <div className="cutz-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-6 -right-4 hidden h-[28rem] w-[18rem] will-change-transform md:block"
            aria-hidden
          >
            <BarberPoleMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E8C9A0] uppercase">
                Barbershop · Wauchula, FL
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8.2vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Clean fades.
                <span className="mt-2 block italic text-[#E8C9A0]">Sharp line-ups.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4EFE6]/80">
                Extreme Cutz Barbershop is a community-focused Wauchula shop known for clean fades, sharp beard work and
                line-ups. The shop is barber-owned and serving Hardee County.
              </p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.04em] text-[#F4EFE6]/72">
                  Barber and owner: {lead.principal}.
                </p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#B4232A] px-6 text-base font-semibold tracking-tight text-[#F4EFE6] transition hover:-translate-y-0.5 hover:bg-[#C4333A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4EFE6]/30 px-6 text-base font-semibold tracking-tight text-[#F4EFE6] transition hover:-translate-y-0.5 hover:border-[#E8C9A0] hover:text-[#E8C9A0]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#B4232A]/40 bg-[#221E1A]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B4232A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8C9A0] uppercase">S 6th Ave</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Barber-owned</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE6]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE6]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#E8C9A0]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE6]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#161412] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F4EFE6]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="cutz-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4232A] uppercase">The chair</p>
              <h2 id="cutz-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Haircuts, fades, line-ups, and beard work.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A433C]">
                Filter the published services. Prices are not listed here.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Barbershop services">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`cutz-tab-${tab.id}`}
                    aria-controls="cutz-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#161412] text-[#F4EFE6]"
                        : "border border-[#161412]/15 bg-[#FBF7F0] text-[#161412] hover:border-[#B4232A] hover:text-[#B4232A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="cutz-panel" role="tabpanel" aria-labelledby={`cutz-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#161412]/10 bg-[#FBF7F0] p-5 shadow-[0_10px_30px_rgba(22,20,18,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B4232A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B4232A]/40 bg-[#F4EFE6] text-[#B4232A] transition group-hover:bg-[#161412] group-hover:text-[#E8C9A0]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A433C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#221E1A] text-[#F4EFE6]">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 py-16 sm:px-8 md:grid-cols-3">
            {["Clean fades", "Sharp beard work", "Line-ups"].map((item, index) => (
              <Reveal
                key={item}
                delay={reduced ? 0 : index * 80}
                className="border border-white/10 bg-[#161412] p-6"
              >
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B4232A] uppercase">Wauchula</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{item}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="hours" aria-labelledby="cutz-hours" className="scroll-mt-24 bg-[#EBE3D4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4232A] uppercase">Shop hours</p>
              <h2 id="cutz-hours" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Weekdays, Saturday until 2 p.m., Sunday closed.
              </h2>
            </Reveal>
            <div className="mt-8 overflow-hidden border border-[#161412]/12 bg-[#FBF7F0]">
              {HOURS_ROWS.map((row) => (
                <div key={row.day} className="flex items-center justify-between gap-4 border-b border-[#161412]/10 px-5 py-4 last:border-b-0">
                  <p className="text-sm font-semibold tracking-[0.04em]">{row.day}</p>
                  <p className="text-right text-sm text-[#4A433C]">{row.time}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="cutz-consult" className="bg-[#F4EFE6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4232A] uppercase">Call the shop</p>
              <h2 id="cutz-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Extreme Cutz, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A433C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Extreme Cutz
                Barbershop in Wauchula.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#161412]/10 bg-[#FBF7F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4232A] uppercase">Wauchula, FL · Hardee County</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#4A433C]">{lead.serviceArea.join(" · ")}</p>
              {lead.principal ? (
                <p className="mt-3 text-sm leading-relaxed text-[#4A433C]">Barber and owner: {lead.principal}.</p>
              ) : null}
              {lead.hours ? <p className="mt-3 text-sm leading-relaxed text-[#4A433C]">{lead.hours}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#161412] text-[#F4EFE6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Extreme Cutz Barbershop</p>
            <p className="mt-2 text-sm text-[#F4EFE6]/65">Wauchula, FL · Barber-owned</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EFE6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop note" />
    </div>
  )
}

function BarberPoleMark() {
  return (
    <svg viewBox="0 0 160 320" className="h-full w-full" fill="none" aria-hidden>
      <rect x="52" y="28" width="56" height="264" rx="28" stroke="#E8C9A0" strokeWidth="1.4" opacity="0.35" />
      <path d="M58 70c18 10 26 10 44 0M58 118c18 10 26 10 44 0M58 166c18 10 26 10 44 0M58 214c18 10 26 10 44 0" stroke="#B4232A" strokeWidth="8" opacity="0.45" />
      <path d="M58 94c18 10 26 10 44 0M58 142c18 10 26 10 44 0M58 190c18 10 26 10 44 0M58 238c18 10 26 10 44 0" stroke="#F4EFE6" strokeWidth="8" opacity="0.18" />
      <rect x="46" y="18" width="68" height="16" rx="4" stroke="#E8C9A0" strokeWidth="1.3" opacity="0.4" />
      <rect x="46" y="286" width="68" height="16" rx="4" stroke="#E8C9A0" strokeWidth="1.3" opacity="0.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cut: (
      <>
        <circle cx="7" cy="7" r="2.4" />
        <circle cx="7" cy="17" r="2.4" />
        <path d="M9 8.5 20 18M9 15.5 20 6" />
      </>
    ),
    fade: (
      <>
        <path d="M5 18c2-8 5-12 7-12s5 4 7 12" />
        <path d="M8 14h8" />
      </>
    ),
    beard: (
      <>
        <path d="M8 8c0-2 1.8-4 4-4s4 2 4 4v3c0 4-1.8 8-4 8s-4-4-4-8V8Z" />
        <path d="M10 12h4" />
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
.cutz-page { color-scheme: light; }
.cutz-pole {
  background:
    radial-gradient(circle at 82% 18%, rgba(180,35,42,0.22), transparent 26%),
    repeating-linear-gradient(135deg, rgba(180,35,42,0.08) 0 10px, rgba(244,239,230,0.04) 10px 20px, transparent 20px 34px),
    linear-gradient(180deg, #161412 0%, #221E1A 100%);
}
.cutz-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
