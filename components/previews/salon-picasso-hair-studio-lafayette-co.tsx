"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "picasso-page"
const TEL = "tel:+13036040712"

const THEME: ConsultTheme = {
  ink: "#141210",
  paper: "#F4F1EC",
  accent: "#C45C26",
  muted: "#4E4842",
  surface: "#FBFAF7",
  field: "#F4F1EC",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "hair", label: "Hair" },
  { id: "nails", label: "Nails" },
  { id: "retail", label: "Retail" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Custom haircuts": {
    category: "hair",
    icon: "cut",
    note: "Custom haircuts at Salon Picasso Hair Studio.",
  },
  "Hair color and highlighting": {
    category: "hair",
    icon: "color",
    note: "Hair color and highlighting.",
  },
  "Texture services": {
    category: "hair",
    icon: "texture",
    note: "Texture services at the Lafayette salon.",
  },
  "Men's cuts": {
    category: "hair",
    icon: "mens",
    note: "Men's cuts.",
  },
  "Manicures, including shellac": {
    category: "nails",
    icon: "mani",
    note: "Manicures, including shellac.",
  },
  Pedicures: {
    category: "nails",
    icon: "pedi",
    note: "Pedicures.",
  },
  "Artificial nails": {
    category: "nails",
    icon: "art",
    note: "Artificial nails.",
  },
  "Dip nails": {
    category: "nails",
    icon: "dip",
    note: "Dip nails.",
  },
  "Retail hair care products (Redken, Olaplex and others)": {
    category: "retail",
    icon: "retail",
    note: "Retail hair care products, including Redken, Olaplex and others. Brand names shown as text only.",
  },
}

type IconName = "cut" | "color" | "texture" | "mens" | "mani" | "pedi" | "art" | "dip" | "retail"

export function SalonPicassoHairStudioPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 15)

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
        ...(SERVICE_META[name] ?? { category: "hair" as const, icon: "cut" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F1EC] text-[#141210] selection:bg-[#C45C26]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C45C26]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#141210" foreground="#F4F1EC" accent="#C45C26" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C45C26]/25 bg-[#141210]/94 shadow-[0_12px_40px_rgba(12,10,8,0.3)] backdrop-blur-md"
            : "border-white/10 bg-[#141210]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F4F1EC] sm:text-[1.35rem]`}>
              Salon Picasso
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E2A07A] uppercase">Hair Studio · Lafayette</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4F1EC]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#E2A07A]">
              Services
            </a>
            <a href="#studio" className="transition-colors hover:text-[#E2A07A]">
              Studio
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E2A07A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E2A07A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4F1EC] uppercase transition hover:border-[#E2A07A] hover:bg-[#E2A07A]/10"
            >
              Studio note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C45C26] px-3.5 text-[13px] font-semibold tracking-tight text-[#F4F1EC] transition hover:bg-[#D46C34] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#141210] text-[#F4F1EC]">
          <div className="picasso-gallery pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-6 -right-10 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <BrushMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E2A07A] uppercase">
                Hair & nail salon · Lafayette, CO
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.4vw,5.7rem)] leading-[0.9] tracking-[-0.045em]`}>
                Hair and nails
                <span className="mt-2 block italic text-[#E2A07A]">under one roof.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4F1EC]/78">
                Salon Picasso Hair Studio is an independently owned salon serving Lafayette for more than 20 years.
                Owner and designer Caroline Beaudo worked there as an independent stylist for eight years before buying
                it.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm leading-relaxed text-[#F4F1EC]/68">
                {lead.hours ?? "Open Tuesday through Saturday"}. Call for appointment times.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C45C26] px-6 text-base font-semibold tracking-tight text-[#F4F1EC] transition hover:-translate-y-0.5 hover:bg-[#D46C34]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4F1EC]/30 px-6 text-base font-semibold tracking-tight transition hover:-translate-y-0.5 hover:border-[#E2A07A] hover:text-[#E2A07A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C45C26]/40 bg-[#221E1A]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C45C26]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E2A07A] uppercase">Hwy 287</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Suite 120</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4F1EC]/55 uppercase">Studio</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4F1EC]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#E2A07A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4F1EC]/55 uppercase">Hours</dt>
                  <dd className="mt-1">Open Tuesday through Saturday. Call for appointment times.</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#141210] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.03em] text-[#F4F1EC]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="studio" aria-labelledby="picasso-studio" className="scroll-mt-24 bg-[#C45C26] text-[#F4F1EC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4F1EC]/75 uppercase">Owner and designer</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>
                Caroline Beaudo worked as an independent stylist for eight years before buying the salon.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4F1EC]/75 uppercase">The team</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>
                Several stylists have 18 to 25+ years in the industry.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="picasso-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3E18] uppercase">The studio</p>
              <h2 id="picasso-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Cuts, color, texture, nails, and retail hair care.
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
                    id={`picasso-tab-${tab.id}`}
                    aria-controls="picasso-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#141210] text-[#F4F1EC]"
                        : "border border-[#141210]/15 bg-[#FBFAF7] hover:border-[#C45C26]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="picasso-panel" role="tabpanel" aria-labelledby={`picasso-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="group h-full border border-[#141210]/10 bg-[#FBFAF7] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C45C26]/65"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C45C26]/40 bg-[#F4F1EC] text-[#8A3E18] transition group-hover:bg-[#141210] group-hover:text-[#E2A07A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.35rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E4842]">{service.note}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8A3E18] uppercase">Retail, text only</p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#4E4842]">
                Retail hair care products include Redken, Olaplex and others. Brand names are shown as text only.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="picasso-consult" className="bg-[#E8E2D8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3E18] uppercase">Call the studio</p>
              <h2 id="picasso-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call for appointment times, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4E4842]">
                This preview form does not send a request to a server. Call {lead.phone}. Open Tuesday through Saturday;
                exact times are not listed here.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#141210] px-5 text-sm font-semibold text-[#F4F1EC]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="picasso-contact" className="scroll-mt-24 border-t border-[#141210]/10 bg-[#FBFAF7]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3E18] uppercase">Lafayette, CO</p>
              <h2 id="picasso-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-3 text-sm text-[#4E4842]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm text-[#4E4842]">Open Tuesday through Saturday. Call for appointment times.</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#141210] text-[#F4F1EC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Salon Picasso Hair Studio</p>
            <p className="mt-2 text-sm text-[#F4F1EC]/65">Lafayette, CO · Serving Lafayette for more than 20 years</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F1EC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Studio note" />
    </div>
  )
}

function BrushMark() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" aria-hidden>
      <path d="M86 280c40-90 90-150 180-196" stroke="#E2A07A" strokeWidth="2" opacity="0.4" />
      <path d="M120 300c36-70 84-124 160-164" stroke="#C45C26" strokeWidth="1.4" opacity="0.35" />
      <circle cx="268" cy="92" r="18" stroke="#E2A07A" strokeWidth="1.2" opacity="0.4" />
      <path d="M70 330h220" stroke="#E2A07A" strokeWidth="1.1" opacity="0.25" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cut: <path d="M7 7l10 10M17 7 7 17M8 5v3M16 16v3" />,
    color: <path d="M8 5h8v6l-2 8H10L8 11V5Z" />,
    texture: <path d="M6 8c4 0 4 8 8 8s4-8 8-8M6 16c4 0 4-8 8-8" />,
    mens: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1-4 11-4 12 0" />
      </>
    ),
    mani: <path d="M8 18V9a2 2 0 0 1 4 0v9M12 18V8a2 2 0 0 1 4 0v10" />,
    pedi: <path d="M7 16c2-6 8-6 10 0M9 10c0-2 6-2 6 0" />,
    art: <path d="M8 18V8h8v10M10 8V6h4v2" />,
    dip: <path d="M7 14c0-4 10-4 10 0v4H7v-4Z" />,
    retail: <path d="M7 8h10l-1 11H8L7 8ZM9 8V6h6v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.picasso-page { color-scheme: light; }
.picasso-gallery {
  background:
    radial-gradient(circle at 18% 14%, rgba(196,92,38,0.2), transparent 32%),
    radial-gradient(circle at 88% 10%, rgba(226,160,122,0.1), transparent 26%),
    repeating-linear-gradient(90deg, rgba(226,160,122,0.04) 0 1px, transparent 1px 28px),
    linear-gradient(180deg, #141210 0%, #221E1A 100%);
}
`
