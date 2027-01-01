"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "alum-page"
const TEL = "tel:+12603479362"

const THEME: ConsultTheme = {
  ink: "#0E1A24",
  paper: "#E8EEF2",
  accent: "#C4A15A",
  muted: "#3D4C58",
  surface: "#F4F7F9",
  field: "#E8EEF2",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "structures", label: "Structures" },
  { id: "shop", label: "Shop & install" },
  { id: "ship", label: "Engineering & ship" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Aluminum substation structures": {
    category: "structures",
    icon: "aluminum",
    note: "Aluminum structures designed and fabricated for electrical utility substations.",
  },
  "Galvanized steel structures": {
    category: "structures",
    icon: "steel",
    note: "Galvanized steel structures for electrical utility substations.",
  },
  "Substation products": {
    category: "structures",
    icon: "products",
    note: "Substation products from Alum-Elec Structures in Kendallville.",
  },
  "Bus conductor fabrication and installation": {
    category: "shop",
    icon: "bus",
    note: "Bus conductor fabrication and installation.",
  },
  "Substation installation": {
    category: "shop",
    icon: "install",
    note: "Substation installation offered alongside fabrication.",
  },
  "Engineering, design and detailing": {
    category: "ship",
    icon: "draw",
    note: "In-house engineering, design and detailing.",
  },
  "Shipping to job site": {
    category: "ship",
    icon: "ship",
    note: "Alum-Elec Structures ships to job sites.",
  },
}

type IconName = "aluminum" | "steel" | "products" | "bus" | "install" | "draw" | "ship"

const REFERENCE_STATES = ["Louisiana", "Texas", "Indiana"] as const

export function AlumElecStructuresKendallvillePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "structures" as const, icon: "products" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)
  const hoursLine = lead.hours ?? "Call for hours"

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8EEF2] text-[#0E1A24] selection:bg-[#C4A15A]/35 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A15A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#0E1A24" foreground="#E8EEF2" accent="#C4A15A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4A15A]/25 bg-[#0E1A24]/94 shadow-[0_12px_40px_rgba(8,16,24,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#0E1A24]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E8EEF2] sm:text-[1.35rem]`}>
              Alum-Elec Structures
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Inc. · Kendallville</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8EEF2]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4A15A]">
              Work
            </a>
            <a href="#references" className="transition-colors hover:text-[#C4A15A]">
              References
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8EEF2] uppercase transition hover:border-[#C4A15A] hover:bg-[#C4A15A]/10 sm:px-3.5 sm:text-[12px]"
            >
              Project note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A15A] px-3.5 text-[13px] font-semibold tracking-tight text-[#0E1A24] transition hover:bg-[#D4B36E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#0E1A24] text-[#E8EEF2]">
          <div className="alum-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden />
          <div className="alum-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-10 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block"
            aria-hidden
          >
            <LatticeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-24 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A15A] uppercase">
                Substation structures · Kendallville, IN
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8.4vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Aluminum and galvanized steel for utility substations.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#E8EEF2]/78">
                Alum-Elec Structures, Inc. designs and fabricates aluminum and galvanized steel structures for electrical
                utility substations. Engineering, fabrication, installation and shipping are offered from Kendallville.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-lg text-sm leading-relaxed text-[#C4A15A]/90">{hoursLine}</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A15A] px-6 text-base font-semibold tracking-tight text-[#0E1A24] transition hover:-translate-y-0.5 hover:bg-[#D4B36E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E8EEF2]/30 px-6 text-base font-semibold tracking-tight text-[#E8EEF2] transition hover:-translate-y-0.5 hover:border-[#C4A15A] hover:text-[#C4A15A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A15A]/35 bg-[#152433]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A15A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">President</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.principal ?? "Nancy Taylor"}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF2]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF2]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C4A15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EEF2]/55 uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">{hoursLine}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#0E1A24] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E8EEF2]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="alum-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A2E] uppercase">The shop</p>
              <h2 id="alum-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Custom fabrication, from detailing through the job site.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3D4C58]">
                Filter the published work of Alum-Elec Structures, Inc. in Kendallville.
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
                    id={`alum-tab-${tab.id}`}
                    aria-controls="alum-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#0E1A24] text-[#E8EEF2]"
                        : "border border-[#0E1A24]/15 bg-white/80 text-[#0E1A24] hover:border-[#C4A15A] hover:text-[#8A6A2E]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="alum-panel" role="tabpanel" aria-labelledby={`alum-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#0E1A24]/10 bg-white p-5 shadow-[0_10px_30px_rgba(14,26,36,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A15A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A15A]/40 bg-[#E8EEF2] text-[#8A6A2E] transition group-hover:bg-[#0E1A24] group-hover:text-[#C4A15A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3D4C58]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="references" aria-labelledby="alum-refs" className="scroll-mt-24 bg-[#0E1A24] text-[#E8EEF2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A15A] uppercase">Published references</p>
              <h2 id="alum-refs" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Utilities and engineering firms in three states.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E8EEF2]/72">
                Alum-Elec Structures publishes references from utilities and engineering firms in Louisiana, Texas and
                Indiana. Firm names are not listed here.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {REFERENCE_STATES.map((state, index) => (
                <Reveal
                  key={state}
                  delay={reduced ? 0 : index * 80}
                  as="li"
                  className="border border-white/10 bg-[#152433] p-6 transition hover:border-[#C4A15A]/50"
                >
                  <p className={`${display} text-3xl tracking-[-0.03em] text-[#C4A15A]`}>{state}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#E8EEF2]/72">Utility and engineering firm references</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="alum-consult" className="bg-[#E8EEF2]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A2E] uppercase">Call the shop</p>
              <h2 id="alum-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Alum-Elec Structures, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3D4C58]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Alum-Elec Structures, Inc.
                in Kendallville. {hoursLine}.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#0E1A24]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A2E] uppercase">Kendallville, IN</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#3D4C58]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#3D4C58]">{hoursLine}</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#0E1A24] text-[#E8EEF2]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Alum-Elec Structures, Inc.</p>
            <p className="mt-2 text-sm text-[#E8EEF2]/65">Kendallville, IN · {hoursLine}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8EEF2]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Project note" />
    </div>
  )
}

function LatticeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A15A]/40" fill="none" aria-hidden>
      <path d="M210 36 78 384h264L210 36Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M210 36v348M118 220h184M96 300h228M140 140h140" stroke="currentColor" strokeWidth="1.1" />
      <path d="M118 220 210 140 302 220M96 300 210 220 324 300" stroke="currentColor" strokeWidth="1.1" />
      <rect x="186" y="168" width="48" height="48" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    aluminum: <path d="M6 18 12 5l6 13H6ZM9 14h6" />,
    steel: <path d="M5 7h14v10H5zM5 12h14" />,
    products: <path d="M7 6h10v12H7zM10 10h4M10 13h4" />,
    bus: <path d="M4 12h16M7 8v8M17 8v8" />,
    install: <path d="M12 4v10M8 10l4 4 4-4M6 18h12" />,
    draw: <path d="M6 18 16 8l2 2-10 10H6v-2ZM14 6l2-2 2 2-2 2" />,
    ship: <path d="M4 15h16l-2 4H6l-2-4ZM7 15V9h10v6M12 6v3" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.alum-page { color-scheme: light; }
.alum-grid {
  background-image:
    linear-gradient(rgba(196,161,90,0.09) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,161,90,0.09) 1px, transparent 1px);
  background-size: 40px 40px;
}
.alum-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
