"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "tastys-page"
const TEL = "tel:+12603491928"

const THEME: ConsultTheme = {
  ink: "#3A241C",
  paper: "#FFF6EA",
  accent: "#C4454A",
  muted: "#5A4338",
  surface: "#FFFCF7",
  field: "#FFF6EA",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the counter" },
  { id: "donuts", label: "Donuts" },
  { id: "drinks", label: "Coffee & drinks" },
  { id: "sweets", label: "Ice cream" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Fresh donuts": {
    category: "donuts",
    icon: "donut",
    note: "Fresh donuts at Tasty's Donuts in Kendallville.",
  },
  "Seasonal donuts": {
    category: "donuts",
    icon: "season",
    note: "Seasonal donuts. Regular seasonal flavors are listed for the shop.",
  },
  "Donut preorders": {
    category: "donuts",
    icon: "preorder",
    note: "Donut preorders from the Kendallville shop.",
  },
  Coffee: {
    category: "drinks",
    icon: "coffee",
    note: "Coffee at Tasty's Donuts.",
  },
  "Cappuccinos and hot chocolate": {
    category: "drinks",
    icon: "cup",
    note: "Cappuccinos and hot chocolate.",
  },
  "Ice cream": {
    category: "sweets",
    icon: "scoop",
    note: "Ice cream, with 24 flavors listed for the shop.",
  },
}

type IconName = "donut" | "season" | "preorder" | "coffee" | "cup" | "scoop"

export function TastysDonutsKendallvillePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "donuts" as const, icon: "donut" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#FFF6EA] text-[#3A241C] selection:bg-[#C4454A]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4454A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3A241C" foreground="#FFF6EA" accent="#E8B84A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#3A241C]/10 bg-[#FFF6EA]/94 shadow-[0_12px_40px_rgba(58,36,28,0.1)] backdrop-blur-md"
            : "border-[#3A241C]/10 bg-[#FFF6EA]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] sm:text-[1.35rem]`}>Tasty&apos;s Donuts</p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.18em] text-[#C4454A] uppercase">Kendallville, IN</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#3A241C]/75 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="transition-colors hover:text-[#C4454A]">
              Counter
            </a>
            <a href="#scoops" className="transition-colors hover:text-[#C4454A]">
              Ice cream
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4454A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#3A241C]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#C4454A] sm:px-3.5 sm:text-[12px]"
            >
              Consult
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4454A] px-3.5 text-[13px] font-semibold text-[#FFF6EA] transition hover:bg-[#D4555A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="tastys-sugar pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-6 right-2 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <DonutRingMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#C4454A] uppercase">
                Donut shop & coffee · Kendallville, Indiana
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-xl text-[clamp(2.9rem,8.8vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Fresh donuts,
                <span className="mt-2 block italic text-[#C4454A]">coffee, and ice cream.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-5 max-w-lg text-lg leading-relaxed text-[#5A4338]">{lead.tagline}</p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.04em] text-[#5A4338]">
                  Locally owned by {lead.principal}
                </p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4454A] px-6 text-base font-semibold text-[#FFF6EA] transition hover:-translate-y-0.5 hover:bg-[#D4555A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#3A241C]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#3A241C]"
                >
                  Prepare a shop note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative overflow-hidden border border-[#3A241C]/10 bg-[#3A241C] p-6 text-[#FFF6EA] shadow-[0_24px_60px_rgba(58,36,28,0.18)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#E8B84A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8B84A] uppercase">The shop</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Kendallville</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#FFF6EA]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#FFF6EA]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#E8B84A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="bg-[#C4454A] text-[#FFF6EA]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:px-8 md:grid-cols-3">
            {lead.differentiators.map((point, index) => (
              <Reveal key={point} delay={reduced ? 0 : index * 70}>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#FFF6EA]/75 uppercase">
                  {index === 0 ? "Owner" : index === 1 ? "Ice cream" : "Seasonal"}
                </p>
                <p className={`${display} mt-2 text-2xl leading-snug`}>{point}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="scoops" aria-labelledby="tastys-scoops" className="scroll-mt-24 bg-[#3A241C] text-[#FFF6EA]">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8B84A] uppercase">Ice cream</p>
              <p className={`${display} mt-3 text-[clamp(5rem,16vw,8.5rem)] leading-none tracking-[-0.06em] text-[#E8B84A]`}>24</p>
              <p className={`${display} mt-2 text-3xl tracking-[-0.03em]`}>flavors of ice cream</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <h2 id="tastys-scoops" className={`${display} text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Twenty-four ice cream flavors, plus regular seasonal flavors.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#FFF6EA]/74">
                Tasty&apos;s Donuts lists ice cream and 24 flavors of ice cream, along with regular seasonal flavors.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="menu" aria-labelledby="tastys-menu" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4454A] uppercase">The counter</p>
              <h2 id="tastys-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Fresh donuts, seasonal donuts, coffee, cappuccinos, hot chocolate, ice cream, and preorders.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Counter categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`tastys-tab-${tab.id}`}
                    aria-controls="tastys-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#3A241C] text-[#FFF6EA]"
                        : "border border-[#3A241C]/15 bg-[#FFFCF7] hover:border-[#C4454A]/40"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="tastys-panel"
              role="tabpanel"
              aria-labelledby={`tastys-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#3A241C]/10 bg-[#FFFCF7] p-6 shadow-[0_12px_30px_rgba(58,36,28,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C4454A]/45"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#E8B84A]/70 bg-[#FFF6EA] text-[#C4454A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4338]">{service.note}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-sm leading-relaxed text-[#5A4338]">{lead.serviceArea.join(" · ")}</p>
          </div>
        </section>

        <section aria-labelledby="tastys-consult" className="bg-[#F3E2C8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4454A] uppercase">Call the shop</p>
              <h2 id="tastys-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Tasty&apos;s Donuts, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4338]">
                This preview form does not send a request to a server. Call {lead.phone} to reach the Kendallville shop.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#3A241C] px-5 text-sm font-semibold text-[#FFF6EA]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#3A241C]/20 px-5 text-sm font-semibold"
                >
                  Open request drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#3A241C]/10 bg-[#FFFCF7]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4454A] uppercase">Kendallville, IN</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A4338]">{lead.serviceArea.join(" · ")}</p>
              {lead.principal ? <p className="mt-3 text-sm text-[#5A4338]">Owner: {lead.principal}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#3A241C] text-[#FFF6EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Tasty&apos;s Donuts</p>
            <p className="mt-2 text-sm text-[#FFF6EA]/65">Kendallville, IN · Locally owned by Crystal Brooks</p>
          </div>
          <PreviewCredit
            slug={lead.slug}
            className="max-w-md text-xs leading-7 text-[#FFF6EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Donut shop preview note"
      />
    </div>
  )
}

function DonutRingMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="120" cy="118" r="72" stroke="#C4454A" strokeWidth="1.6" opacity="0.4" />
      <circle cx="120" cy="118" r="28" stroke="#E8B84A" strokeWidth="1.4" opacity="0.55" />
      <path d="M78 86c18-10 28 8 22 18" stroke="#C4454A" strokeWidth="1.3" opacity="0.35" />
      <path d="M148 150c-8 14-28 10-30-4" stroke="#E8B84A" strokeWidth="1.3" opacity="0.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    donut: (
      <>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="2.5" />
      </>
    ),
    season: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 5v2M12 17v2M5 12h2M17 12h2" />
      </>
    ),
    preorder: <path d="M6 8h12v11H6zM9 8V6h6v2M9 13h6" />,
    coffee: <path d="M7 8h8v10H7zM15 10h3v5h-3" />,
    cup: (
      <>
        <path d="M7 9h9v9H7z" />
        <path d="M16 11h2.5v4H16" />
        <path d="M9 6c0 1.5 1 1.5 1 3M12 6c0 1.5 1 1.5 1 3" />
      </>
    ),
    scoop: <path d="M8 13a4 4 0 1 1 8 0M7 13h10l-1 6H8l-1-6Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.tastys-page { color-scheme: light; }
.tastys-sugar {
  background:
    radial-gradient(circle at 86% 14%, rgba(196,69,74,0.14), transparent 30%),
    radial-gradient(circle at 10% 80%, rgba(232,184,74,0.22), transparent 34%),
    repeating-linear-gradient(90deg, rgba(58,36,28,0.03) 0 16px, transparent 16px 32px),
    linear-gradient(180deg, #FFF6EA 0%, #F3E2C8 100%);
}
`
