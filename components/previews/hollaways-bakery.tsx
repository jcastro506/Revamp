"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "hollaway-page"

const THEME: ConsultTheme = {
  ink: "#3A2418",
  paper: "#F6EBD8",
  accent: "#A65D5A",
  muted: "#5A4338",
  surface: "#FBF6EC",
  field: "#F6EBD8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "case", label: "Bakery Case" },
  { id: "custom", label: "Custom & Tiered Cakes" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  Cupcakes: {
    category: "case",
    icon: "cupcake",
    note: "Ready-made cupcakes are available daily in the bakery case.",
  },
  Pastries: {
    category: "case",
    icon: "pastry",
    note: "Pastries from the Brunswick bakery.",
  },
  "Custom cakes": {
    category: "custom",
    icon: "custom",
    note: "Custom cakes from Hollaway's Bakery. Call to talk through the order.",
  },
  "Sheet cakes": {
    category: "custom",
    icon: "sheet",
    note: "Sheet cakes, with ready-made cakes also available daily in the bakery case.",
  },
  "Layer cakes": {
    category: "custom",
    icon: "layer",
    note: "Layer cakes from the bakery.",
  },
  "Tiered cakes": {
    category: "custom",
    icon: "tier",
    note: "Tiered cakes require at least two weeks' notice.",
  },
  "Fondant-decorated cakes": {
    category: "custom",
    icon: "fondant",
    note: "Fondant-decorated cakes require at least two weeks' notice.",
  },
}

type IconName = "cupcake" | "pastry" | "custom" | "sheet" | "layer" | "tier" | "fondant"

export function HollawaysBakeryPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

  const [category, setCategory] = useState<CategoryId>("case")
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
        ...(SERVICE_META[name] ?? { category: "custom" as const, icon: "custom" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6EBD8] text-[#3A2418] selection:bg-[#C4A46A]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A46A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3A2418" foreground="#F6EBD8" accent="#C4A46A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#3A2418]/10 bg-[#F6EBD8]/94 backdrop-blur-md" : "border-[#C4A46A]/30 bg-[#FBF6EC]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.25rem] leading-none tracking-[-0.03em]`}>Hollaway&apos;s Bakery</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#A65D5A] uppercase">Brunswick · Golden Isles · Since {lead.foundedYear}</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#3A2418]/72 lg:flex" aria-label="Preview sections">
            <a href="#guide" className="hover:text-[#A65D5A]">
              The guide
            </a>
            <a href="#hours" className="hover:text-[#A65D5A]">
              Hours
            </a>
            <a href="#contact" className="hover:text-[#A65D5A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#3A2418]/18 px-3 text-[11px] font-semibold tracking-[0.14em] uppercase"
            >
              Order
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#3A2418] px-3.5 text-[13px] font-semibold text-[#F6EBD8] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="hollaway-butter pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-center md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#A65D5A] uppercase">
                Coastal Georgia bakery · Coral Park Drive
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,9vw,5.8rem)] leading-[0.9] tracking-[-0.04em]`}>
                Cakes from the case,
                <span className="mt-1 block italic text-[#A65D5A]">and cakes made to order.</span>
              </h1>
              <p className={`${display} pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-xl leading-snug text-[#5A4338] italic`}>
                {lead.tagline}
              </p>
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#5A4338]">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#3A2418] px-6 text-base font-semibold text-[#F6EBD8]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#3A2418]/18 px-6 text-base font-semibold"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside
              ref={parallaxRef}
              className="pv-hero-in pv-hero-in-6 relative border border-[#C4A46A]/40 bg-[#FBF6EC]/90 p-6 shadow-[0_24px_60px_rgba(58,36,24,0.08)]"
            >
              <CakeMark />
              <p className="mt-4 text-[11px] font-semibold tracking-[0.2em] text-[#A65D5A] uppercase">Bakery case</p>
              <p className={`${display} mt-2 text-3xl tracking-[-0.03em]`}>Ready-made cakes and cupcakes, daily.</p>
              <p className="mt-4 text-sm leading-relaxed text-[#5A4338]">
                Tiered cakes and fondant-decorated cakes require at least two weeks&apos; notice.
              </p>
            </aside>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#3A2418] text-[#F6EBD8]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section className="bg-[#A65D5A] text-[#FBF6EC]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#FBF6EC]/80 uppercase">Since {lead.foundedYear}</p>
              <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug md:text-3xl`}>
                Family owned and operated. Over a million cakes and cupcakes made.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="guide" aria-labelledby="hollaway-guide" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A65D5A] uppercase">Ordering guide</p>
              <h2 id="hollaway-guide" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                The bakery case, then custom and tiered cakes.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Bakery case and custom cakes">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`hollaway-tab-${tab.id}`}
                    aria-controls="hollaway-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#3A2418] text-[#F6EBD8]" : "border border-[#3A2418]/12 bg-[#FBF6EC]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            {category === "custom" ? (
              <Reveal className="mt-6 border border-[#C4A46A]/50 bg-[#FBF6EC] p-5">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#A65D5A] uppercase">Two weeks&apos; notice</p>
                <p className={`${display} mt-2 text-2xl tracking-[-0.03em]`}>
                  Tiered cakes and fondant-decorated cakes require at least two weeks&apos; notice.
                </p>
              </Reveal>
            ) : (
              <Reveal className="mt-6 border border-[#3A2418]/10 bg-[#FBF6EC] p-5">
                <p className="text-sm leading-relaxed text-[#5A4338]">
                  Ready-made cakes and cupcakes are available daily in the bakery case.
                </p>
              </Reveal>
            )}
            <div
              id="hollaway-panel"
              role="tabpanel"
              aria-labelledby={`hollaway-tab-${category}`}
              className={`mt-8 grid gap-4 ${category === "case" ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#3A2418]/10 bg-[#FBF6EC] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4A46A]/60"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#A65D5A]/30 text-[#A65D5A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.35rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4338]">{service.note}</p>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal
                  key={point}
                  delay={reduced ? 0 : index * 70}
                  as="li"
                  className="border border-[#3A2418]/10 bg-[#F6EBD8] p-5 text-sm leading-relaxed"
                >
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="hollaway-consult" className="bg-[#EFE0C8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A65D5A] uppercase">Order</p>
              <h2 id="hollaway-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the bakery, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4338]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the bakery number
                to speak with Hollaway&apos;s Bakery directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#3A2418]/10 bg-[#FBF6EC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A65D5A] uppercase">Brunswick, GA</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A4338]">{lead.serviceArea.join(" · ")}</p>
              {lead.hours ? <p className="mt-3 text-sm text-[#5A4338]">{lead.hours}</p> : null}
              <a href={tel} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#3A2418] text-[#F6EBD8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Hollaway&apos;s Bakery</p>
            <p className="mt-2 text-sm text-[#F6EBD8]/65">Brunswick, GA · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6EBD8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Bakery order note" />
    </div>
  )
}

function CakeMark() {
  return (
    <svg viewBox="0 0 240 120" className="h-24 w-full text-[#C4A46A]" fill="none" aria-hidden>
      <path d="M70 88h100v20H70z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M84 88V62h72v26" stroke="currentColor" strokeWidth="1.4" />
      <path d="M98 62V42h44v20" stroke="currentColor" strokeWidth="1.3" />
      <path d="M120 42V24" stroke="#A65D5A" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cupcake: <path d="M8 12h8l-1 8H9L8 12Zm1-2c1-3 5-3 6 0" />,
    pastry: <path d="M6 15c2-7 10-7 12 0H6Zm3-2h6" />,
    custom: <path d="M7 17h10v3H7zM9 17V12h6v5M12 12V8" />,
    sheet: <path d="M5 10h14v8H5z" />,
    layer: <path d="M6 16h12v3H6zM8 16v-4h8v4M10 12V9h4v3" />,
    tier: <path d="M7 17h10v3H7zM9 17v-4h6v4M10 13V9h4v4" />,
    fondant: <path d="M6 16h12v3H6zM8 16V10h8v6M12 10V7" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.hollaway-page { color-scheme: light; }
.hollaway-butter {
  background:
    radial-gradient(circle at 78% 12%, rgba(196,164,106,0.28), transparent 36%),
    radial-gradient(circle at 12% 80%, rgba(166,93,90,0.12), transparent 30%),
    linear-gradient(180deg, #FBF6EC 0%, #F6EBD8 100%);
}
`
