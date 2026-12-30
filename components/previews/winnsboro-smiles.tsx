"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "smiles-page"
const TEL = "tel:+18036356162"

const THEME: ConsultTheme = {
  ink: "#1A2E32",
  paper: "#F6F1E8",
  accent: "#3D6B6A",
  muted: "#3E4C4A",
  surface: "#FFFCF7",
  field: "#F6F1E8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All care" },
  { id: "everyday", label: "Everyday" },
  { id: "restore", label: "Restorative" },
  { id: "comfort", label: "Cosmetic & comfort" },
  { id: "urgent", label: "Emergency" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "General dentistry": {
    category: "everyday",
    icon: "general",
    note: "General dentistry at the family practice in historic downtown Winnsboro.",
  },
  "Children's dentistry": {
    category: "everyday",
    icon: "child",
    note: "Children's dentistry at Winnsboro Smiles.",
  },
  Crowns: {
    category: "restore",
    icon: "crown",
    note: "Crowns as part of restorative dentistry.",
  },
  "Root canals": {
    category: "restore",
    icon: "canal",
    note: "Root canals at the Winnsboro practice.",
  },
  "Teeth extractions": {
    category: "restore",
    icon: "extract",
    note: "Teeth extractions at Winnsboro Smiles.",
  },
  "Cosmetic dentistry": {
    category: "comfort",
    icon: "cosmetic",
    note: "Cosmetic dentistry, listed with general and restorative care.",
  },
  Invisalign: {
    category: "comfort",
    icon: "align",
    note: "Invisalign at Winnsboro Smiles.",
  },
  "Sedation dentistry": {
    category: "comfort",
    icon: "sedation",
    note: "Sedation dentistry at the downtown practice.",
  },
  "Emergency dental visits": {
    category: "urgent",
    icon: "urgent",
    note: "Emergency dental visits. Call (803) 635-6162.",
  },
}

type IconName = "general" | "child" | "crown" | "canal" | "extract" | "cosmetic" | "align" | "sedation" | "urgent"

const HOURS_ROWS = [
  { day: "Monday–Wednesday", time: "8:30 AM–5 PM" },
  { day: "Thursday–Friday", time: "8:30 AM–2 PM" },
  { day: "Saturday–Sunday", time: "Closed" },
] as const

const DENTISTS = [
  { name: "Dr. Philip C. Wilkins", detail: "Has practiced dentistry for almost 40 years." },
  { name: "Dr. Reid P. Warren", detail: "Dentist at Winnsboro Smiles." },
] as const

export function WinnsboroSmilesPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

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
        ...(SERVICE_META[name] ?? { category: "everyday" as const, icon: "general" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6F1E8] text-[#1A2E32] selection:bg-[#C4A46A]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A46A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A2E32" foreground="#F6F1E8" accent="#C4A46A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A46A]/25 bg-[#1A2E32]/94 shadow-[0_12px_40px_rgba(16,28,30,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1A2E32]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F6F1E8] sm:text-[1.35rem]`}>
              Winnsboro Smiles
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Family dentistry · Winnsboro</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6F1E8]/78 lg:flex" aria-label="Preview sections">
            <a href="#care" className="transition-colors hover:text-[#C4A46A]">
              Care
            </a>
            <a href="#dentists" className="transition-colors hover:text-[#C4A46A]">
              Dentists
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C4A46A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A46A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A46A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6F1E8] uppercase transition hover:border-[#C4A46A] hover:bg-[#C4A46A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A46A] px-3.5 text-[13px] font-semibold tracking-tight text-[#1A2E32] transition hover:bg-[#D4B57A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2E32] text-[#F6F1E8]">
          <div className="smiles-brick pointer-events-none absolute inset-0" aria-hidden />
          <div className="smiles-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-10 -right-8 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <CongressMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A46A] uppercase">
                Family dentistry · Historic downtown Winnsboro, SC
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8.4vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Two dentists.
                <span className="mt-2 block italic text-[#E8D7B0]">Congress Street.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F6F1E8]/78">
                Winnsboro Smiles is a family dental practice in historic downtown Winnsboro. The practice offers general,
                cosmetic and restorative dentistry.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-lg text-sm leading-relaxed text-[#C4A46A]">
                Strives to offer same-day appointments.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A46A] px-6 text-base font-semibold tracking-tight text-[#1A2E32] transition hover:-translate-y-0.5 hover:bg-[#D4B57A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6F1E8]/30 px-6 text-base font-semibold tracking-tight text-[#F6F1E8] transition hover:-translate-y-0.5 hover:border-[#C4A46A] hover:text-[#C4A46A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A46A]/35 bg-[#22383C]/82 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A46A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Downtown office</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>124 N. Congress Street</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6F1E8]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6F1E8]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C4A46A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6F1E8]/55 uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A2E32] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F6F1E8]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="care" aria-labelledby="smiles-care" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D6B6A] uppercase">The practice</p>
              <h2 id="smiles-care" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                General, cosmetic, and restorative dentistry.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4C4A]">
                Filter the published services. Every item listed here is named for Winnsboro Smiles.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Care categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`smiles-tab-${tab.id}`}
                    aria-controls="smiles-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#1A2E32] text-[#F6F1E8]"
                        : "border border-[#1A2E32]/15 bg-[#FFFCF7] text-[#1A2E32] hover:border-[#C4A46A] hover:text-[#3D6B6A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="smiles-panel"
              role="tabpanel"
              aria-labelledby={`smiles-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A2E32]/10 bg-[#FFFCF7] p-5 shadow-[0_10px_30px_rgba(26,46,50,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A46A]/70 hover:shadow-[0_18px_40px_rgba(26,46,50,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4A46A]/40 bg-[#F6F1E8] text-[#3D6B6A] transition group-hover:bg-[#1A2E32] group-hover:text-[#C4A46A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#3D6B6A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4C4A]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="dentists" aria-labelledby="smiles-dentists" className="scroll-mt-24 bg-[#1A2E32] text-[#F6F1E8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A46A] uppercase">Two dentists</p>
              <h2 id="smiles-dentists" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Dr. Philip C. Wilkins and Dr. Reid P. Warren.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {DENTISTS.map((dentist, index) => (
                <Reveal
                  key={dentist.name}
                  delay={reduced ? 0 : index * 90}
                  className="h-full border border-white/10 bg-[#22383C] p-6 transition hover:border-[#C4A46A]/50"
                >
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A46A] uppercase">Dentist</p>
                  <h3 className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{dentist.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F6F1E8]/72">{dentist.detail}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="hours" aria-labelledby="smiles-hours" className="relative overflow-hidden bg-[#EFE6D4]">
          <div className="smiles-grain pointer-events-none absolute inset-0 opacity-70" aria-hidden />
          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D6B6A] uppercase">Office hours</p>
              <h2 id="smiles-hours" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Weekday hours on Congress Street.
              </h2>
            </Reveal>
            <div className="mt-8 overflow-hidden border border-[#1A2E32]/12 bg-[#FFFCF7]">
              {HOURS_ROWS.map((row) => (
                <div key={row.day} className="flex items-center justify-between gap-4 border-b border-[#1A2E32]/8 px-5 py-4 last:border-b-0 sm:px-7">
                  <p className="text-sm font-semibold tracking-[0.04em]">{row.day}</p>
                  <p className={`${display} text-xl tracking-[-0.03em]`}>{row.time}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="smiles-consult" className="bg-[#F6F1E8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D6B6A] uppercase">Preview note</p>
              <h2 id="smiles-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the office, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4C4A]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Winnsboro Smiles.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#1A2E32] px-5 text-sm font-semibold text-[#F6F1E8]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="smiles-contact" className="scroll-mt-24 border-t border-[#1A2E32]/10 bg-[#FFFCF7]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D6B6A] uppercase">Winnsboro, SC</p>
              <h2 id="smiles-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Historic downtown Winnsboro.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A2E32]/10 bg-[#F6F1E8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#3D6B6A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4C4A]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A2E32]/10 bg-[#1A2E32] p-6 text-[#F6F1E8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A46A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4A46A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#F6F1E8]/68">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2E32] text-[#F6F1E8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Winnsboro Smiles</p>
            <p className="mt-2 text-sm text-[#F6F1E8]/65">Family dentistry · Winnsboro, SC</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6F1E8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Dental office preview note" />
    </div>
  )
}

function CongressMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A46A]/35" fill="none" aria-hidden>
      <rect x="78" y="118" width="264" height="196" stroke="currentColor" strokeWidth="1.4" />
      <path d="M78 168h264M148 118v196M272 118v196" stroke="currentColor" strokeWidth="1" />
      <path d="M118 314V214h48v100M254 314V214h48v100" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="210" cy="86" r="22" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    general: <path d="M8 7c0 4 1.5 7 4 9 2.5-2 4-5 4-9a4 4 0 0 0-8 0Z" />,
    child: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M7 19c1.2-3 3-4.5 5-4.5S15.8 16 17 19" />
      </>
    ),
    crown: <path d="M5 16 7 8l5 4 5-4 2 8H5Z" />,
    canal: <path d="M12 4v16M9 8h6M9 16h6" />,
    extract: <path d="M8 6h8v5l-2 7H10L8 11V6Z" />,
    cosmetic: <path d="M7 12c0-4 2.2-7 5-7s5 3 5 7-2.2 7-5 7-5-3-5-7Z" />,
    align: <path d="M5 10h14M5 14h14M8 8v8M12 8v8M16 8v8" />,
    sedation: <path d="M6 12h12M12 6v12" />,
    urgent: <path d="M12 5v9M12 17.5v.5" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.smiles-page { color-scheme: light; }
.smiles-brick {
  background:
    radial-gradient(circle at 82% 12%, rgba(196,164,106,0.18), transparent 28%),
    radial-gradient(circle at 10% 84%, rgba(61,107,106,0.22), transparent 34%),
    linear-gradient(180deg, #1A2E32 0%, #152628 100%);
}
.smiles-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
