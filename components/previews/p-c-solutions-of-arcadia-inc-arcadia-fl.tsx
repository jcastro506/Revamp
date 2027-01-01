"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "pcs-page"
const TEL = "tel:+18634910497"

const THEME: ConsultTheme = {
  ink: "#142018",
  paper: "#EEF2EA",
  accent: "#2F6B4F",
  muted: "#3E4C42",
  surface: "#F7F9F4",
  field: "#EEF2EA",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "repair", label: "Repair" },
  { id: "network", label: "Network & backup" },
  { id: "systems", label: "Systems" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Home computer repair": {
    category: "repair",
    icon: "home",
    note: "Home computer repair in Arcadia.",
  },
  "Business computer repair": {
    category: "repair",
    icon: "biz",
    note: "Business computer repair.",
  },
  "Networking and wireless networking": {
    category: "network",
    icon: "net",
    note: "Networking and wireless networking.",
  },
  "Virus removal": {
    category: "repair",
    icon: "virus",
    note: "Virus removal.",
  },
  "Data backup": {
    category: "network",
    icon: "backup",
    note: "Data backup.",
  },
  "System, memory and operating system upgrades": {
    category: "systems",
    icon: "upgrade",
    note: "System, memory and operating system upgrades.",
  },
  "Software support": {
    category: "systems",
    icon: "soft",
    note: "Software support.",
  },
  "New system setup and sales": {
    category: "systems",
    icon: "setup",
    note: "New system setup and sales.",
  },
  "Remote support": {
    category: "network",
    icon: "remote",
    note: "Remote support, alongside on-site work.",
  },
}

type IconName = "home" | "biz" | "net" | "virus" | "backup" | "upgrade" | "soft" | "setup" | "remote"

export function PCSolutionsOfArcadiaPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "repair" as const, icon: "home" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EEF2EA] text-[#142018] selection:bg-[#2F6B4F]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A15A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#142018" foreground="#EEF2EA" accent="#C4A15A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4A15A]/25 bg-[#142018]/94 shadow-[0_12px_40px_rgba(10,16,12,0.3)] backdrop-blur-md"
            : "border-white/10 bg-[#142018]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#EEF2EA] sm:text-[1.3rem]`}>
              P.C. Solutions
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">of Arcadia · Since 2004</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EEF2EA]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4A15A]">
              Services
            </a>
            <a href="#support" className="transition-colors hover:text-[#C4A15A]">
              Support
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EEF2EA] uppercase transition hover:border-[#C4A15A] hover:bg-[#C4A15A]/10"
            >
              Service note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A15A] px-3.5 text-[13px] font-semibold tracking-tight text-[#142018] transition hover:bg-[#D4B16A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#142018] text-[#EEF2EA]">
          <div className="pcs-grid pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-6 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <ChipMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A15A] uppercase">
                Computer repair & IT support · Arcadia, FL
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8.2vw,5.5rem)] leading-[0.92] tracking-[-0.045em]`}>
                Locally owned
                <span className="mt-2 block italic text-[#D4C48A]">since 2004.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EEF2EA]/78">
                P.C. Solutions of Arcadia, Inc. was founded in 2004 by Mike Daniels. The shop offers on-site computer
                repair, networking and remote support for homes and businesses in Arcadia.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.08em] text-[#D4C48A]">Call for service</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A15A] px-6 text-base font-semibold tracking-tight text-[#142018] transition hover:-translate-y-0.5 hover:bg-[#D4B16A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EEF2EA]/30 px-6 text-base font-semibold tracking-tight transition hover:-translate-y-0.5 hover:border-[#C4A15A] hover:text-[#C4A15A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A15A]/35 bg-[#1C2C22]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A15A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">East Oak Street</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Arcadia shop</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EEF2EA]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EEF2EA]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C4A15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EEF2EA]/55 uppercase">Service</dt>
                  <dd className="mt-1">Call for service</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#142018] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EEF2EA]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="support" aria-labelledby="pcs-support" className="scroll-mt-24 bg-[#2F6B4F] text-[#EEF2EA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#EEF2EA]/75 uppercase">On-site</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>
                On-site computer repair, networking and support for homes and businesses.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#EEF2EA]/75 uppercase">Remote</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>Remote support is also listed.</p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="pcs-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6B4F] uppercase">The shop</p>
              <h2 id="pcs-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Repair, networking, backup, upgrades, and remote support.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`pcs-tab-${tab.id}`}
                    aria-controls="pcs-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#142018] text-[#EEF2EA]"
                        : "border border-[#142018]/15 bg-[#F7F9F4] hover:border-[#2F6B4F]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="pcs-panel" role="tabpanel" aria-labelledby={`pcs-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="group h-full border border-[#142018]/10 bg-[#F7F9F4] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#2F6B4F]/60"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A15A]/45 bg-[#EEF2EA] text-[#2F6B4F] transition group-hover:bg-[#142018] group-hover:text-[#C4A15A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.35rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4C42]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="pcs-consult" className="bg-[#E2E8DC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6B4F] uppercase">Call for service</p>
              <h2 id="pcs-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call P.C. Solutions, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4C42]">
                This preview form does not send a request to a server. Call {lead.phone} for service. Hours are not
                listed here.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#142018] px-5 text-sm font-semibold text-[#EEF2EA]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="pcs-contact" className="scroll-mt-24 border-t border-[#142018]/10 bg-[#F7F9F4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6B4F] uppercase">Arcadia, FL</p>
              <h2 id="pcs-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-3 text-sm text-[#3E4C42]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#142018]/10 bg-[#EEF2EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2F6B4F] uppercase">Founded</p>
                  <p className={`${display} mt-3 text-2xl`}>2004, by Mike Daniels</p>
                  <p className="mt-4 text-sm text-[#3E4C42]">Call for service</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#142018]/10 bg-[#142018] p-6 text-[#EEF2EA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4A15A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#142018] text-[#EEF2EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>P.C. Solutions of Arcadia, Inc.</p>
            <p className="mt-2 text-sm text-[#EEF2EA]/65">Arcadia, FL · Locally owned since 2004</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EEF2EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Service note" />
    </div>
  )
}

function ChipMark() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" aria-hidden>
      <rect x="120" y="120" width="160" height="160" stroke="#C4A15A" strokeWidth="1.4" opacity="0.4" />
      <rect x="150" y="150" width="100" height="100" stroke="#D4C48A" strokeWidth="1.1" opacity="0.3" />
      <path d="M120 150H90M120 200H90M120 250H90M280 150h30M280 200h30M280 250h30M150 120V90M200 120V90M250 120V90M150 280v30M200 280v30M250 280v30" stroke="#C4A15A" strokeWidth="1.2" opacity="0.35" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    biz: <path d="M5 20V8h6v12M13 20V4h6v16" />,
    net: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 5v2M12 17v2M5 12h2M17 12h2" />
      </>
    ),
    virus: <path d="M12 6v12M6 12h12M8 8l8 8M16 8l-8 8" />,
    backup: <path d="M6 8h12v10H6zM9 8V6h6v2" />,
    upgrade: <path d="M12 18V7M8 11l4-4 4 4" />,
    soft: <path d="M6 6h12v12H6zM9 10h6M9 14h4" />,
    setup: <path d="M5 8h14v9H5zM9 19h6" />,
    remote: <path d="M5 8h14v8H5zM9 18h6M12 16v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.pcs-page { color-scheme: light; }
.pcs-grid {
  background:
    radial-gradient(circle at 16% 14%, rgba(47,107,79,0.22), transparent 32%),
    linear-gradient(rgba(196,161,90,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,161,90,0.07) 1px, transparent 1px),
    linear-gradient(180deg, #142018 0%, #1C2C22 100%);
  background-size: auto, 36px 36px, 36px 36px, auto;
}
`
