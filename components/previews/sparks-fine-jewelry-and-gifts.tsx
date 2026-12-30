"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "sparks-page"
const TEL = "tel:+15013152178"

const THEME: ConsultTheme = {
  ink: "#141820",
  paper: "#F6F1E8",
  accent: "#8A6A3B",
  muted: "#5C5348",
  surface: "#FBF7F0",
  field: "#F6F1E8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "jewelry", label: "Jewelry & Watches" },
  { id: "repair", label: "Repair" },
  { id: "gifts", label: "Layaway & Gifts" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Fine jewelry": {
    category: "jewelry",
    icon: "gem",
    note: "Fine jewelry, including new, estate, and consignment pieces.",
  },
  Watches: {
    category: "jewelry",
    icon: "watch",
    note: "Watches at Sparks Fine Jewelry & Gifts in Benton.",
  },
  "Estate and consignment jewelry": {
    category: "jewelry",
    icon: "estate",
    note: "Estate and consignment jewelry alongside new pieces.",
  },
  "In-house jewelry and watch repair": {
    category: "repair",
    icon: "repair",
    note: "In-house jewelry and watch repair by master jeweler Sherman Sparks.",
  },
  "Watch batteries": {
    category: "repair",
    icon: "battery",
    note: "Watch batteries at the Benton store.",
  },
  Layaway: {
    category: "gifts",
    icon: "layaway",
    note: "Layaway at Sparks Fine Jewelry & Gifts.",
  },
  "Gift wrapping": {
    category: "gifts",
    icon: "gift",
    note: "Free gift wrapping.",
  },
}

type IconName = "gem" | "watch" | "estate" | "repair" | "battery" | "layaway" | "gift"

const HOURS_ROWS = [
  { day: "Tuesday–Friday", time: "10 AM–6 PM" },
  { day: "Saturday", time: "10 AM–3 PM" },
] as const

export function SparksFineJewelryAndGiftsPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

  const [category, setCategory] = useState<CategoryId>("jewelry")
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
        ...(SERVICE_META[name] ?? { category: "jewelry" as const, icon: "gem" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div
      className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6F1E8] text-[#141820] selection:bg-[#C4A46A]/30 ${reduced ? "" : "pv-on"}`}
    >
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A46A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#141820" foreground="#F6F1E8" accent="#C4A46A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4A46A]/25 bg-[#141820]/94 shadow-[0_12px_40px_rgba(20,24,32,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#141820]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F6F1E8] sm:text-[1.3rem]`}>
              Sparks
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Fine Jewelry · Benton</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6F1E8]/78 lg:flex" aria-label="Preview sections">
            <a href="#store" className="transition-colors hover:text-[#C4A46A]">
              Store
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C4A46A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A46A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A46A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6F1E8] uppercase transition hover:border-[#C4A46A] hover:bg-[#C4A46A]/10 sm:px-3.5 sm:text-[12px]"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A46A] px-3.5 text-[13px] font-semibold text-[#141820] transition hover:bg-[#D4B67A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#141820] text-[#F6F1E8]">
          <div className="sparks-velvet pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-6 -right-8 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <GemMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-20 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#C4A46A] uppercase">
                Jewelry & gifts · Benton, Arkansas
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-xl text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Sparks Fine Jewelry
                <span className="mt-2 block italic text-[#E4D2A8]">& Gifts</span>
              </h1>
              <p className={`${display} pv-hero-in pv-hero-in-3 mt-5 max-w-xl text-2xl leading-snug italic text-[#F6F1E8]/88`}>
                {lead.tagline}
              </p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.04em] text-[#F6F1E8]/72">
                  {lead.principal} bought the business in 2018.
                </p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A46A] px-6 text-base font-semibold text-[#141820] transition hover:-translate-y-0.5 hover:bg-[#D4B67A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6F1E8]/30 px-6 text-base font-semibold text-[#F6F1E8] transition hover:-translate-y-0.5 hover:border-[#C4A46A] hover:text-[#C4A46A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>

            <aside className="pv-hero-in relative border border-[#C4A46A]/35 bg-[#1C2230]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A46A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Historic downtown</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>60+</p>
              <p className="mt-1 text-sm text-[#F6F1E8]/72">Years serving Benton-area residents</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6F1E8]/55 uppercase">Store</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6F1E8]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C4A46A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6F1E8]/55 uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="hours" className="scroll-mt-24 bg-[#C4A46A] text-[#141820]">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#141820]/70 uppercase">Hours</p>
              <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
            </Reveal>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {HOURS_ROWS.map((row, index) => (
                <Reveal key={row.day} delay={reduced ? 0 : index * 60} as="li" className="border border-[#141820]/15 bg-[#F6F1E8]/35 px-5 py-4">
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase">{row.day}</p>
                  <p className={`${display} mt-2 text-2xl leading-snug`}>{row.time}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#1C2230] text-[#F6F1E8]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">In-house repair</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>
                Master jeweler Sherman Sparks, with over 40 years in the jewelry business.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">The cases</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>New, estate, and consignment jewelry.</p>
            </Reveal>
          </div>
        </section>

        <section id="store" aria-labelledby="sparks-store" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A3B] uppercase">The store</p>
              <h2 id="sparks-store" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Fine jewelry, watches, in-house repair, layaway, and gift wrapping.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Store services">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`sparks-tab-${tab.id}`}
                    aria-controls="sparks-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#141820] text-[#F6F1E8]"
                        : "border border-[#141820]/15 bg-[#FBF7F0] hover:border-[#C4A46A]/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="sparks-panel"
              role="tabpanel"
              aria-labelledby={`sparks-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#141820]/10 bg-[#FBF7F0] p-6 shadow-[0_12px_30px_rgba(20,24,32,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A46A]/55"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A46A]/40 bg-[#F6F1E8] text-[#8A6A3B]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C5348]">{service.note}</p>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal
                  key={point}
                  delay={reduced ? 0 : index * 70}
                  as="li"
                  className="border border-[#141820]/10 bg-[#F6F1E8] p-5 text-sm leading-relaxed"
                >
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="sparks-consult" className="bg-[#E8DCC8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A3B] uppercase">Call the store</p>
              <h2 id="sparks-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Sparks, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C5348]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Sparks Fine Jewelry &
                Gifts in Benton.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#141820]/10 bg-[#FBF7F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A3B] uppercase">Benton, AR</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5C5348]">{lead.serviceArea.join(" · ")}</p>
              {lead.hours ? <p className="mt-3 text-sm leading-relaxed text-[#5C5348]">{lead.hours}</p> : null}
              {lead.established ? <p className="mt-3 text-sm leading-relaxed text-[#5C5348]">{lead.established}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#141820] text-[#F6F1E8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Sparks Fine Jewelry & Gifts</p>
            <p className="mt-2 text-sm text-[#F6F1E8]/65">Benton, AR · Historic downtown</p>
          </div>
          <PreviewCredit
            slug={lead.slug}
            className="max-w-md text-xs leading-7 text-[#F6F1E8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Jewelry preview note"
      />
    </div>
  )
}

function GemMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <path d="M120 36 188 92 120 204 52 92 120 36Z" stroke="#C4A46A" strokeWidth="1.4" opacity="0.5" />
      <path d="M52 92h136M120 36v168M84 92 120 204 156 92" stroke="#C4A46A" strokeWidth="1" opacity="0.28" />
      <circle cx="120" cy="92" r="10" stroke="#F6F1E8" strokeWidth="1" opacity="0.25" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    gem: <path d="M12 4 19 9 12 20 5 9 12 4Z" />,
    watch: <path d="M9 4h6v3H9zM9 17h6v3H9zM8 8h8v8H8z" />,
    estate: <path d="M6 10h12v8H6zM8 10V8h8v2" />,
    repair: <path d="M14 6a4 4 0 0 1 4 4l-7 7-3-3 7-7a4 4 0 0 1-1-1Z" />,
    battery: <path d="M8 8h8v10H8zM10 6h4v2h-4z" />,
    layaway: <path d="M6 7h12v12H6zM9 11h6M9 14h4" />,
    gift: <path d="M5 11h14v8H5zM12 11v8M5 11c0-2 2-4 4-3 1-2 5-2 6 0 2-1 4 1 4 3" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.sparks-page { color-scheme: light; }
.sparks-velvet {
  background:
    radial-gradient(circle at 18% 16%, rgba(196,164,106,0.18), transparent 32%),
    radial-gradient(circle at 86% 10%, rgba(246,241,232,0.08), transparent 28%),
    repeating-linear-gradient(90deg, rgba(196,164,106,0.05) 0 1px, transparent 1px 28px),
    linear-gradient(180deg, #141820 0%, #1C2230 100%);
}
`
