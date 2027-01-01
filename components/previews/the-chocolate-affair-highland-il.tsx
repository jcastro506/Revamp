"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "affair-page"
const TEL = "tel:+16186549340"

const THEME: ConsultTheme = {
  ink: "#2C1810",
  paper: "#F7EFE4",
  accent: "#8B3A3A",
  muted: "#5C4036",
  surface: "#FBF6EE",
  field: "#F7EFE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "candy", label: "Chocolate & candy" },
  { id: "gifts", label: "Gifts" },
  { id: "send", label: "Pickup & shipping" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Handmade small-batch chocolates": {
    category: "candy",
    icon: "batch",
    note: "Handmade small-batch chocolates from The Chocolate Affair.",
  },
  "Seasonal candies": {
    category: "candy",
    icon: "season",
    note: "Seasonal candies from the Highland shop.",
  },
  "Sugar-free candies": {
    category: "candy",
    icon: "plain",
    note: "Sugar-free candies, listed with the shop’s handmade work.",
  },
  "Locally made gifts": {
    category: "gifts",
    icon: "gift",
    note: "Locally made gifts from The Chocolate Affair.",
  },
  "Custom candy and gifts": {
    category: "gifts",
    icon: "custom",
    note: "Custom candy and gifts.",
  },
  "Curbside pickup": {
    category: "send",
    icon: "curb",
    note: "Curbside pickup in Highland.",
  },
  "Local Highland delivery": {
    category: "send",
    icon: "local",
    note: "Local Highland delivery.",
  },
  "Nationwide shipping": {
    category: "send",
    icon: "ship",
    note: "Nationwide shipping from the Highland shop.",
  },
}

type IconName = "batch" | "season" | "plain" | "gift" | "custom" | "curb" | "local" | "ship"

const HOURS_ROWS = [
  { day: "Monday–Friday", time: "10 a.m.–6 p.m." },
  { day: "Saturday", time: "10 a.m.–2 p.m." },
  { day: "Sunday", time: "Closed" },
] as const

export function TheChocolateAffairPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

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
        ...(SERVICE_META[name] ?? { category: "candy" as const, icon: "batch" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7EFE4] text-[#2C1810] selection:bg-[#8B3A3A]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A46A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2C1810" foreground="#F7EFE4" accent="#C4A46A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4A46A]/25 bg-[#2C1810]/94 shadow-[0_12px_40px_rgba(28,12,8,0.3)] backdrop-blur-md"
            : "border-white/10 bg-[#2C1810]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F7EFE4] sm:text-[1.35rem]`}>
              The Chocolate Affair
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Highland · Broadway</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F7EFE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#shop" className="transition-colors hover:text-[#C4A46A]">
              The shop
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
              className="inline-flex min-h-11 items-center border border-[#C4A46A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F7EFE4] uppercase transition hover:border-[#C4A46A] hover:bg-[#C4A46A]/10"
            >
              Shop note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A46A] px-3.5 text-[13px] font-semibold tracking-tight text-[#2C1810] transition hover:bg-[#D4B47A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2C1810] text-[#F7EFE4]">
          <div className="affair-cocoa pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-6 -right-8 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <BoxMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A46A] uppercase">
                Chocolate & candy · Highland, IL
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.4vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Handmade
                <span className="mt-2 block italic text-[#E4C99A]">small-batch chocolates.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F7EFE4]/78">
                The Chocolate Affair makes small-batch handmade chocolates, seasonal and sugar-free candies, and locally
                made gifts. The shop is celebrating 25 years in business.
              </p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#F7EFE4]/68">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A46A] px-6 text-base font-semibold tracking-tight text-[#2C1810] transition hover:-translate-y-0.5 hover:bg-[#D4B47A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F7EFE4]/30 px-6 text-base font-semibold tracking-tight transition hover:-translate-y-0.5 hover:border-[#C4A46A] hover:text-[#C4A46A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A46A]/35 bg-[#3A2218]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A46A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">25 years</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>1011 Broadway</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7EFE4]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7EFE4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C4A46A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F7EFE4]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2C1810] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F7EFE4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#8B3A3A] text-[#F7EFE4]">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F7EFE4]/75 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {HOURS_ROWS.map((row, index) => (
                  <Reveal key={row.day} delay={reduced ? 0 : index * 60} as="li" className="border border-[#F7EFE4]/20 bg-[#2C1810]/25 px-5 py-4">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase">{row.day}</p>
                    <p className={`${display} mt-2 text-2xl leading-snug`}>{row.time}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="bg-[#3A2218] text-[#F7EFE4]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-3">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Pickup</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>Curbside pickup</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Local</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>Local Highland delivery</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 140}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Farther afield</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>Nationwide shipping</p>
            </Reveal>
          </div>
        </section>

        <section id="shop" aria-labelledby="affair-shop" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B3A3A] uppercase">The shop</p>
              <h2 id="affair-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Chocolates, seasonal and sugar-free candies, gifts, and how they travel.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4036]">
                Filter the published offerings. Specific chocolate names and flavors are not listed here.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop offerings">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`affair-tab-${tab.id}`}
                    aria-controls="affair-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#2C1810] text-[#F7EFE4]"
                        : "border border-[#2C1810]/15 bg-[#FBF6EE] hover:border-[#8B3A3A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="affair-panel" role="tabpanel" aria-labelledby={`affair-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="group h-full border border-[#2C1810]/10 bg-[#FBF6EE] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#8B3A3A]/60"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A46A]/50 bg-[#F7EFE4] text-[#8B3A3A] transition group-hover:bg-[#2C1810] group-hover:text-[#C4A46A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C4036]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="affair-consult" className="bg-[#EFE4D4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B3A3A] uppercase">Call the shop</p>
              <h2 id="affair-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call The Chocolate Affair, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C4036]">
                This preview form does not send a request to a server. Call {lead.phone} to reach the Highland shop.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#2C1810] px-5 text-sm font-semibold text-[#F7EFE4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="affair-contact" className="scroll-mt-24 border-t border-[#2C1810]/10 bg-[#FBF6EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B3A3A] uppercase">Highland, IL</p>
              <h2 id="affair-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-3 text-sm text-[#5C4036]">{lead.serviceArea.join(" · ")}</p>
              {lead.hours ? <p className="mt-3 text-sm leading-relaxed text-[#5C4036]">{lead.hours}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2C1810] text-[#F7EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>The Chocolate Affair</p>
            <p className="mt-2 text-sm text-[#F7EFE4]/65">Highland, IL · Celebrating 25 years</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7EFE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop note" />
    </div>
  )
}

function BoxMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <rect x="48" y="62" width="144" height="116" stroke="#C4A46A" strokeWidth="1.4" opacity="0.4" />
      <path d="M48 92h144" stroke="#E4C99A" strokeWidth="1.2" opacity="0.35" />
      <circle cx="92" cy="128" r="14" stroke="#C4A46A" strokeWidth="1.2" opacity="0.4" />
      <circle cx="120" cy="128" r="14" stroke="#E4C99A" strokeWidth="1.2" opacity="0.35" />
      <circle cx="148" cy="128" r="14" stroke="#C4A46A" strokeWidth="1.2" opacity="0.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    batch: (
      <>
        <rect x="5" y="8" width="14" height="10" />
        <path d="M8 8V6h8v2" />
      </>
    ),
    season: <path d="M12 4v3M12 17v3M4 12h3M17 12h3M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2" />,
    plain: <circle cx="12" cy="12" r="6" />,
    gift: <path d="M5 11h14v8H5zM5 11V8h14v3M12 8v11" />,
    custom: <path d="M7 7h10v10H7zM10 12h4" />,
    curb: <path d="M4 16h16M7 16V9h10v7M9 9V7h6v2" />,
    local: <path d="M12 20s6-5.2 6-9a6 6 0 1 0-12 0c0 3.8 6 9 6 9Z" />,
    ship: <path d="M4 15h16l-2 4H6l-2-4ZM7 15V8h10v7" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.affair-page { color-scheme: light; }
.affair-cocoa {
  background:
    radial-gradient(circle at 16% 16%, rgba(196,164,106,0.18), transparent 32%),
    radial-gradient(circle at 86% 8%, rgba(139,58,58,0.18), transparent 28%),
    repeating-linear-gradient(135deg, rgba(228,201,154,0.05) 0 1px, transparent 1px 26px),
    linear-gradient(180deg, #2C1810 0%, #3A2218 100%);
}
`
