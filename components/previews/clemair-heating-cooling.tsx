"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "clemair-page"

const THEME: ConsultTheme = {
  ink: "#1A2834",
  paper: "#F4F8FA",
  accent: "#C4783A",
  muted: "#3E5160",
  surface: "#FFFFFF",
  field: "#E8EEF2",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All climate work" },
  { id: "heating", label: "Heating" },
  { id: "cooling", label: "Cooling" },
  { id: "maintenance", label: "Maintenance" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]
type ClimateId = Exclude<CategoryId, "all">

const SERVICE_META: Record<string, { categories: ClimateId[]; icon: IconName }> = {
  "New HVAC system installations and replacements": { categories: ["heating", "cooling"], icon: "install" },
  "Heating and air conditioning repair (all makes and models)": { categories: ["heating", "cooling"], icon: "repair" },
  "Preventative HVAC maintenance": { categories: ["maintenance"], icon: "maintain" },
  "System troubleshooting and diagnostics": { categories: ["maintenance", "heating", "cooling"], icon: "diag" },
  "Residential and new-construction HVAC": { categories: ["heating", "cooling"], icon: "home" },
  "High-efficiency heating and cooling equipment sales": { categories: ["heating", "cooling"], icon: "equip" },
}

type IconName = "install" | "repair" | "maintain" | "diag" | "home" | "equip"

export function ClemAirHeatingCoolingPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)
  const extra = lead.extraPhones?.[0]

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
        ...(SERVICE_META[name] ?? { categories: ["maintenance"] as ClimateId[], icon: "diag" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.categories.includes(category))
  const license = lead.differentiators.find((point) => point.includes("License")) ?? "MD HVAC Master License #16289, fully insured"

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F8FA] text-[#1A2834] selection:bg-[#C4783A]/25 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4783A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1A2834" foreground="#F4F8FA" accent="#C4783A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4783A]/25 bg-[#1A2834]/94 shadow-[0_12px_40px_rgba(16,28,40,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1A2834]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F4F8FA] sm:text-[1.35rem]`}>ClemAIR</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4783A] uppercase">Heating & Cooling · New Market</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4F8FA]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4783A]">
              Services
            </a>
            <a href="#climate" className="transition-colors hover:text-[#C4783A]">
              Climate
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4783A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4783A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4F8FA] uppercase transition hover:border-[#C4783A] hover:bg-[#C4783A]/10"
            >
              Consult
            </button>
            <a
              href={tel}
              className="hidden min-h-11 items-center bg-[#C4783A] px-3.5 text-[13px] font-semibold tracking-tight text-[#1A2834] transition hover:bg-[#D48A4C] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2834] text-[#F4F8FA]">
          <div className="clemair-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden />
          <div className="clemair-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-12 -right-10 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <ClimateMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4783A] uppercase">
                HVAC contractor · New Market, MD
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,9vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Heating and cooling,
                <span className="mt-1 block italic text-[#E8C4A4]">set with precision.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4F8FA]/78">
                {lead.legalName} is a veteran- and family-owned HVAC contractor serving New Market and Frederick County.
                {lead.principal ? ` ${lead.principal} leads the work.` : ""} Over 25 years of residential and new-construction experience.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={tel}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4783A] px-6 text-base font-semibold tracking-tight text-[#1A2834] transition hover:-translate-y-0.5 hover:bg-[#D48A4C]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4F8FA]/30 px-6 text-base font-semibold tracking-tight text-[#F4F8FA] transition hover:-translate-y-0.5 hover:border-[#C4783A] hover:text-[#C4783A]"
                >
                  Prepare a service note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 relative border border-[#C4783A]/35 bg-[#243646]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4783A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4783A] uppercase">Maryland license</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{license}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4F8FA]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4F8FA]/55 uppercase">Main phone</dt>
                  <dd className="mt-1">
                    <a href={tel} className="text-lg font-semibold tracking-tight hover:text-[#C4783A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {extra ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F4F8FA]/55 uppercase">{extra.label}</dt>
                    <dd className="mt-1">
                      <a href={toTelHref(extra.phone)} className="text-lg font-semibold tracking-tight hover:text-[#C4783A]">
                        {extra.phone}
                      </a>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A2834] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F4F8FA]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="clemair-services" className="relative">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4783A] uppercase">The work</p>
              <h2 id="clemair-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Heating, cooling, and maintenance.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E5160]">
                Filter by climate. Every service listed here is taken from ClemAIR Heating & Cooling, LLC’s published work.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Climate service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`clemair-tab-${tab.id}`}
                    aria-controls="clemair-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1A2834] text-[#F4F8FA]"
                        : "border border-[#1A2834]/15 bg-white text-[#1A2834] hover:border-[#C4783A] hover:text-[#C4783A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="clemair-panel" role="tabpanel" aria-labelledby={`clemair-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A2834]/10 bg-white p-5 shadow-[0_10px_30px_rgba(26,40,52,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C4783A]/70 hover:shadow-[0_18px_40px_rgba(26,40,52,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4783A]/40 bg-[#E8EEF2] text-[#C4783A] transition group-hover:bg-[#1A2834] group-hover:text-[#C4783A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C4783A] uppercase">
                      {service.categories.map((id) => CATEGORIES.find((tab) => tab.id === id)?.label).filter(Boolean).join(" · ")}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="climate" aria-labelledby="clemair-climate" className="bg-[#1A2834] text-[#F4F8FA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4783A] uppercase">Warranties on the record</p>
              <h2 id="clemair-climate" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                New systems and repairs, with published labor coverage.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/10 bg-[#243646] p-6">
                <p className={`${display} text-4xl tracking-[-0.04em] text-[#C4783A]`}>2-year</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4F8FA]/78">Labor warranty on new systems.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#243646] p-6">
                <p className={`${display} text-4xl tracking-[-0.04em] text-[#C4783A]`}>90-day</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4F8FA]/78">Repair warranty.</p>
              </Reveal>
            </div>
            <Reveal className="mt-8">
              <p className="max-w-2xl text-sm leading-relaxed text-[#F4F8FA]/70">
                Serving {lead.serviceArea.join(" and ")}. High-efficiency heating and cooling equipment sales sit alongside repair, diagnostics, and preventative maintenance.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="clemair-consult" className="bg-[#F4F8FA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4783A] uppercase">Request</p>
              <h2 id="clemair-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call ClemAIR, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E5160]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with ClemAIR Heating & Cooling, LLC directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-12 items-center justify-center bg-[#1A2834] px-5 text-sm font-semibold text-[#F4F8FA]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-[#1A2834]/20 px-5 text-sm font-semibold">
                  Open request drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="clemair-contact" className="border-t border-[#1A2834]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4783A] uppercase">New Market, MD</p>
              <h2 id="clemair-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Visit, call, or write.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1A2834]/10 bg-[#E8EEF2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4783A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E5160]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A2834]/10 bg-[#1A2834] p-6 text-[#F4F8FA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4783A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4783A]">
                    {lead.phone}
                  </a>
                  {extra ? (
                    <>
                      <a href={toTelHref(extra.phone)} className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold tracking-tight hover:text-[#C4783A]">
                        {extra.phone}
                      </a>
                      <p className="mt-1 text-sm text-[#F4F8FA]/65">{extra.label}</p>
                    </>
                  ) : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1A2834]/10 bg-[#E8EEF2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4783A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all text-base underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2834] text-[#F4F8FA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>ClemAIR Heating & Cooling, LLC</p>
            <p className="mt-2 text-sm text-[#F4F8FA]/65">New Market, MD · Veteran- and family-owned</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F8FA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="HVAC request" />
    </div>
  )
}

function ClimateMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4783A]/28" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="168" stroke="currentColor" strokeWidth="1" />
      <circle cx="210" cy="210" r="108" stroke="currentColor" strokeWidth="1" />
      <path d="M210 70v48M210 302v48M70 210h48M302 210h48" stroke="currentColor" strokeWidth="1.4" />
      <path d="M168 168c18-28 66-28 84 0" stroke="currentColor" strokeWidth="2" />
      <path d="M168 252c18 28 66 28 84 0" stroke="currentColor" strokeWidth="2" />
      <circle cx="210" cy="210" r="18" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    install: (
      <>
        <rect x="6" y="5" width="12" height="14" rx="1.5" />
        <path d="M9 9h6M9 13h6" />
      </>
    ),
    repair: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
    maintain: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    diag: <path d="M4 12h4l2-5 3 10 2-5h5" />,
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    equip: (
      <>
        <rect x="5" y="7" width="14" height="10" rx="1.5" />
        <path d="M8 17v2M16 17v2" />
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
.clemair-page { color-scheme: light; }
.clemair-grid {
  background-image:
    radial-gradient(circle at 78% 18%, rgba(196,120,58,0.16), transparent 28%),
    linear-gradient(rgba(196,120,58,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,120,58,0.08) 1px, transparent 1px);
  background-size: auto, 42px 42px, 42px 42px;
}
.clemair-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
