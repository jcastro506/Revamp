"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "rrc-page"
const TEL = "tel:+15635473799"
const HOURS_LINE = "Call for hours"

const THEME: ConsultTheme = {
  ink: "#161310",
  paper: "#EDE6D8",
  accent: "#C45C28",
  muted: "#4E463C",
  surface: "#F7F1E6",
  field: "#EDE6D8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "repair", label: "Repair" },
  { id: "care", label: "Maintenance" },
  { id: "detail", label: "Detailing" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Auto repair": {
    category: "repair",
    icon: "wrench",
    note: "Auto repair at Rick's Repair of Cresco.",
  },
  "Vehicle maintenance": {
    category: "care",
    icon: "maintain",
    note: "Vehicle maintenance at the Cresco shop.",
  },
  "Oil changes": {
    category: "care",
    icon: "oil",
    note: "Oil changes at Rick's Repair of Cresco.",
  },
  "Vehicle diagnostics": {
    category: "repair",
    icon: "diag",
    note: "Vehicle diagnostics at the shop on 2nd St W.",
  },
  "Car detailing": {
    category: "detail",
    icon: "detail",
    note: "Car detailing at the same Cresco shop as the repair work.",
  },
}

type IconName = "wrench" | "maintain" | "oil" | "diag" | "detail"

export function RicksRepairOfCrescoPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "repair" as const, icon: "wrench" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EDE6D8] text-[#161310] selection:bg-[#C45C28]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C45C28]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#161310" foreground="#EDE6D8" accent="#C45C28" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C45C28]/25 bg-[#161310]/94 shadow-[0_12px_40px_rgba(8,8,8,0.3)] backdrop-blur-md" : "border-white/10 bg-[#161310]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#EDE6D8] sm:text-[1.3rem]`}>
              Rick&apos;s Repair
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C45C28] uppercase">of Cresco · Cresco, IA</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EDE6D8]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#C45C28]">
              Work
            </a>
            <a href="#shop" className="transition-colors hover:text-[#C45C28]">
              The shop
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C45C28]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C45C28]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C45C28]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EDE6D8] uppercase transition hover:border-[#C45C28] hover:bg-[#C45C28]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C45C28] px-3.5 text-[13px] font-semibold tracking-tight text-[#161310] transition hover:bg-[#D46C38] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#161310] text-[#EDE6D8]">
          <div className="rrc-bay pointer-events-none absolute inset-0" aria-hidden />
          <div className="rrc-grain pointer-events-none absolute inset-0" aria-hidden />
          <div className="rrc-doors pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-6 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <BayMark />
          </div>

          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-24 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C45C28] uppercase">
                Auto repair · Cresco, IA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Repair and detailing
                <span className="mt-2 block italic text-[#E8B089]">at the same shop.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EDE6D8]/78">
                Rick&apos;s Repair of Cresco is an auto repair, maintenance and detailing shop owned by Tony and Jessica
                Wall at 130 2nd St W. The shop accepts Cresco Chamber Dollars.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C45C28] px-6 text-base font-semibold tracking-tight text-[#161310] transition hover:-translate-y-0.5 hover:bg-[#D46C38]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EDE6D8]/30 px-6 text-base font-semibold tracking-tight text-[#EDE6D8] transition hover:-translate-y-0.5 hover:border-[#C45C28] hover:text-[#C45C28]"
                >
                  Preview demo form
                </button>
              </div>
            </div>

            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C45C28]/35 bg-[#221C18]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C45C28]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C45C28] uppercase">2nd St W</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>130 2nd St W</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDE6D8]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDE6D8]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C45C28]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EDE6D8]/55 uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">{HOURS_LINE}</dd>
                </div>
              </dl>
            </aside>
          </div>

          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#161310] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EDE6D8]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="rrc-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3E18] uppercase">Shop work</p>
              <h2 id="rrc-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Repair, maintenance, diagnostics, and detailing.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4E463C]">
                Filter the verified list. Rick&apos;s Repair of Cresco offers auto repair and car detailing at the same
                shop.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop work categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`rrc-tab-${tab.id}`}
                    aria-controls="rrc-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#161310] text-[#EDE6D8]" : "border border-[#161310]/15 bg-[#F7F1E6] hover:border-[#C45C28]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="rrc-panel" role="tabpanel" aria-labelledby={`rrc-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#161310]/10 bg-[#F7F1E6] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C45C28]/55"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C45C28]/35 bg-[#EDE6D8] text-[#8A3E18] transition group-hover:bg-[#161310] group-hover:text-[#C45C28]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E463C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="rrc-shop" className="scroll-mt-24 bg-[#161310] text-[#EDE6D8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C28] uppercase">The shop</p>
              <h2 id="rrc-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Owned by Tony and Jessica Wall.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#EDE6D8]/78">
                Rick&apos;s Repair of Cresco handles auto repair, vehicle maintenance and car detailing in Cresco. The
                shop accepts Cresco Chamber Dollars.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/12 bg-[#221C18] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C45C28] uppercase">Owners</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Tony and Jessica Wall</p>
                <p className="mt-3 text-sm leading-relaxed text-[#EDE6D8]/78">Owners of Rick&apos;s Repair of Cresco.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#221C18] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C45C28] uppercase">Local payment</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Cresco Chamber Dollars</p>
                <p className="mt-3 text-sm leading-relaxed text-[#EDE6D8]/78">The shop accepts Cresco Chamber Dollars.</p>
              </Reveal>
            </div>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C45C28] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section id="hours" aria-labelledby="rrc-hours" className="scroll-mt-24 bg-[#E0D2BC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <div className="border border-[#161310]/12 bg-[#F7F1E6] p-7 md:p-10">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3E18] uppercase">Hours</p>
                <h2 id="rrc-hours" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                  {HOURS_LINE}.
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4E463C]">
                  Call {lead.phone} for hours at Rick&apos;s Repair of Cresco, 130 2nd St W.
                </p>
                <a
                  href={TEL}
                  className="mt-7 inline-flex min-h-12 items-center whitespace-nowrap bg-[#161310] px-5 text-sm font-semibold text-[#EDE6D8] transition hover:bg-[#221C18]"
                >
                  Call {lead.phone}
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="rrc-consult" className="bg-[#EDE6D8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3E18] uppercase">Call the shop</p>
              <h2 id="rrc-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Rick&apos;s Repair, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4E463C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Rick&apos;s Repair of
                Cresco directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#161310] px-5 text-sm font-semibold text-[#EDE6D8]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="rrc-contact" className="scroll-mt-24 border-t border-[#161310]/10 bg-[#F7F1E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3E18] uppercase">Cresco, IA</p>
              <h2 id="rrc-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                130 2nd St W.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#161310]/10 bg-[#EDE6D8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A3E18] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4E463C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#161310]/10 bg-[#161310] p-6 text-[#EDE6D8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C45C28] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C45C28]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm leading-relaxed text-[#EDE6D8]/70">{HOURS_LINE}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#161310] text-[#EDE6D8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Rick&apos;s Repair of Cresco</p>
            <p className="mt-2 text-sm text-[#EDE6D8]/65">Cresco, IA · Auto repair and car detailing</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EDE6D8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop preview note" />
    </div>
  )
}

function BayMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C45C28]/28" fill="none" aria-hidden>
      <rect x="70" y="70" width="280" height="250" stroke="currentColor" strokeWidth="1.6" />
      <path d="M70 120h280M70 170h280M70 220h280M70 270h280" stroke="currentColor" strokeWidth="1.1" />
      <path d="M210 70v250" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="196" cy="196" r="6" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="224" cy="196" r="6" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    wrench: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
    maintain: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 4v2.2M12 17.8V20M4 12h2.2M17.8 12H20M6.3 6.3l1.6 1.6M16.1 16.1l1.6 1.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6" />
      </>
    ),
    oil: (
      <>
        <path d="M8 10h8l1 10H7l1-10Z" />
        <path d="M10 10V7h4v3" />
        <path d="M12 4v3" />
      </>
    ),
    diag: (
      <>
        <rect x="4" y="5" width="16" height="12" rx="1.2" />
        <path d="M8 17v2h8v-2" />
        <path d="M8 11h3l1.5-3 2 6 1.5-3H16" />
      </>
    ),
    detail: (
      <>
        <path d="M5 16c2-6 4-9 7-9s5 3 7 9" />
        <path d="M4 18h16" />
        <path d="M9 10.5c.8-1.4 1.8-2 3-2" />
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
.rrc-page { color-scheme: light; }
.rrc-bay {
  background:
    radial-gradient(circle at 78% 14%, rgba(196,92,40,0.24), transparent 28%),
    radial-gradient(circle at 16% 86%, rgba(90,80,70,0.2), transparent 32%),
    linear-gradient(180deg, #161310 0%, #100E0C 100%);
}
.rrc-doors {
  background-image: repeating-linear-gradient(180deg, rgba(237,230,216,0.035) 0 1px, transparent 1px 28px);
}
.rrc-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
