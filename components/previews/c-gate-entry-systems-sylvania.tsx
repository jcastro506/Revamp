"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "cgate-page"
const TEL = "tel:+14198432990"

const THEME: ConsultTheme = {
  ink: "#16181C",
  paper: "#EEF0F2",
  accent: "#C4922A",
  muted: "#4A4E56",
  surface: "#F7F8F9",
  field: "#EEF0F2",
  displayClass: display,
}

const CATEGORIES = [
  { id: "gates", label: "Gates" },
  { id: "access", label: "Access & installers" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Automatic gate system design": {
    category: "gates",
    icon: "design",
    note: "Automatic gate system design. Sales, design, installation and ongoing support.",
  },
  "Automatic gate operators": {
    category: "gates",
    icon: "operator",
    note: "Automatic gate operators.",
  },
  "Access control equipment": {
    category: "access",
    icon: "access",
    note: "Access control equipment.",
  },
  "Gate installation": {
    category: "gates",
    icon: "install",
    note: "Gate installation.",
  },
  "Service for professional installers": {
    category: "access",
    icon: "trade",
    note: "Service for professional installers. C-Gate works with fence installers and security companies as well as directly with the public.",
  },
  "Self-storage access systems": {
    category: "access",
    icon: "storage",
    note: "Self-storage access systems.",
  },
}

type IconName = "design" | "operator" | "access" | "install" | "trade" | "storage"

export function CGateEntrySystemsSylvaniaPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("gates")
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
        ...(SERVICE_META[name] ?? { category: "gates" as const, icon: "design" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EEF0F2] text-[#16181C] selection:bg-[#C4922A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4922A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#16181C" foreground="#EEF0F2" accent="#C4922A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4922A]/25 bg-[#16181C]/94 shadow-[0_12px_40px_rgba(10,10,12,0.34)] backdrop-blur-md" : "border-white/10 bg-[#16181C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#EEF0F2] sm:text-[1.3rem]`}>
              C-Gate Entry Systems
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E0C070] uppercase">Sylvania · Since 1995</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EEF0F2]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#E0C070]">
              Systems
            </a>
            <a href="#region" className="transition-colors hover:text-[#E0C070]">
              Region
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E0C070]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E0C070]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EEF0F2] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#C4922A] px-3.5 text-[13px] font-semibold text-[#16181C] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#16181C] text-[#EEF0F2]">
          <div className="cgate-steel pointer-events-none absolute inset-0" aria-hidden />
          <div className="cgate-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-10 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <GateMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E0C070] uppercase">
                Automatic gates & access control · Sylvania, OH
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.6rem,8.2vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Gates, operators,
                <span className="mt-1 block italic text-[#E0C070]">and access control.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EEF0F2]/78">{lead.tagline}</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4922A] px-6 text-base font-semibold tracking-tight text-[#16181C] transition hover:-translate-y-0.5 hover:bg-[#D4A43A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EEF0F2]/30 px-6 text-base font-semibold tracking-tight text-[#EEF0F2] transition hover:-translate-y-0.5 hover:border-[#E0C070] hover:text-[#E0C070]"
                >
                  Prepare a project note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4922A]/40 bg-[#22262C]/86 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4922A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0C070] uppercase">Managing Partner</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.principal}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#EEF0F2]/72">
                Founded in 1995 by Cheryl and Dan Cone based on their experience in the fence and gate business.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EEF0F2]/55 uppercase">Office</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EEF0F2]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#E0C070]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#16181C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EEF0F2]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="cgate-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A1E] uppercase">Published work</p>
              <h2 id="cgate-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Design, operators, installation, access control, and self-storage systems.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4E56]">
                Filter the published list. C-Gate works with professional dealers and directly with customers.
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
                    id={`cgate-tab-${tab.id}`}
                    aria-controls="cgate-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#16181C] text-[#EEF0F2]"
                        : "border border-[#16181C]/15 bg-[#F7F8F9] text-[#16181C] hover:border-[#C4922A] hover:text-[#8A6A1E]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="cgate-panel" role="tabpanel" aria-labelledby={`cgate-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#16181C]/10 bg-[#F7F8F9] p-5 shadow-[0_10px_30px_rgba(22,24,28,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C4922A]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4922A]/40 bg-[#EEF0F2] text-[#8A6A1E] transition group-hover:bg-[#16181C] group-hover:text-[#E0C070]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A1E] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4E56]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="region" aria-labelledby="cgate-region" className="scroll-mt-24 bg-[#16181C] text-[#EEF0F2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E0C070] uppercase">Service area</p>
              <h2 id="cgate-region" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Ohio, Michigan&apos;s Lower Peninsula, western Pennsylvania, and northern Indiana.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {lead.serviceArea.map((area, index) => (
                <Reveal
                  key={area}
                  delay={reduced ? 0 : index * 70}
                  className="border border-white/10 bg-[#22262C] p-6"
                >
                  <p className={`${display} text-2xl tracking-[-0.03em]`}>{area}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/10 p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Dealers and the public</p>
                <p className="mt-3 text-sm leading-relaxed text-[#EEF0F2]/72">
                  Works with professional dealers and directly with customers. Works with fence installers and security
                  companies as well as directly with the public.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>1995</p>
                <p className="mt-3 text-sm leading-relaxed text-[#EEF0F2]/72">
                  Founded in 1995 by Cheryl and Dan Cone. Cheryl Cone is Managing Partner. Sales, design, installation and
                  ongoing support.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="cgate-consult" className="bg-[#E2E4E8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A1E] uppercase">Call the office</p>
              <h2 id="cgate-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call C-Gate Entry Systems, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4E56]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the office number to
                speak with C-Gate Entry Systems, Ltd. directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#16181C] px-5 text-sm font-semibold text-[#EEF0F2]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#16181C]/20 px-5 text-sm font-semibold"
                >
                  Open project drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="cgate-contact" className="scroll-mt-24 border-t border-[#16181C]/10 bg-[#F7F8F9]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A1E] uppercase">Sylvania, OH</p>
              <h2 id="cgate-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                3411 Silica Road.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#16181C]/10 bg-[#EEF0F2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A1E] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A4E56]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#16181C]/10 bg-[#16181C] p-6 text-[#EEF0F2]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0C070] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E0C070]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#16181C] text-[#EEF0F2]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>C-Gate Entry Systems, Ltd.</p>
            <p className="mt-2 text-sm text-[#EEF0F2]/65">Sylvania, OH · Cheryl Cone, Managing Partner</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EEF0F2]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Project note" />
    </div>
  )
}

function GateMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E0C070]/28" fill="none" aria-hidden>
      <path d="M70 90v240M350 90v240" stroke="currentColor" strokeWidth="4" />
      <path d="M70 140h120v190H70M230 140h120v190H230" stroke="currentColor" strokeWidth="2" />
      <path d="M90 170h80M90 210h80M90 250h80M250 170h80M250 210h80M250 250h80" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="210" cy="230" r="10" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    design: <path d="M5 19 12 5l7 14H5Zm7-14v14" />,
    operator: <path d="M6 8h12v8H6zM9 16v3h6v-3M12 8V5" />,
    access: <path d="M8 11V8a4 4 0 0 1 8 0v3M7 11h10v8H7z" />,
    install: <path d="M4 18h16M7 18V8l5-3 5 3v10" />,
    trade: <path d="M8 18 12 6l4 12M9 14h6" />,
    storage: <path d="M4 10 12 5l8 5v9H4v-9Zm4 9v-5h8v5" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.cgate-page { color-scheme: light; }
.cgate-steel {
  background:
    radial-gradient(circle at 18% 16%, rgba(196,146,42,0.22), transparent 32%),
    linear-gradient(180deg, #16181C 0%, #22262C 100%);
}
.cgate-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
