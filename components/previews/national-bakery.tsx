"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "bakery-page"

const THEME: ConsultTheme = {
  ink: "#2A1C14",
  paper: "#FBF6EE",
  accent: "#8E2F2A",
  muted: "#5A4338",
  surface: "#FFFcf7",
  field: "#FBF6EE",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "oven", label: "From the oven" },
  { id: "cakes", label: "Cakes" },
  { id: "deli", label: "The deli" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Scratch-baked breads, hard rolls, buns, and seasonal loaves": { category: "oven", icon: "bread" },
  "Tortes, pies, cupcakes, cookies, donuts, danishes, coffee cakes, and seasonal paczki": { category: "oven", icon: "pastry" },
  "Custom special-occasion, birthday, graduation, and wedding cakes": { category: "cakes", icon: "cake" },
  "Full-service deli (including Badger Ham) for dine-in or carry-out": { category: "deli", icon: "deli" },
  "Three Milwaukee-area retail locations (Milwaukee, Brookfield, Greendale)": { category: "deli", icon: "shops" },
}

type IconName = "bread" | "pastry" | "cake" | "deli" | "shops"

export function NationalBakeryPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "oven" as const, icon: "bread" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)
  const special = lead.differentiators.find((point) => point.startsWith("Daily special"))
  const story = lead.differentiators.filter((point) => point !== special)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#FBF6EE] text-[#2A1C14] selection:bg-[#F0D2C4] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8E2F2A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A1C14" foreground="#FBF6EE" accent="#C46A4A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#2A1C14]/10 bg-[#FBF6EE]/94 shadow-[0_10px_30px_rgba(42,28,20,0.08)] backdrop-blur-md" : "border-[#2A1C14]/12 bg-[#FBF6EE]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.3rem] italic leading-none tracking-[-0.03em]`}>National</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#8E2F2A] uppercase">Bakery & Deli · Milwaukee</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A1C14]/75 lg:flex" aria-label="Preview sections">
            <a href="#case" className="hover:text-[#8E2F2A]">
              The case
            </a>
            <a href="#shops" className="hover:text-[#8E2F2A]">
              Shops
            </a>
            <a href="#contact" className="hover:text-[#8E2F2A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#2A1C14]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#8E2F2A] px-3.5 text-[13px] font-semibold text-[#FBF6EE] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="bakery-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-4 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <LoafMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-12 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#8E2F2A] uppercase">
                Milwaukee · Since {lead.foundedYear}
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-3 text-[clamp(4rem,16vw,7.6rem)] leading-[0.8] tracking-[-0.04em] italic`}>
                National
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-3 text-sm font-semibold tracking-[0.24em] uppercase">Bakery & Deli</p>
              <div className="mt-5 h-px w-24 bg-[#8E2F2A]" aria-hidden />
              <div className="mt-1 h-px w-24 bg-[#8E2F2A]" aria-hidden />
              <p className={`${display} pv-hero-in pv-hero-in-4 mt-6 max-w-xl text-2xl leading-snug italic md:text-3xl`}>{lead.tagline}</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#8E2F2A] px-6 text-base font-semibold text-[#FBF6EE]">
                  Call Milwaukee {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#2A1C14]/20 px-6 text-base font-semibold"
                >
                  Prepare a cake or deli note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 border border-[#8E2F2A]/30 bg-white/80 p-6 shadow-[0_20px_50px_rgba(42,28,20,0.08)]">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8E2F2A] uppercase">Milwaukee shop</p>
              <p className={`${display} mt-3 text-3xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
              <a href={tel} className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold hover:text-[#8E2F2A]">
                {lead.phone}
              </a>
            </aside>
          </div>
        </section>

        {special ? (
          <section aria-label="Daily special" className="bg-[#8E2F2A] text-[#FBF6EE]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#FBF6EE]/75 uppercase">Daily special</p>
                <p className={`${display} mt-3 max-w-3xl text-3xl leading-snug tracking-[-0.03em] md:text-4xl`}>{special}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section aria-labelledby="bakery-story" className="border-b border-[#2A1C14]/10">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <h2 id="bakery-story" className={`${display} text-4xl italic tracking-[-0.03em]`}>
                The bakery
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 md:grid-cols-3">
              {story.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#2A1C14]/10 bg-white p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="case" aria-labelledby="bakery-case">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E2F2A] uppercase">In the case</p>
              <h2 id="bakery-case" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.6rem)] italic leading-[0.95] tracking-[-0.04em]`}>
                Breads, cakes, and the deli counter.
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
                    id={`bakery-tab-${tab.id}`}
                    aria-controls="bakery-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#2A1C14] text-[#FBF6EE]" : "border border-[#2A1C14]/15 bg-white hover:border-[#8E2F2A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="bakery-panel" role="tabpanel" aria-labelledby={`bakery-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#2A1C14]/10 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#8E2F2A]/60"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#8E2F2A]/30 bg-[#FBF6EE] text-[#8E2F2A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shops" aria-labelledby="bakery-shops" className="bg-[#F3E6D4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="bakery-shops" className={`${display} text-4xl italic tracking-[-0.03em]`}>
                Three shops
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {(lead.locations ?? []).map((place, index) => (
                <Reveal
                  key={place.label}
                  delay={reduced ? 0 : index * 80}
                  as="article"
                  className={`flex h-full flex-col p-5 ${index === 0 ? "bg-[#2A1C14] text-[#FBF6EE]" : "bg-[#FBF6EE]"}`}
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

        <section aria-labelledby="bakery-consult" className="bg-[#FBF6EE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E2F2A] uppercase">Inquiry</p>
              <h2 id="bakery-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] italic leading-[0.96] tracking-[-0.04em]`}>
                Call a shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4338]">
                This preview form does not send a request to a server. Use it to prepare a call or email about cakes, the
                deli, or a visit. The Milwaukee number is the main line on this preview.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="bakery-contact" className="border-t border-[#2A1C14]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <h2 id="bakery-contact" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
                Around the counter
              </h2>
              <p className={`${display} mt-3 text-3xl italic leading-snug tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
              <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A1C14] text-[#FBF6EE]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl italic tracking-[-0.03em]`}>National Bakery & Deli</p>
            <p className="mt-2 text-sm text-[#FBF6EE]/65">Milwaukee, WI · Since 1925</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#FBF6EE]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Bakery inquiry" />
    </div>
  )
}

function LoafMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#8E2F2A]/25" fill="none" aria-hidden>
      <path d="M40 140c10-50 150-50 160 0 0 28-30 46-80 46s-80-18-80-46Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M78 118c8 10 18 10 26 0M118 114c8 10 18 10 26 0" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    bread: <path d="M5 14c1-6 13-6 14 0 0 4-3 6-7 6s-7-2-7-6Z" />,
    pastry: <path d="M6 16c2-8 10-8 12 0M8 12h8" />,
    cake: (
      <>
        <path d="M5 18h14v-6H5z" />
        <path d="M8 12V9h8v3M12 9V6" />
      </>
    ),
    deli: <path d="M4 10h16v8H4zM7 10V7h10v3" />,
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
.bakery-page { color-scheme: light; }
.bakery-wash {
  background:
    radial-gradient(circle at 85% 8%, rgba(196,106,74,0.16), transparent 30%),
    linear-gradient(180deg, #FBF6EE 0%, #F6EBDD 100%);
}
`
