"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "cmequip-page"
const TEL = "tel:+17067694580"

const THEME: ConsultTheme = {
  ink: "#1A2430",
  paper: "#E8EDF1",
  accent: "#C47A1A",
  muted: "#3E4C5A",
  surface: "#F4F7F9",
  field: "#E8EDF1",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "supply", label: "Sales & fueling" },
  { id: "field", label: "Install & service" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; label: string; note: string }> = {
  "Petroleum equipment sales": {
    category: "supply",
    icon: "sales",
    label: "Petroleum equipment sales",
    note: "Petroleum equipment sales for retail, commercial, industrial and municipal customers.",
  },
  "Fuel system installation": {
    category: "field",
    icon: "install",
    label: "Fuel system installation",
    note: "Fuel system installation, including complete installations from the ground up.",
  },
  "Equipment service and repair": {
    category: "field",
    icon: "service",
    label: "Equipment service and repair",
    note: "Equipment service and repair for petroleum systems across north Georgia.",
  },
  "Fueling systems": {
    category: "supply",
    icon: "fuel",
    label: "Fueling systems",
    note: "Fueling systems as part of petroleum equipment sales, service and installation.",
  },
  Financing: {
    category: "supply",
    icon: "finance",
    label: "Financing",
    note: "Financing is listed among the services offered by C&M Equipment, Inc.",
  },
}

type IconName = "sales" | "install" | "service" | "fuel" | "finance"

const CUSTOMERS = ["Retail", "Commercial", "Industrial", "Municipal"] as const

export function CMEquipmentIncWatkinsvillePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? {
          category: "supply" as const,
          icon: "sales" as const,
          label: name,
          note: name,
        }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8EDF1] text-[#1A2430] selection:bg-[#C47A1A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C47A1A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A2430" foreground="#E8EDF1" accent="#C47A1A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C47A1A]/30 bg-[#1A2430]/95 shadow-[0_12px_40px_rgba(10,16,24,0.4)] backdrop-blur-md" : "border-white/10 bg-[#1A2430]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="inline-flex min-h-11 min-w-0 flex-col justify-center">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E8EDF1] sm:text-[1.35rem]`}>
              C&M Equipment, Inc.
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E0B15A] uppercase">Watkinsville · North Georgia</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8EDF1]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#E0B15A]">
              Work
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E0B15A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E0B15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E0B15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8EDF1] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#C47A1A] px-3.5 text-[13px] font-semibold text-[#1A2430] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2430] text-[#E8EDF1]">
          <div className="cmequip-grid pointer-events-none absolute inset-0" aria-hidden />
          <div className="cmequip-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-10 -right-8 hidden h-[24rem] w-[24rem] will-change-transform md:block"
            aria-hidden
          >
            <PumpMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E0B15A] uppercase">
                Petroleum equipment · Watkinsville, GA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-2xl text-[clamp(2.5rem,7.6vw,5.2rem)] leading-[0.9] tracking-[-0.045em]`}>
                Sales, service, and
                <span className="mt-1 block italic text-[#E0B15A]">installations from the ground up.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#E8EDF1]/78">{lead.tagline}</p>
              <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#E8EDF1]/72">
                {lead.hours ?? "Call for hours"}
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C47A1A] px-6 text-base font-semibold tracking-tight text-[#1A2430] transition hover:-translate-y-0.5 hover:bg-[#D98A28]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E8EDF1]/30 px-6 text-base font-semibold tracking-tight text-[#E8EDF1] transition hover:-translate-y-0.5 hover:border-[#E0B15A] hover:text-[#E0B15A]"
                >
                  Prepare an equipment note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C47A1A]/40 bg-[#223140]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C47A1A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0B15A] uppercase">President</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.principal}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#E8EDF1]/72">
                Established 1986. Chamber member since 2012. Multigenerational experience in petroleum equipment.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EDF1]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8EDF1]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#E0B15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="hours" className="scroll-mt-24 bg-[#C47A1A] text-[#1A2430]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Hours</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours ?? "Call for hours"}</p>
            </Reveal>
          </div>
        </section>

        <section id="work" aria-labelledby="cmequip-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C47A1A] uppercase">Published services</p>
              <h2 id="cmequip-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Sales, installation, service, fueling systems, and financing.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4C5A]">
                Filter the published list. C&M Equipment, Inc. serves retail, commercial, industrial and municipal customers
                across north Georgia.
              </p>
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
                    id={`cmequip-tab-${tab.id}`}
                    aria-controls="cmequip-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1A2430] text-[#E8EDF1]"
                        : "border border-[#1A2430]/15 bg-[#F4F7F9] text-[#1A2430] hover:border-[#C47A1A] hover:text-[#C47A1A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="cmequip-panel" role="tabpanel" aria-labelledby={`cmequip-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A2430]/10 bg-[#F4F7F9] p-5 shadow-[0_10px_30px_rgba(26,36,48,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C47A1A]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C47A1A]/40 bg-[#E8EDF1] text-[#C47A1A] transition group-hover:bg-[#1A2430] group-hover:text-[#E0B15A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C47A1A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.label}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4C5A]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="cmequip-customers" className="bg-[#1A2430] text-[#E8EDF1]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E0B15A] uppercase">Who the work is for</p>
              <h2 id="cmequip-customers" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Retail, commercial, industrial, and municipal customers.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CUSTOMERS.map((item, index) => (
                <Reveal
                  key={item}
                  delay={reduced ? 0 : index * 70}
                  as="li"
                  className="border border-white/10 bg-[#223140] px-5 py-6"
                >
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E0B15A] uppercase">0{index + 1}</p>
                  <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{item}</p>
                </Reveal>
              ))}
            </ul>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 80} className="border border-white/10 bg-[#223140] p-6 text-sm leading-relaxed text-[#E8EDF1]/80">
                  {point}
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#E8EDF1]/70">
                Serving {lead.serviceArea.join(" · ")}. Projects include work for businesses and municipalities.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="cmequip-consult" className="bg-[#D5DEE6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C47A1A] uppercase">Call the shop</p>
              <h2 id="cmequip-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call C&M Equipment, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4C5A]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the shop number.
                Call for hours.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#1A2430] px-5 text-sm font-semibold text-[#E8EDF1]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1A2430]/20 px-5 text-sm font-semibold"
                >
                  Open equipment drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="cmequip-contact" className="scroll-mt-24 border-t border-[#1A2430]/10 bg-[#F4F7F9]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C47A1A] uppercase">Watkinsville, GA</p>
              <h2 id="cmequip-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                1455 Greensboro Hwy.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A2430]/10 bg-[#E8EDF1] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C47A1A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4C5A]">North Georgia and Georgia</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A2430]/10 bg-[#1A2430] p-6 text-[#E8EDF1]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0B15A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E0B15A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#E8EDF1]/70">{lead.hours ?? "Call for hours"}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2430] text-[#E8EDF1]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>C&M Equipment, Inc.</p>
            <p className="mt-2 text-sm text-[#E8EDF1]/65">Watkinsville, GA · Established 1986 · Call for hours</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8EDF1]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Equipment note" />
    </div>
  )
}

function PumpMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E0B15A]/28" fill="none" aria-hidden>
      <rect x="148" y="78" width="124" height="210" rx="8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M176 118h68M176 154h68M176 190h42" stroke="currentColor" strokeWidth="1.4" />
      <path d="M210 288v42h70" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="292" cy="330" r="16" stroke="currentColor" strokeWidth="1.4" />
      <path d="M96 330h228" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    sales: <path d="M5 8h14v10H5zM8 8V6h8v2" />,
    install: (
      <>
        <path d="M4 18h16" />
        <path d="M7 18V9h10v9" />
        <path d="M12 9V5" />
      </>
    ),
    service: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
    fuel: (
      <>
        <path d="M7 20V6h8v14" />
        <path d="M15 10h2v6h-2" />
      </>
    ),
    finance: (
      <>
        <rect x="4" y="7" width="16" height="11" />
        <path d="M8 12h8" />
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
.cmequip-page { color-scheme: light; }
.cmequip-grid {
  background-image:
    linear-gradient(rgba(196,122,26,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,122,26,0.08) 1px, transparent 1px);
  background-size: 40px 40px;
}
.cmequip-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
