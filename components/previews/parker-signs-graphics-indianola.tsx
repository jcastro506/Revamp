"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "parker-page"
const TEL = "tel:+15159620330"

const THEME: ConsultTheme = {
  ink: "#161412",
  paper: "#F2EBDD",
  accent: "#D4531A",
  muted: "#4A453C",
  surface: "#FBF7EF",
  field: "#F2EBDD",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "design", label: "Design" },
  { id: "shop", label: "Fabrication" },
  { id: "systems", label: "Signs & systems" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Custom sign design": {
    category: "design",
    icon: "pencil",
    note: "Custom sign design from Parker Signs & Graphics in Indianola.",
  },
  "Sign fabrication": {
    category: "shop",
    icon: "shop",
    note: "Sign fabrication. The shop designs and fabricates signs in Indianola.",
  },
  "Vinyl banners": {
    category: "shop",
    icon: "banner",
    note: "Vinyl banners, among the signs the shop designs and fabricates.",
  },
  "Three-dimensional building signs": {
    category: "systems",
    icon: "letters",
    note: "Three-dimensional building signs from Parker Signs & Graphics.",
  },
  "Multi-unit sign systems": {
    category: "systems",
    icon: "grid",
    note: "Multi-unit sign systems. The shop’s work runs from vinyl banners to multi-part sign systems.",
  },
}

type IconName = "pencil" | "shop" | "banner" | "letters" | "grid"

const PORTFOLIO = ["Schools", "Museums", "Colleges", "Parks"] as const

export function ParkerSignsGraphicsIndianolaPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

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
        ...(SERVICE_META[name] ?? { category: "shop" as const, icon: "shop" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F2EBDD] text-[#161412] selection:bg-[#D4531A]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#D4531A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#161412" foreground="#F2EBDD" accent="#D4531A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#D4531A]/30 bg-[#161412]/94 shadow-[0_12px_40px_rgba(10,8,6,0.32)] backdrop-blur-md"
            : "border-white/10 bg-[#161412]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F2EBDD] sm:text-[1.3rem]`}>
              Parker Signs
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E8A15A] uppercase">& Graphics · Indianola</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F2EBDD]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#E8A15A]">
              Work
            </a>
            <a href="#shop" className="transition-colors hover:text-[#E8A15A]">
              The shop
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E8A15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E8A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F2EBDD] uppercase transition hover:border-[#E8A15A] hover:bg-[#E8A15A]/10"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#D4531A] px-3.5 text-[13px] font-semibold text-[#FBF7EF] transition hover:bg-[#E2642A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#161412] text-[#F2EBDD]">
          <div className="parker-shop pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-y-0 left-0 hidden w-9 border-r border-[#D4531A]/25 md:block" aria-hidden>
            <div className="parker-ruler h-full" />
          </div>
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <LetterStackMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20 md:pl-16">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E8A15A] uppercase">
              Custom signs & graphics · Indianola, IA · Since {lead.foundedYear ?? "1972"}
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.9rem,8.5vw,5.8rem)] leading-[0.88] tracking-[-0.05em]`}>
              Signs designed
              <span className="mt-2 block italic text-[#E8A15A]">and fabricated here.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F2EBDD]/78">
              Parker Signs & Graphics designs and fabricates signs from vinyl banners to multi-part sign systems. The
              shop has been in business since 1972.
            </p>
            <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#E8A15A]">Call for a quote.</p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={TEL}
                className="inline-flex min-h-14 items-center justify-center bg-[#D4531A] px-6 text-base font-semibold text-[#FBF7EF] transition hover:-translate-y-0.5 hover:bg-[#E2642A]"
              >
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#F2EBDD]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#E8A15A] hover:text-[#E8A15A]"
              >
                Preview demo form
              </button>
            </div>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#161412] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F2EBDD]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="parker-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4531A] uppercase">Shop work</p>
              <h2 id="parker-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Design, fabrication, banners, dimensional signs and multi-unit systems.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Sign shop categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`parker-tab-${tab.id}`}
                    aria-controls="parker-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#161412] text-[#F2EBDD]" : "border border-[#161412]/15 bg-[#FBF7EF] hover:border-[#D4531A]/45"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="parker-panel"
              role="tabpanel"
              aria-labelledby={`parker-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#161412]/10 bg-[#FBF7EF] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D4531A]/45"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#D4531A]/40 text-[#D4531A] transition group-hover:bg-[#161412] group-hover:text-[#E8A15A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#D4531A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.5rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A453C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="parker-shop" className="scroll-mt-24 bg-[#1E1B18] text-[#F2EBDD]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8A15A] uppercase">Iowa work</p>
              <h2 id="parker-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Portfolio work across Iowa.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F2EBDD]/72">
                The portfolio includes schools, museums, colleges and parks across Iowa.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PORTFOLIO.map((item, index) => (
                <Reveal
                  key={item}
                  delay={reduced ? 0 : index * 70}
                  className="border border-white/10 bg-[#161412] px-5 py-8"
                >
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E8A15A] uppercase">0{index + 1}</p>
                  <p className={`${display} mt-4 text-3xl tracking-[-0.03em]`}>{item}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="border border-white/10 p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8A15A] uppercase">Shop</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Owner John Parker Jr.</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F2EBDD]/72">
                  Class A license and bonded. A dedicated project manager for each client.
                </p>
              </article>
              <article className="border border-[#D4531A]/35 bg-[#161412] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8A15A] uppercase">January 2026</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Indianola Chamber thanks</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F2EBDD]/72">
                  The Indianola Chamber thanked Parker Signs & Graphics as a signage sponsor in January 2026.
                </p>
              </article>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="parker-area" className="bg-[#E7DCC8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4531A] uppercase">Where the shop works</p>
              <h2 id="parker-area" className={`${display} mt-3 text-[clamp(2.1rem,4.6vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Indianola, Des Moines, Central Iowa and the Midwest.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A453C]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="parker-consult" className="bg-[#F2EBDD]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4531A] uppercase">Call for a quote</p>
              <h2 id="parker-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the Indianola shop, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A453C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Parker Signs &
                Graphics. Call for a quote.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#161412] px-5 text-sm font-semibold text-[#F2EBDD]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="parker-contact" className="scroll-mt-24 border-t border-[#161412]/10 bg-[#FBF7EF]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4531A] uppercase">Indianola, IA</p>
              <h2 id="parker-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A453C]">Call for a quote.</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold hover:text-[#D4531A]">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#161412] text-[#F2EBDD]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Parker Signs & Graphics</p>
            <p className="mt-2 text-sm text-[#F2EBDD]/65">Indianola, IA · Since 1972</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F2EBDD]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Sign shop preview note" />
    </div>
  )
}

function LetterStackMark() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" fill="none" aria-hidden>
      <rect x="36" y="48" width="150" height="42" stroke="#E8A15A" strokeWidth="1.4" opacity="0.7" />
      <rect x="52" y="102" width="150" height="42" stroke="#F2EBDD" strokeWidth="1.2" opacity="0.28" />
      <rect x="68" y="156" width="150" height="42" stroke="#D4531A" strokeWidth="1.4" opacity="0.65" />
      <path d="M48 60h18M48 114h18M80 168h18" stroke="#E8A15A" strokeWidth="1.2" opacity="0.5" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    pencil: (
      <>
        <path d="M5 19 16 8l3 3L8 22H5v-3Z" />
        <path d="M14 10l3 3" />
      </>
    ),
    shop: (
      <>
        <path d="M4 10h16v10H4z" />
        <path d="M4 10 7 5h10l3 5" />
      </>
    ),
    banner: (
      <>
        <path d="M5 5h14v12H5z" />
        <path d="M5 17v3M19 17v3" />
      </>
    ),
    letters: (
      <>
        <path d="M6 18V8h5l3 10" />
        <path d="M8 14h5" />
        <path d="M16 8h3v10h-3" />
      </>
    ),
    grid: (
      <>
        <rect x="4" y="4" width="7" height="7" />
        <rect x="13" y="4" width="7" height="7" />
        <rect x="4" y="13" width="7" height="7" />
        <rect x="13" y="13" width="7" height="7" />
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
.parker-page { color-scheme: light; }
.parker-shop {
  background:
    radial-gradient(circle at 86% 12%, rgba(212,83,26,0.22), transparent 30%),
    linear-gradient(180deg, #161412 0%, #1E1B18 100%);
}
.parker-ruler {
  background-image: repeating-linear-gradient(
    to bottom,
    rgba(232,161,90,0.45) 0 1px,
    transparent 1px 12px
  );
}
`
