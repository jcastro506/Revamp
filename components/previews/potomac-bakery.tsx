"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "potomac-page"

const THEME: ConsultTheme = {
  ink: "#3A2418",
  paper: "#F6EFE4",
  accent: "#9A3B32",
  muted: "#5A4034",
  surface: "#FFFCF7",
  field: "#F6EFE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the case" },
  { id: "bread", label: "Breads & pastry" },
  { id: "cakes", label: "Cakes" },
  { id: "shops", label: "The shops" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Scratch-baked breads and breakfast pastries": { category: "bread", icon: "bread" },
  "Custom wedding, specialty, and celebration cakes": { category: "cakes", icon: "cake" },
  "Coffee cakes, cookies, pies, cupcakes, cheesecakes, and desserts": { category: "bread", icon: "pastry" },
  "Two Pittsburgh-area retail bakery locations (Dormont and Mt. Lebanon)": { category: "shops", icon: "shops" },
}

type IconName = "bread" | "cake" | "pastry" | "shops"

export function PotomacBakeryPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)

  useEffect(() => {
    setMotionReady(!reduced)
  }, [reduced])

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
        ...(SERVICE_META[name] ?? { category: "bread" as const, icon: "bread" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6EFE4] text-[#3A2418] selection:bg-[#E8D3C0] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#9A3B32]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3A2418" foreground="#F6EFE4" accent="#9A3B32" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#3A2418]/10 bg-[#F6EFE4]/94 shadow-[0_10px_30px_rgba(58,36,24,0.08)] backdrop-blur-md" : "border-[#3A2418]/12 bg-[#F6EFE4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.3rem] italic leading-none tracking-[-0.03em]`}>Potomac</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#9A3B32] uppercase">Bakery · Pittsburgh</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#3A2418]/75 lg:flex" aria-label="Preview sections">
            <a href="#case" className="hover:text-[#9A3B32]">
              The case
            </a>
            <a href="#shops" className="hover:text-[#9A3B32]">
              Two shops
            </a>
            <a href="#contact" className="hover:text-[#9A3B32]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#3A2418]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#9A3B32] px-3.5 text-[13px] font-semibold text-[#F6EFE4] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="potomac-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-6 right-2 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <CakeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-12 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#9A3B32] uppercase">
                Pittsburgh · Since {lead.foundedYear}
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-3 text-[clamp(3.8rem,16vw,7.4rem)] leading-[0.8] tracking-[-0.04em] italic`}>
                Potomac
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-3 text-sm font-semibold tracking-[0.24em] uppercase">Bakery</p>
              <div className="mt-5 h-px w-20 bg-[#9A3B32]" aria-hidden />
              <p className={`${display} pv-hero-in pv-hero-in-4 mt-6 max-w-xl text-2xl leading-snug italic md:text-3xl`}>{lead.tagline}</p>
              {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-3 max-w-xl text-base leading-relaxed text-[#5A4034]">{lead.established}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#9A3B32] px-6 text-base font-semibold text-[#F6EFE4]">
                  Call Dormont {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#3A2418]/20 px-6 text-base font-semibold"
                >
                  Prepare a cake note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 border border-[#9A3B32]/30 bg-white/80 p-6 shadow-[0_20px_50px_rgba(58,36,24,0.08)]">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9A3B32] uppercase">Dormont shop</p>
              <p className={`${display} mt-3 text-3xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
              <a href={tel} className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold hover:text-[#9A3B32]">
                {lead.phone}
              </a>
            </aside>
          </div>
        </section>

        {lead.hours ? (
          <section aria-label="Hours" className="bg-[#9A3B32] text-[#F6EFE4]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F6EFE4]/75 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug tracking-[-0.03em] md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section aria-labelledby="potomac-story" className="border-b border-[#3A2418]/10">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <h2 id="potomac-story" className={`${display} text-4xl italic tracking-[-0.03em]`}>
                The bakery
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#3A2418]/10 bg-white p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="case" aria-labelledby="potomac-case">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A3B32] uppercase">In the case</p>
              <h2 id="potomac-case" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.6rem)] italic leading-[0.95] tracking-[-0.04em]`}>
                Breads, cakes, and the two counters.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Bakery categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`potomac-tab-${tab.id}`}
                    aria-controls="potomac-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#3A2418] text-[#F6EFE4]" : "border border-[#3A2418]/15 bg-white hover:border-[#9A3B32]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="potomac-panel" role="tabpanel" aria-labelledby={`potomac-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#3A2418]/10 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#9A3B32]/60"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#9A3B32]/30 bg-[#F6EFE4] text-[#9A3B32]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shops" aria-labelledby="potomac-shops" className="bg-[#EFE3D2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="potomac-shops" className={`${display} text-4xl italic tracking-[-0.03em]`}>
                Two shops
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {(lead.locations ?? []).map((place, index) => (
                <Reveal
                  key={place.label}
                  delay={reduced ? 0 : index * 80}
                  as="article"
                  className={`flex h-full flex-col p-5 ${index === 0 ? "bg-[#3A2418] text-[#F6EFE4]" : "bg-[#F6EFE4]"}`}
                >
                  <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase">{place.label}</h3>
                  <p className="mt-3 text-base leading-relaxed">{place.address}</p>
                  {place.phone ? (
                    <a href={toTelHref(place.phone)} className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold tracking-tight underline-offset-4 hover:underline">
                      {place.phone}
                    </a>
                  ) : null}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="potomac-consult" className="bg-[#F6EFE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A3B32] uppercase">Inquiry</p>
              <h2 id="potomac-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] italic leading-[0.96] tracking-[-0.04em]`}>
                Call a shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4034]">
                This preview form does not send a request to a server. Use it to prepare a call or email about cakes, breads,
                or a visit. The Dormont number is the main line on this preview.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="potomac-contact" className="border-t border-[#3A2418]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <h2 id="potomac-contact" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
                Around the counter
              </h2>
              <p className={`${display} mt-3 text-3xl italic leading-snug tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
              {lead.fax ? (
                <p className="mt-5 text-base">
                  Dormont fax {lead.fax}
                </p>
              ) : null}
              <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#3A2418] text-[#F6EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl italic tracking-[-0.03em]`}>Potomac Bakery</p>
            <p className="mt-2 text-sm text-[#F6EFE4]/65">Pittsburgh, PA · Since 1927</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6EFE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Bakery inquiry" />
    </div>
  )
}

function CakeMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#9A3B32]/25" fill="none" aria-hidden>
      <path d="M70 150h100v40H70z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M82 150V118h76v32" stroke="currentColor" strokeWidth="1.6" />
      <path d="M120 118V86" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="120" cy="78" r="6" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    bread: <path d="M5 14c1-6 13-6 14 0 0 4-3 6-7 6s-7-2-7-6Z" />,
    cake: (
      <>
        <path d="M5 18h14v-6H5z" />
        <path d="M8 12V9h8v3M12 9V6" />
      </>
    ),
    pastry: <path d="M6 16c2-8 10-8 12 0M8 12h8" />,
    shops: (
      <>
        <path d="M4 11 12 5l8 6" />
        <path d="M7 10v9h10v-9" />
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
.potomac-page { color-scheme: light; }
.potomac-wash {
  background:
    radial-gradient(circle at 88% 10%, rgba(154,59,50,0.14), transparent 32%),
    linear-gradient(180deg, #F6EFE4 0%, #EFE3D2 100%);
}
`
