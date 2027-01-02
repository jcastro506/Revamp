"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "hm-mech-page"
const TEL = "tel:+13036649865"

const THEME: ConsultTheme = {
  ink: "#12181C",
  paper: "#E8EEF1",
  accent: "#C45A2A",
  muted: "#3E5160",
  surface: "#F4F7F8",
  field: "#E8EEF1",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All shop work" },
  { id: "climate", label: "Heating & cooling" },
  { id: "water", label: "Water & air" },
  { id: "shop", label: "Shop & emergency" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]
type IconName = "heat" | "cool" | "tank" | "boiler" | "fridge" | "air" | "metal" | "alert"

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  Heating: {
    category: "climate",
    icon: "heat",
    note: "Heating service from H&M Mechanical, LLC in Lafayette.",
  },
  "Air conditioning": {
    category: "climate",
    icon: "cool",
    note: "Air conditioning from H&M Mechanical, LLC in Lafayette.",
  },
  "Water heaters": {
    category: "water",
    icon: "tank",
    note: "Water heater work listed among the Lafayette shop services.",
  },
  Boilers: {
    category: "climate",
    icon: "boiler",
    note: "Boiler service from the Lafayette heating and cooling company.",
  },
  Refrigeration: {
    category: "climate",
    icon: "fridge",
    note: "Refrigeration alongside heating and cooling in Boulder County.",
  },
  "Indoor air quality": {
    category: "water",
    icon: "air",
    note: "Indoor air quality work from H&M Mechanical, LLC.",
  },
  "Sheet metal fabrication": {
    category: "shop",
    icon: "metal",
    note: "Sheet metal fabrication in the company’s fully equipped sheet metal shop.",
  },
  "Emergency service": {
    category: "shop",
    icon: "alert",
    note: "Emergency service from the Lafayette heating, cooling and refrigeration company.",
  },
}

export function HMMechanicalLlcLafayetteCoPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "climate" as const, icon: "heat" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8EEF1] text-[#12181C] selection:bg-[#C45A2A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C45A2A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyTel phone={lead.phone} name={lead.businessName} />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C45A2A]/25 bg-[#12181C]/94 shadow-[0_12px_40px_rgba(8,14,18,0.32)] backdrop-blur-md"
            : "border-white/10 bg-[#12181C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E8EEF1] sm:text-[1.35rem]`}>
              H&amp;M Mechanical
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E08A58] uppercase">Heating · Cooling · Lafayette</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8EEF1]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#E08A58]">
              Services
            </a>
            <a href="#shop" className="transition-colors hover:text-[#E08A58]">
              Sheet metal shop
            </a>
            <a href="#area" className="transition-colors hover:text-[#E08A58]">
              Boulder County
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E08A58]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C45A2A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8EEF1] uppercase transition hover:border-[#C45A2A] hover:bg-[#C45A2A]/10 sm:px-3.5 sm:text-[12px]"
            >
              Consult
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C45A2A] px-3.5 text-[13px] font-semibold tracking-tight text-[#F7F1EA] transition hover:bg-[#D46A3A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#12181C] text-[#E8EEF1]">
          <div className="hm-duct pointer-events-none absolute inset-0" aria-hidden />
          <div className="hm-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-10 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block"
            aria-hidden
          >
            <DuctMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-28 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E08A58] uppercase">
                Heating, cooling &amp; refrigeration · Lafayette, CO
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8.4vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Heat, cool, and fabricate
                <span className="mt-2 block italic text-[#9EC4D0]">from a Lafayette shop.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#E8EEF1]/78">
                H&amp;M Mechanical, LLC is a Lafayette heating, cooling and refrigeration company serving Boulder County,
                with NATE-certified technicians, a fully equipped sheet metal shop, and emergency service.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C45A2A] px-6 text-base font-semibold tracking-tight text-[#F7F1EA] transition hover:-translate-y-0.5 hover:bg-[#D46A3A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8EEF1]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E8EEF1]/30 px-6 text-base font-semibold tracking-tight text-[#E8EEF1] transition hover:-translate-y-0.5 hover:border-[#E08A58] hover:text-[#E08A58]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 relative border border-[#C45A2A]/35 bg-[#1B242A]/86 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C45A2A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E08A58] uppercase">Lafayette shop</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>108 E Emma Street</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF1]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF1]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#E08A58]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF1]/55 uppercase">Warranty</dt>
                  <dd className="mt-1 leading-relaxed">One-year parts and labor warranty on repairs</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#12181C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E8EEF1]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="hm-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A2A] uppercase">The work</p>
              <h2 id="hm-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Heating, cooling, refrigeration, and sheet metal.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E5160]">
                Filter the published services from H&amp;M Mechanical, LLC in Lafayette.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Mechanical service groups">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`hm-tab-${tab.id}`}
                    aria-controls="hm-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#12181C] text-[#E8EEF1]"
                        : "border border-[#12181C]/15 bg-[#F4F7F8] text-[#12181C] hover:border-[#C45A2A] hover:text-[#C45A2A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="hm-panel" role="tabpanel" aria-labelledby={`hm-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#12181C]/10 bg-[#F4F7F8] p-5 shadow-[0_10px_30px_rgba(18,24,28,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C45A2A]/70 hover:shadow-[0_18px_40px_rgba(18,24,28,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C45A2A]/40 bg-[#E8EEF1] text-[#C45A2A] transition group-hover:bg-[#12181C] group-hover:text-[#E08A58]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C45A2A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E5160]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="hm-shop" className="scroll-mt-24 bg-[#12181C] text-[#E8EEF1]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E08A58] uppercase">On Emma Street</p>
              <h2 id="hm-shop" className={`${display} mt-3 max-w-xl text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                A fully equipped sheet metal shop in Lafayette.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#E8EEF1]/75">
                Sheet metal fabrication sits alongside heating, cooling, refrigeration, boilers, water heaters, and indoor
                air quality. NATE-certified technicians handle the mechanical work. Repairs carry a one-year parts and
                labor warranty. Financing is available.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="grid gap-3">
              <article className="border border-white/10 bg-[#1B242A] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E08A58] uppercase">Technicians</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>NATE-certified technicians</p>
              </article>
              <article className="border border-white/10 bg-[#1B242A] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E08A58] uppercase">Repairs</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>One-year parts and labor warranty</p>
              </article>
              <article className="border border-white/10 bg-[#1B242A] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E08A58] uppercase">Payment</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Financing available</p>
              </article>
            </Reveal>
          </div>
        </section>

        <section id="area" aria-labelledby="hm-area" className="scroll-mt-24 bg-[#D5E0E4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A2A] uppercase">Service area</p>
              <h2 id="hm-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Lafayette and Boulder County.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {lead.serviceArea.map((place, index) => (
                <Reveal
                  key={place}
                  delay={reduced ? 0 : index * 60}
                  as="li"
                  className="border border-[#12181C]/10 bg-[#F4F7F8] px-4 py-5 text-sm font-semibold tracking-tight"
                >
                  {place}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="hm-consult" className="bg-[#E8EEF1]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A2A] uppercase">Call the shop</p>
              <h2 id="hm-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call H&amp;M Mechanical, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E5160]">
                This preview form does not send a request to a server. Call {lead.phone} to reach H&amp;M Mechanical, LLC
                in Lafayette. Emergency service is listed among the shop’s work.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#12181C] px-5 text-sm font-semibold text-[#E8EEF1]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#12181C]/20 px-5 text-sm font-semibold"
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

        <section id="contact" aria-labelledby="hm-contact" className="scroll-mt-24 border-t border-[#12181C]/10 bg-[#F4F7F8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A2A] uppercase">Lafayette, CO</p>
              <h2 id="hm-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                108 E Emma Street
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#12181C]/10 bg-[#E8EEF1] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C45A2A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E5160]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#12181C]/10 bg-[#12181C] p-6 text-[#E8EEF1]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E08A58] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E08A58]">
                    {lead.phone}
                  </a>
                  <p className="mt-3 text-sm text-[#E8EEF1]/70">Heating, cooling and refrigeration · Emergency service</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#12181C] text-[#E8EEF1]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>H&amp;M Mechanical, LLC</p>
            <p className="mt-2 text-sm text-[#E8EEF1]/65">Lafayette, CO · Boulder County</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8EEF1]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop preview note" />
    </div>
  )
}

function StickyTel({ phone, name }: { phone: string; name: string }) {
  return (
    <a
      href={TEL}
      className="fixed inset-x-0 bottom-0 z-50 flex min-h-16 items-center justify-between gap-4 px-5 md:hidden"
      style={{
        backgroundColor: "#12181C",
        color: "#E8EEF1",
        boxShadow: "inset 0 3px 0 0 #C45A2A",
        paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
      }}
      aria-label={`Call ${name} at ${phone}`}
    >
      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">Tap to call</span>
      <span className="text-lg leading-none font-semibold tracking-tight whitespace-nowrap">{phone}</span>
    </a>
  )
}

function DuctMark() {
  return (
    <svg viewBox="0 0 280 280" className="h-full w-full" fill="none" aria-hidden>
      <rect x="38" y="48" width="204" height="46" rx="4" stroke="#9EC4D0" strokeWidth="1.4" opacity="0.45" />
      <rect x="58" y="118" width="164" height="46" rx="4" stroke="#E08A58" strokeWidth="1.4" opacity="0.4" />
      <rect x="78" y="188" width="124" height="46" rx="4" stroke="#9EC4D0" strokeWidth="1.4" opacity="0.35" />
      <path d="M70 71h140M90 141h100M110 211h60" stroke="#E8EEF1" strokeWidth="1" opacity="0.2" />
      <circle cx="214" cy="71" r="6" stroke="#C45A2A" strokeWidth="1.3" opacity="0.55" />
      <circle cx="194" cy="141" r="6" stroke="#C45A2A" strokeWidth="1.3" opacity="0.45" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    heat: <path d="M12 4c2 3 2 5 0 8 3-1 5 1 5 4a5 5 0 1 1-10 0c0-3 2-5 5-6-2-3-2-5 0-6Z" />,
    cool: <path d="M12 4v16M6 8l12 8M18 8 6 16M8 5l4 3 4-3M8 19l4-3 4 3" />,
    tank: <path d="M8 6h8v14H8zM10 6V4h4v2M10 11h4" />,
    boiler: <path d="M7 8h10v11H7zM9 8V5h6v3M10 12h4M10 15h4" />,
    fridge: <path d="M7 4h10v16H7zM7 11h10M10 7v2M10 14v2" />,
    air: <path d="M4 10h10a3 3 0 1 0-3-3M4 14h13a3 3 0 1 1-3 3M4 18h7" />,
    metal: <path d="M4 16 12 5l8 11H4ZM8 16v3h8v-3" />,
    alert: <path d="M12 5 4 19h16L12 5ZM12 10v4M12 16.5v.5" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.hm-mech-page { color-scheme: light; }
.hm-duct {
  background:
    radial-gradient(circle at 82% 12%, rgba(196,90,42,0.22), transparent 30%),
    radial-gradient(circle at 10% 88%, rgba(110,164,184,0.16), transparent 28%),
    repeating-linear-gradient(90deg, rgba(158,196,208,0.07) 0 1px, transparent 1px 28px),
    repeating-linear-gradient(0deg, rgba(158,196,208,0.05) 0 1px, transparent 1px 28px),
    linear-gradient(180deg, #12181C 0%, #1B242A 100%);
}
.hm-grain {
  opacity: 0.18;
  background-image: radial-gradient(rgba(232,238,241,0.18) 0.6px, transparent 0.6px);
  background-size: 3px 3px;
}
`
