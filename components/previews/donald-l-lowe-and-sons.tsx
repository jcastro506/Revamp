"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "lowe-page"

const THEME: ConsultTheme = {
  ink: "#1A2430",
  paper: "#E8EEF1",
  accent: "#C4783A",
  muted: "#3E4C58",
  surface: "#F4F7F8",
  field: "#E8EEF1",
  displayClass: display,
}

const CATEGORIES = [
  { id: "cooling", label: "Cooling" },
  { id: "heating", label: "Heating" },
  { id: "duct", label: "Ductwork & Maintenance" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { categories: CategoryId[]; icon: IconName; note: string }> = {
  "Air conditioning repair": {
    categories: ["cooling"],
    icon: "cool",
    note: "Repair work for air conditioning systems.",
  },
  "Heating system repair": {
    categories: ["heating"],
    icon: "heat",
    note: "Repair work for heating systems.",
  },
  "Ventilation and duct repair": {
    categories: ["duct"],
    icon: "vent",
    note: "Ventilation and duct repair alongside the rest of the HVAC work.",
  },
  "New HVAC installation and replacement": {
    categories: ["cooling", "heating"],
    icon: "install",
    note: "New HVAC installation and replacement for heating and cooling systems.",
  },
  "Preventative maintenance plans (two seasonal inspections)": {
    categories: ["duct"],
    icon: "plan",
    note: "Preventative maintenance plans include two seasonal inspections.",
  },
  "Duct fabrication and installation": {
    categories: ["duct"],
    icon: "duct",
    note: "Duct fabrication and installation from the Monrovia shop.",
  },
}

type IconName = "cool" | "heat" | "vent" | "install" | "plan" | "duct"

export function DonaldLLoweAndSonsPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("cooling")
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
        ...(SERVICE_META[name] ?? {
          categories: ["duct"] as CategoryId[],
          icon: "duct" as const,
          note: name,
        }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.categories.includes(category))
  const climateTone = category === "cooling" ? "ice" : category === "heating" ? "copper" : "steel"

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8EEF1] text-[#1A2430] selection:bg-[#C4783A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4783A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A2430" foreground="#E8EEF1" accent="#C4783A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4783A]/25 bg-[#1A2430]/94 shadow-[0_12px_40px_rgba(16,24,36,0.32)] backdrop-blur-md" : "border-white/10 bg-[#1A2430]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#E8EEF1] sm:text-[1.28rem]`}>
              Donald L. Lowe and Sons
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4783A] uppercase">HVAC · Monrovia, MD · Since {lead.foundedYear}</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8EEF1]/78 lg:flex" aria-label="Preview sections">
            <a href="#climate" className="transition-colors hover:text-[#C4783A]">
              Climate work
            </a>
            <a href="#shop" className="transition-colors hover:text-[#C4783A]">
              The shop
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4783A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4783A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8EEF1] uppercase transition hover:border-[#C4783A] hover:bg-[#C4783A]/10"
            >
              Estimate
            </button>
            <a
              href={tel}
              className="hidden min-h-11 items-center bg-[#C4783A] px-3.5 text-[13px] font-semibold tracking-tight text-[#1A2430] transition hover:bg-[#D48A4C] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2430] text-[#E8EEF1]">
          <div className="lowe-steel pointer-events-none absolute inset-0" aria-hidden />
          <div className="lowe-beam pointer-events-none absolute inset-y-0 left-0 w-2 bg-[#C4783A] md:w-3" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-10 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <ClimateMark />
          </div>
          <p
            className={`${display} pointer-events-none absolute right-6 bottom-8 hidden text-[8rem] leading-none tracking-[-0.08em] text-white/6 md:block`}
            aria-hidden
          >
            {lead.foundedYear}
          </p>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4783A] uppercase">
                HVAC contractor · Green Valley Road, Monrovia
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.4vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Maryland climate work,
                <span className="mt-1 block italic text-[#D6E8EE]">held to the shop standard.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#E8EEF1]/78">
                {lead.businessName} is a family owned HVAC contractor in Monrovia. {lead.established}
              </p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm text-[#E8EEF1]/70">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={tel}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4783A] px-6 text-base font-semibold tracking-tight text-[#1A2430] transition hover:-translate-y-0.5 hover:bg-[#D48A4C]"
                >
                  Call for a free estimate
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E8EEF1]/30 px-6 text-base font-semibold tracking-tight text-[#E8EEF1] transition hover:-translate-y-0.5 hover:border-[#C4783A] hover:text-[#C4783A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#8A96A3]/40 bg-[#243140]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#C4783A] via-[#8A96A3] to-[#D6E8EE]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4783A] uppercase">Free estimates</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Licensed, insured and bonded</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF1]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF1]/55 uppercase">Main phone</dt>
                  <dd className="mt-1">
                    <a href={tel} className="text-lg font-semibold tracking-tight hover:text-[#C4783A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF1]/55 uppercase">Leadership</dt>
                    <dd className="mt-1 leading-relaxed">{lead.principal}, since 2006</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A2430] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E8EEF1]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="climate" aria-labelledby="lowe-climate" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A32] uppercase">The work</p>
              <h2 id="lowe-climate" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Cooling, heating, and the ductwork that ties them together.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4C58]">
                Switch the climate. Every service listed here is taken from Donald L. Lowe and Sons, Inc.’s published HVAC work.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Cooling, heating, and ductwork">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`lowe-tab-${tab.id}`}
                    aria-controls="lowe-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? tab.id === "cooling"
                          ? "bg-[#2A4A58] text-[#D6E8EE]"
                          : tab.id === "heating"
                            ? "bg-[#C4783A] text-[#1A2430]"
                            : "bg-[#1A2430] text-[#E8EEF1]"
                        : "border border-[#1A2430]/15 bg-[#F4F7F8] text-[#1A2430] hover:border-[#C4783A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="lowe-panel"
              role="tabpanel"
              aria-labelledby={`lowe-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className={`group h-full border p-6 transition duration-300 hover:-translate-y-1 ${
                    climateTone === "ice"
                      ? "border-[#2A4A58]/20 bg-[#F4F7F8] hover:border-[#2A4A58]/50"
                      : climateTone === "copper"
                        ? "border-[#C4783A]/25 bg-[#F4F7F8] hover:border-[#C4783A]/60"
                        : "border-[#8A96A3]/30 bg-[#F4F7F8] hover:border-[#1A2430]/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`flex h-12 w-12 items-center justify-center border bg-[#E8EEF1] transition group-hover:bg-[#1A2430] ${
                        climateTone === "ice"
                          ? "border-[#2A4A58]/35 text-[#2A4A58] group-hover:text-[#D6E8EE]"
                          : climateTone === "copper"
                            ? "border-[#C4783A]/40 text-[#C4783A] group-hover:text-[#C4783A]"
                            : "border-[#8A96A3]/50 text-[#1A2430] group-hover:text-[#E8EEF1]"
                      }`}
                    >
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5A32] uppercase">
                      {CATEGORIES.find((tab) => tab.id === category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4C58]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="lowe-shop" className="scroll-mt-24 bg-[#1A2430] text-[#E8EEF1]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4783A] uppercase">Family shop</p>
              <h2 id="lowe-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Founded in {lead.foundedYear}. Still a family HVAC contractor.
              </h2>
              {lead.established ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E8EEF1]/72">{lead.established}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#243140] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em] text-[#C4783A]`}>1969</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8EEF1]/72">Founded by Donald L. Lowe Sr. Family owned and operated since that year.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#243140] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em] text-[#D6E8EE]`}>Two inspections</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8EEF1]/72">Maintenance plans include two seasonal inspections.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#243140] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Free estimates</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8EEF1]/72">Call the Monrovia shop to ask for a free estimate.</p>
              </Reveal>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {lead.serviceArea.map((place, index) => (
                <Reveal key={place} delay={reduced ? 0 : index * 50} as="li" className="border border-white/10 px-4 py-3 text-sm">
                  {place}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="lowe-consult" className="bg-[#D6E8EE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A32] uppercase">Free estimate</p>
              <h2 id="lowe-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4C58]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the shop number to
                speak with Donald L. Lowe and Sons, Inc. directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-12 items-center justify-center bg-[#1A2430] px-5 text-sm font-semibold text-[#E8EEF1]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-[#1A2430]/20 px-5 text-sm font-semibold">
                  Open preview demo form
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="lowe-contact" className="scroll-mt-24 border-t border-[#1A2430]/10 bg-[#F4F7F8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A32] uppercase">Monrovia, MD</p>
              <h2 id="lowe-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Green Valley Road.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#3E4C58]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A2430]/10 bg-[#E8EEF1] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5A32] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4C58]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A2430]/10 bg-[#1A2430] p-6 text-[#E8EEF1]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4783A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4783A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm text-[#E8EEF1]/65">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2430] text-[#E8EEF1]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Donald L. Lowe and Sons, Inc.</p>
            <p className="mt-2 text-sm text-[#E8EEF1]/65">Monrovia, MD · Family owned since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8EEF1]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Free estimate note" />
    </div>
  )
}

function ClimateMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full" fill="none" aria-hidden>
      <rect x="70" y="90" width="280" height="240" stroke="#8A96A3" strokeWidth="1.2" opacity="0.45" />
      <path d="M70 170h280M70 250h280" stroke="#8A96A3" strokeWidth="1" opacity="0.35" />
      <path d="M150 210c18-28 66-28 84 0" stroke="#D6E8EE" strokeWidth="2" opacity="0.7" />
      <path d="M150 230c18 28 66 28 84 0" stroke="#C4783A" strokeWidth="2" opacity="0.75" />
      <circle cx="210" cy="220" r="10" stroke="#C4783A" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cool: <path d="M12 4v16M6 8l12 8M18 8 6 16" />,
    heat: <path d="M8 16c0-4 2-5 2-8 3 2 4 4 4 8M12 16c0-3 1.5-4 1.5-6.5 2 1.4 2.5 3 2.5 6.5" />,
    vent: <path d="M5 8h14v8H5zM8 8v8M12 8v8M16 8v8" />,
    install: <path d="M6 7h12v10H6zM9 17v2M15 17v2M9 11h6" />,
    plan: <path d="M7 5h10v14H7zM9 9h6M9 12h6M9 15h4" />,
    duct: <path d="M4 10h10v4H4zM14 8h6v8h-6z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.lowe-page { color-scheme: light; }
.lowe-steel {
  background:
    radial-gradient(circle at 82% 18%, rgba(214,232,238,0.14), transparent 28%),
    radial-gradient(circle at 12% 80%, rgba(196,120,58,0.16), transparent 30%),
    linear-gradient(rgba(138,150,163,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(138,150,163,0.08) 1px, transparent 1px),
    linear-gradient(180deg, #1A2430 0%, #15202A 100%);
  background-size: auto, auto, 48px 48px, 48px 48px, auto;
}
`
