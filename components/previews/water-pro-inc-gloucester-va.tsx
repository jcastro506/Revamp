"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "water-pro-page"
const TEL = "tel:+18046937294"

const THEME: ConsultTheme = {
  ink: "#0E2A32",
  paper: "#E7F1F2",
  accent: "#1F7A86",
  muted: "#345860",
  surface: "#F4FBFC",
  field: "#E7F1F2",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All water work" },
  { id: "treat", label: "Treatment" },
  { id: "well", label: "Wells & plumbing" },
  { id: "urgent", label: "After hours" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]
type IconName = "filter" | "flask" | "well" | "pipe" | "building" | "moon"

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Water filtration systems": {
    category: "treat",
    icon: "filter",
    note: "Water filtration systems from Water Pro Inc. in Gloucester.",
  },
  "Free water analysis": {
    category: "treat",
    icon: "flask",
    note: "Free water analysis from the Gloucester water treatment company.",
  },
  "Well repairs": {
    category: "well",
    icon: "well",
    note: "Well repairs across the Middle Peninsula, Hampton Roads, Northern Neck and Richmond.",
  },
  "Residential plumbing": {
    category: "well",
    icon: "pipe",
    note: "Residential plumbing from Water Pro Inc.",
  },
  "Commercial water treatment": {
    category: "treat",
    icon: "building",
    note: "Commercial water treatment with customized water treatment solutions.",
  },
  "Emergency after-hours service": {
    category: "urgent",
    icon: "moon",
    note: "Emergency after-hours service from the Gloucester shop.",
  },
}

const HOURS_ROWS = [
  { day: "Monday–Friday", time: "8:00 AM–4:00 PM" },
  { day: "Saturday–Sunday", time: "Closed" },
] as const

export function WaterProIncGloucesterVaPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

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
        ...(SERVICE_META[name] ?? { category: "treat" as const, icon: "filter" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E7F1F2] text-[#0E2A32] selection:bg-[#1F7A86]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#1F7A86]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyTel phone={lead.phone} name={lead.businessName} />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#1F7A86]/25 bg-[#0E2A32]/94 shadow-[0_12px_40px_rgba(8,24,28,0.3)] backdrop-blur-md"
            : "border-white/10 bg-[#0E2A32]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E7F1F2] sm:text-[1.35rem]`}>
              Water Pro Inc.
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#7EC8CE] uppercase">Water · Wells · Gloucester</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E7F1F2]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#7EC8CE]">
              Services
            </a>
            <a href="#hours" className="transition-colors hover:text-[#7EC8CE]">
              Hours
            </a>
            <a href="#area" className="transition-colors hover:text-[#7EC8CE]">
              Virginia
            </a>
            <a href="#contact" className="transition-colors hover:text-[#7EC8CE]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1F7A86]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E7F1F2] uppercase transition hover:border-[#7EC8CE] hover:bg-[#1F7A86]/10 sm:px-3.5 sm:text-[12px]"
            >
              Consult
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#1F7A86] px-3.5 text-[13px] font-semibold tracking-tight text-[#F4FBFC] transition hover:bg-[#2A8E9A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#0E2A32] text-[#E7F1F2]">
          <div className="wp-tide pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-12 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block"
            aria-hidden
          >
            <DropMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-28 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#7EC8CE] uppercase">
                Water treatment, wells &amp; plumbing · Gloucester, VA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8.4vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Clearer water,
                <span className="mt-2 block italic text-[#B7E0E2]">from Gloucester since 2001.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#E7F1F2]/78">
                Water Pro Inc. is a veteran-owned, locally operated water treatment company founded in Gloucester in 2001.
                {lead.principal ? ` ${lead.principal} is the current owner.` : ""} Customized water treatment solutions
                serve the Middle Peninsula, Hampton Roads, Northern Neck and Richmond.
              </p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-lg text-sm leading-relaxed text-[#E7F1F2]/68">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#1F7A86] px-6 text-base font-semibold tracking-tight text-[#F4FBFC] transition hover:-translate-y-0.5 hover:bg-[#2A8E9A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E7F1F2]/30 px-6 text-base font-semibold tracking-tight text-[#E7F1F2] transition hover:-translate-y-0.5 hover:border-[#7EC8CE] hover:text-[#7EC8CE]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#1F7A86]/35 bg-[#143840]/86 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#1F7A86]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#7EC8CE] uppercase">Established</p>
              <p className={`${display} mt-3 text-5xl tracking-[-0.05em]`}>{lead.established ?? "2001"}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E7F1F2]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E7F1F2]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#7EC8CE]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#E7F1F2]/55 uppercase">Owner</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#0E2A32] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E7F1F2]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" aria-labelledby="wp-hours" className="scroll-mt-24 bg-[#1F7A86] text-[#F4FBFC]">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4FBFC]/75 uppercase">Hours</p>
                <h2 id="wp-hours" className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>
                  {lead.hours}
                </h2>
              </Reveal>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {HOURS_ROWS.map((row, index) => (
                  <Reveal key={row.day} delay={reduced ? 0 : index * 60} as="li" className="border border-[#F4FBFC]/20 bg-[#0E2A32]/20 px-5 py-4">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase">{row.day}</p>
                    <p className={`${display} mt-2 text-2xl leading-snug`}>{row.time}</p>
                  </Reveal>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-[#F4FBFC]/80">Emergency after-hours service is also listed.</p>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="wp-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F7A86] uppercase">The work</p>
              <h2 id="wp-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Filtration, wells, plumbing, and after-hours service.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#345860]">
                Filter the published services from Water Pro Inc. in Gloucester.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Water service groups">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`wp-tab-${tab.id}`}
                    aria-controls="wp-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#0E2A32] text-[#E7F1F2]"
                        : "border border-[#0E2A32]/15 bg-[#F4FBFC] text-[#0E2A32] hover:border-[#1F7A86] hover:text-[#1F7A86]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="wp-panel" role="tabpanel" aria-labelledby={`wp-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#0E2A32]/10 bg-[#F4FBFC] p-5 shadow-[0_10px_30px_rgba(14,42,50,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#1F7A86]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#1F7A86]/40 bg-[#E7F1F2] text-[#1F7A86] transition group-hover:bg-[#0E2A32] group-hover:text-[#7EC8CE]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#1F7A86] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#345860]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="area" aria-labelledby="wp-area" className="scroll-mt-24 bg-[#0E2A32] text-[#E7F1F2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7EC8CE] uppercase">Service area</p>
              <h2 id="wp-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Gloucester and Virginia communities on the published list.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E7F1F2]/75">
                Veteran owned and locally operated, serving Virginia since 2001.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {lead.serviceArea.map((place, index) => (
                <Reveal
                  key={place}
                  delay={reduced ? 0 : index * 60}
                  as="li"
                  className="border border-white/10 bg-[#143840] px-4 py-5 text-sm font-semibold tracking-tight"
                >
                  {place}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="wp-consult" className="bg-[#E7F1F2]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F7A86] uppercase">Call the shop</p>
              <h2 id="wp-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Water Pro, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#345860]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Water Pro Inc. Free water
                analysis is listed among the Gloucester services.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#0E2A32] px-5 text-sm font-semibold text-[#E7F1F2]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#0E2A32]/20 px-5 text-sm font-semibold"
                >
                  Open consultation drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="wp-contact" className="scroll-mt-24 border-t border-[#0E2A32]/10 bg-[#F4FBFC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F7A86] uppercase">Gloucester, VA</p>
              <h2 id="wp-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                John Clayton Memorial Hwy
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#0E2A32]/10 bg-[#E7F1F2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1F7A86] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#0E2A32]/10 bg-[#0E2A32] p-6 text-[#E7F1F2]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7EC8CE] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#7EC8CE]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-3 text-sm text-[#E7F1F2]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#0E2A32]/10 bg-[#E7F1F2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1F7A86] uppercase">Owner</p>
                  <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{lead.principal ?? "Water Pro Inc."}</p>
                  <p className="mt-3 text-sm text-[#345860]">Veteran owned and locally operated</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0E2A32] text-[#E7F1F2]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Water Pro Inc.</p>
            <p className="mt-2 text-sm text-[#E7F1F2]/65">
              Gloucester, VA · Serving Virginia since {lead.established ?? "2001"}
              {lead.principal ? ` · ${lead.principal}` : ""}
            </p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E7F1F2]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Water preview note" />
    </div>
  )
}

function StickyTel({ phone, name }: { phone: string; name: string }) {
  return (
    <a
      href={TEL}
      className="fixed inset-x-0 bottom-0 z-50 flex min-h-16 items-center justify-between gap-4 px-5 md:hidden"
      style={{
        backgroundColor: "#0E2A32",
        color: "#E7F1F2",
        boxShadow: "inset 0 3px 0 0 #1F7A86",
        paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
      }}
      aria-label={`Call ${name} at ${phone}`}
    >
      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">Tap to call</span>
      <span className="text-lg leading-none font-semibold tracking-tight whitespace-nowrap">{phone}</span>
    </a>
  )
}

function DropMark() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" fill="none" aria-hidden>
      <path d="M130 42c38 52 62 82 62 112a62 62 0 1 1-124 0c0-30 24-60 62-112Z" stroke="#7EC8CE" strokeWidth="1.5" opacity="0.45" />
      <path d="M130 92c22 30 36 48 36 66a36 36 0 1 1-72 0c0-18 14-36 36-66Z" stroke="#1F7A86" strokeWidth="1.2" opacity="0.4" />
      <path d="M78 214c18-10 34-10 52 0s34 10 52 0" stroke="#B7E0E2" strokeWidth="1.2" opacity="0.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    filter: <path d="M5 6h14l-5 7v5l-4 2v-7L5 6Z" />,
    flask: <path d="M10 4h4v5l5 9H5l5-9V4ZM8 16h8" />,
    well: <path d="M12 4v4M8 8h8l2 12H6L8 8ZM9 14h6" />,
    pipe: <path d="M4 10h8v4H4zM12 8h4v8h-4M16 10h4v4h-4" />,
    building: <path d="M5 20V8l7-4 7 4v12H5ZM9 12h2M13 12h2M9 16h2M13 16h2" />,
    moon: <path d="M15 5a7 7 0 1 0 4 12 6 6 0 0 1-4-12Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.water-pro-page { color-scheme: light; }
.wp-tide {
  background:
    radial-gradient(circle at 80% 8%, rgba(126,200,206,0.22), transparent 32%),
    radial-gradient(circle at 14% 88%, rgba(31,122,134,0.2), transparent 28%),
    repeating-linear-gradient(180deg, rgba(183,224,226,0.05) 0 1px, transparent 1px 26px),
    linear-gradient(180deg, #0E2A32 0%, #143840 100%);
}
`
