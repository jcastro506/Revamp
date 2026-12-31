"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "garage-page"
const TEL = "tel:+17192005652"

const THEME: ConsultTheme = {
  ink: "#2A2118",
  paper: "#F1E6D4",
  accent: "#8A4E2A",
  muted: "#5A4A3C",
  surface: "#FBF4E8",
  field: "#F1E6D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "restore", label: "Restore & reuse" },
  { id: "custom", label: "Custom" },
  { id: "visit", label: "Onsite" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Furniture restoration": {
    category: "restore",
    icon: "restore",
    note: "Furniture restoration at The Antique Garage in Larkspur.",
  },
  "Furniture upcycling": {
    category: "restore",
    icon: "upcycle",
    note: "Furniture upcycling from The Antique Garage.",
  },
  "Repurposed furniture": {
    category: "restore",
    icon: "repurpose",
    note: "Repurposed furniture from the Larkspur shop.",
  },
  "Custom handcrafted furniture": {
    category: "custom",
    icon: "custom",
    note: "Custom handcrafted furniture. The shop is known for handcrafted custom work.",
  },
  "Onsite appointments": {
    category: "visit",
    icon: "visit",
    note: "Onsite appointments. Visits are by appointment.",
  },
}

type IconName = "restore" | "upcycle" | "repurpose" | "custom" | "visit"

export function TheAntiqueGarageLarkspurPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "restore" as const, icon: "restore" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F1E6D4] text-[#2A2118] selection:bg-[#C4844A]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4844A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#2A2118" foreground="#F1E6D4" accent="#C4844A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#2A2118]/10 bg-[#F1E6D4]/94 shadow-[0_12px_40px_rgba(42,33,24,0.1)] backdrop-blur-md" : "border-[#2A2118]/10 bg-[#F1E6D4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] sm:text-[1.3rem]`}>The Antique Garage</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#8A4E2A] uppercase">Larkspur, CO · By appointment</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A2118]/75 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#8A4E2A]">
              Work
            </a>
            <a href="#shop" className="transition-colors hover:text-[#8A4E2A]">
              The shop
            </a>
            <a href="#contact" className="transition-colors hover:text-[#8A4E2A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#2A2118]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#C4844A]"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#2A2118] px-3.5 text-[13px] font-semibold tracking-tight whitespace-nowrap text-[#F1E6D4] transition hover:bg-[#3A2E22] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="garage-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="garage-grain pointer-events-none absolute inset-0" aria-hidden />
          <div className="garage-planks pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-6 right-2 hidden h-[28rem] w-[28rem] will-change-transform md:block" aria-hidden>
            <PlaneMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#8A4E2A] uppercase">
                Furniture restoration & custom furniture · Larkspur, CO
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Handcrafted work,
                <span className="mt-2 block italic text-[#8A4E2A]">by appointment in Larkspur.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#5A4A3C]">
                The Antique Garage restores, upcycles and builds furniture in Larkspur. Rod Potter runs the shop. Visits
                are by appointment only.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-lg text-sm leading-relaxed text-[#5A4A3C]">
                Service-disabled veteran-owned. Handcrafted custom work.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#2A2118] px-6 text-base font-semibold tracking-tight text-[#F1E6D4] transition hover:-translate-y-0.5 hover:bg-[#3A2E22]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#2A2118]/20 px-6 text-base font-semibold tracking-tight transition hover:-translate-y-0.5 hover:border-[#C4844A] hover:text-[#8A4E2A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4844A]/40 bg-[#FBF4E8]/92 p-6 shadow-[0_20px_50px_rgba(42,33,24,0.1)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4844A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8A4E2A] uppercase">Perry Park Road</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>By appointment only</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed text-[#5A4A3C]">{lead.address}</p> : null}
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#5A4A3C] uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#8A4E2A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#5A4A3C] uppercase">Hours</dt>
                    <dd className="mt-1">{lead.hours}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#5A4A3C] uppercase">Shop</dt>
                  <dd className="mt-1">{lead.principal}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {lead.hours ? (
          <section className="bg-[#2A2118] text-[#F1E6D4]">
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4844A] uppercase">Hours</p>
              <p className={`${display} text-2xl tracking-[-0.03em]`}>{lead.hours}</p>
            </div>
          </section>
        ) : null}

        <section id="work" aria-labelledby="garage-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4E2A] uppercase">The work</p>
              <h2 id="garage-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Restoration, upcycling, and custom furniture.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4A3C]">
                Filter the published work. Onsite appointments are part of the list.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Work categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`garage-tab-${tab.id}`}
                    aria-controls="garage-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#2A2118] text-[#F1E6D4]" : "border border-[#2A2118]/15 bg-[#FBF4E8] hover:border-[#C4844A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="garage-panel" role="tabpanel" aria-labelledby={`garage-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#2A2118]/10 bg-[#FBF4E8] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4844A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4844A]/40 bg-[#F1E6D4] text-[#8A4E2A] transition group-hover:bg-[#2A2118] group-hover:text-[#C4844A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4A3C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="garage-shop" className="scroll-mt-24 bg-[#2A2118] text-[#F1E6D4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4844A] uppercase">The shop</p>
              <h2 id="garage-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Rod Potter, after 20 years in the U.S. Air Force.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F1E6D4]/78">
                The Antique Garage is run by Rod Potter, who served 20 years in the U.S. Air Force before working as a
                defense contractor. The shop is service-disabled veteran-owned.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/12 bg-[#3A2E22] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4844A] uppercase">Veteran-owned</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Service-disabled veteran-owned</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F1E6D4]/72">
                  Rod Potter served 20 years in the U.S. Air Force, then worked as a defense contractor.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#3A2E22] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4844A] uppercase">Chamber</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Chamber of commerce member</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F1E6D4]/72">
                  Member of the Tri-Lakes & Colorado Springs Chamber of Commerce.
                </p>
              </Reveal>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal
                  key={point}
                  delay={reduced ? 0 : index * 60}
                  as="li"
                  className="border border-white/10 px-4 py-3 text-sm leading-relaxed text-[#F1E6D4]/82"
                >
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="garage-consult" className="bg-[#E6D3B8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4E2A] uppercase">Call the shop</p>
              <h2 id="garage-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call The Antique Garage, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4A3C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach The Antique Garage
                directly. Onsite visits are by appointment.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#2A2118] px-5 text-sm font-semibold text-[#F1E6D4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="garage-contact" className="scroll-mt-24 border-t border-[#2A2118]/10 bg-[#FBF4E8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4E2A] uppercase">Larkspur, CO</p>
              <h2 id="garage-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address ?? lead.location}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#2A2118]/10 bg-[#F1E6D4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A4E2A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5A4A3C]">{lead.serviceArea.join(" · ")}</p>
                  {lead.hours ? <p className="mt-3 text-sm text-[#5A4A3C]">{lead.hours}</p> : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2A2118]/10 bg-[#2A2118] p-6 text-[#F1E6D4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4844A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4844A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F1E6D4]/65">The Antique Garage · Onsite visits by appointment</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2118] text-[#F1E6D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>The Antique Garage</p>
            <p className="mt-2 text-sm text-[#F1E6D4]/65">Larkspur, CO · By appointment only</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F1E6D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop preview note" />
    </div>
  )
}

function PlaneMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#8A4E2A]/28" fill="none" aria-hidden>
      <rect x="70" y="168" width="280" height="84" rx="8" stroke="currentColor" strokeWidth="1.4" />
      <path d="M118 168v84M302 168v84" stroke="currentColor" strokeWidth="1.2" />
      <path d="M168 210h84" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="210" cy="210" r="18" stroke="currentColor" strokeWidth="1.3" />
      <path d="M86 132h248M86 288h248" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    restore: (
      <>
        <path d="M5 16h14v3H5z" />
        <path d="M7 16V9h10v7" />
        <path d="M9 9V6h6v3" />
      </>
    ),
    upcycle: (
      <>
        <path d="M7 8h10l-1 11H8L7 8Z" />
        <path d="M9 8V6h6v2" />
      </>
    ),
    repurpose: (
      <>
        <path d="M4 18h16" />
        <path d="M6 18V9l6-4 6 4v9" />
      </>
    ),
    custom: (
      <>
        <path d="M4 17 12 5l8 12" />
        <path d="M8 17h8" />
      </>
    ),
    visit: (
      <>
        <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z" />
        <circle cx="12" cy="11" r="2" />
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
.garage-page { color-scheme: light; }
.garage-wash {
  background:
    radial-gradient(circle at 88% 0%, rgba(196,132,74,0.18), transparent 32%),
    linear-gradient(180deg, #F1E6D4 0%, #E6D3B8 100%);
}
.garage-planks {
  background-image: repeating-linear-gradient(90deg, rgba(42,33,24,0.035) 0 1px, transparent 1px 28px);
}
.garage-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
