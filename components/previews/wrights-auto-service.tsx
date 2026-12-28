"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "wright-page"
const HOURS_NOTE = "Open weekdays — call (608) 273-3656 to confirm today's hours and schedule service."

const THEME: ConsultTheme = {
  ink: "#1A1A1C",
  paper: "#E8E6E1",
  accent: "#B4232C",
  muted: "#4A4A4E",
  surface: "#F4F2ED",
  field: "#E8E6E1",
  displayClass: display,
}

const CATEGORIES = [
  { id: "maint", label: "Maintenance & Brakes" },
  { id: "diag", label: "Diagnostics & Electrical" },
  { id: "battery", label: "Battery & Inspection" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Auto maintenance": {
    category: "maint",
    icon: "maint",
    note: "Auto maintenance at Wright's Auto Service on Fish Hatchery Road.",
  },
  "Brake service": {
    category: "maint",
    icon: "brake",
    note: "Brake service from the Madison shop.",
  },
  "Check engine light diagnosis": {
    category: "diag",
    icon: "engine",
    note: "Check engine light diagnosis.",
  },
  "Electrical repair": {
    category: "diag",
    icon: "electric",
    note: "Electrical repair at Wright's Auto Service.",
  },
  "Battery service": {
    category: "battery",
    icon: "battery",
    note: "Battery service. Call the shop to confirm today's hours and schedule service.",
  },
}

type IconName = "maint" | "brake" | "engine" | "electric" | "battery"

export function WrightsAutoServicePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("maint")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const tel = toTelHref(lead.phone)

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
        ...(SERVICE_META[name] ?? { category: "maint" as const, icon: "maint" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8E6E1] text-[#1A1A1C] selection:bg-[#B4232C]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B4232C]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1A1C" foreground="#E8E6E1" accent="#D4A017" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-white/10 bg-[#1A1A1C]/94 shadow-[0_12px_40px_rgba(10,10,12,0.32)] backdrop-blur-md" : "border-white/10 bg-[#1A1A1C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E8E6E1] sm:text-[1.3rem]`}>
              Wright&apos;s Auto
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#D4A017] uppercase">Service · Madison</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8E6E1]/78 lg:flex" aria-label="Preview sections">
            <a href="#bays" className="transition-colors hover:text-[#D4A017]">
              The bays
            </a>
            <a href="#family" className="transition-colors hover:text-[#D4A017]">
              Family shop
            </a>
            <a href="#contact" className="transition-colors hover:text-[#D4A017]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#D4A017]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8E6E1] uppercase transition hover:border-[#D4A017] hover:bg-[#D4A017]/10"
            >
              Preview form
            </button>
            <a
              href={tel}
              className="hidden min-h-11 items-center bg-[#B4232C] px-3.5 text-[13px] font-semibold text-[#F4F2ED] transition hover:bg-[#C42E38] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1A1C] text-[#E8E6E1]">
          <div className="wright-metal pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <GaugeCluster />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#D4A017] uppercase">
              Auto repair · Madison, WI · Family owned for more than 50 years
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
              Wright&apos;s Auto
              <span className="mt-2 block italic text-[#C8CCD0]">Service.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#E8E6E1]/78">{lead.tagline}</p>
            {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#E8E6E1]/68">{lead.established}</p> : null}
            <p className="pv-hero-in pv-hero-in-4 mt-3 max-w-xl text-sm leading-relaxed text-[#E8E6E1]/68">{HOURS_NOTE}</p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={tel}
                className="inline-flex min-h-14 items-center justify-center bg-[#B4232C] px-6 text-base font-semibold text-[#F4F2ED] transition hover:-translate-y-0.5 hover:bg-[#C42E38]"
              >
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#E8E6E1]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#D4A017] hover:text-[#D4A017]"
              >
                Preview demo form
              </button>
            </div>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1A1C]/85 px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E8E6E1]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="bays" aria-labelledby="wright-bays" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4232C] uppercase">The bays</p>
              <h2 id="wright-bays" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Maintenance, diagnostics, and battery service in Madison.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`wright-tab-${tab.id}`}
                    aria-controls="wright-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1A1A1C] text-[#E8E6E1]" : "border border-[#1A1A1C]/15 bg-[#F4F2ED] hover:border-[#B4232C]/40"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            {category === "battery" ? (
              <Reveal className="mt-6 border border-[#D4A017]/35 bg-[#F4F2ED] p-5 text-sm leading-relaxed text-[#4A4A4E]">
                {HOURS_NOTE}
              </Reveal>
            ) : null}
            <div
              id="wright-panel"
              role="tabpanel"
              aria-labelledby={`wright-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length <= 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#1A1A1C]/10 bg-[#F4F2ED] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#B4232C]/45"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#D4A017]/45 text-[#B4232C]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4A4E]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="family" aria-labelledby="wright-family" className="scroll-mt-24 bg-[#1A1A1C] text-[#E8E6E1]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4A017] uppercase">Family shop</p>
              <h2 id="wright-family" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Second-generation shop led by Tom Wright.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E8E6E1]/72">
                Family owned for more than 50 years. Tom Wright took over from his father, Stan Wright.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/10 bg-[#242428] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>50+ years</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E6E1]/72">Family owned for more than 50 years.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#242428] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Tom Wright</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E6E1]/72">
                  Second-generation family shop led by Tom Wright, succeeding his father, Stan Wright.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="wright-consult" className="bg-[#D5D2CB]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4232C] uppercase">Request</p>
              <h2 id="wright-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4A4E]">
                This preview form does not send a request to a server. {HOURS_NOTE}
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="wright-contact" className="scroll-mt-24 border-t border-[#1A1A1C]/10 bg-[#F4F2ED]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4232C] uppercase">Madison, WI</p>
              <h2 id="wright-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Fish Hatchery Road.
              </h2>
              <p className="mt-4 text-base text-[#4A4A4E]">{HOURS_NOTE}</p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A1A1C]/10 bg-[#E8E6E1] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B4232C] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-3 text-sm text-[#4A4A4E]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1A1C]/10 bg-[#1A1A1C] p-6 text-[#E8E6E1]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4A017] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#D4A017]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1A1C] text-[#E8E6E1]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Wright&apos;s Auto Service</p>
            <p className="mt-2 text-sm text-[#E8E6E1]/65">Madison, WI · Family owned for more than 50 years</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8E6E1]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Auto shop preview note" />
    </div>
  )
}

function GaugeCluster() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="78" cy="120" r="46" stroke="#C8CCD0" strokeWidth="1.3" opacity="0.4" />
      <circle cx="162" cy="120" r="46" stroke="#C8CCD0" strokeWidth="1.3" opacity="0.4" />
      <path d="M78 120 98 92" stroke="#B4232C" strokeWidth="1.5" opacity="0.7" />
      <path d="M162 120 148 96" stroke="#D4A017" strokeWidth="1.5" opacity="0.7" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    maint: <path d="M8 16h8M10 16V9h4v7M12 9V6" />,
    brake: <path d="M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 3v4l3 2" />,
    engine: <path d="M7 10h10v7H7zM9 10V8h6v2M12 13v2" />,
    electric: <path d="M13 4 7 13h5l-1 7 6-9h-5l1-7Z" />,
    battery: <path d="M6 9h12v9H6zM9 9V7h2v2M13 9V7h2v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.wright-page { color-scheme: light; }
.wright-metal {
  background:
    radial-gradient(circle at 82% 14%, rgba(180,35,44,0.2), transparent 28%),
    radial-gradient(circle at 12% 80%, rgba(212,160,23,0.14), transparent 32%),
    repeating-linear-gradient(90deg, rgba(200,204,208,0.05) 0 1px, transparent 1px 10px),
    linear-gradient(180deg, #1A1A1C 0%, #141416 100%);
}
`
