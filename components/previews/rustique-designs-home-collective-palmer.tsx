"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "rustique-page"
const TEL = "tel:+19078547384"

const THEME: ConsultTheme = {
  ink: "#2A241C",
  paper: "#F3EBDD",
  accent: "#6B7A4A",
  muted: "#5A5146",
  surface: "#FBF6EE",
  field: "#F3EBDD",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "home", label: "Home & bath" },
  { id: "gifts", label: "Gifts" },
  { id: "makers", label: "Local makers" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Home décor": {
    category: "home",
    icon: "decor",
    note: "Home décor at Rustique Designs Home Collective in Palmer.",
  },
  Gifts: {
    category: "gifts",
    icon: "gift",
    note: "Gifts at the Palmer boutique.",
  },
  "Bath items": {
    category: "home",
    icon: "bath",
    note: "Bath items at Rustique Designs Home Collective.",
  },
  "Products from local Alaskan makers and artisans": {
    category: "makers",
    icon: "maker",
    note: "Products from local Alaskan makers and artisans.",
  },
}

type IconName = "decor" | "gift" | "bath" | "maker"

const HOURS_ROWS = [
  { day: "Monday–Tuesday", time: "Closed" },
  { day: "Wednesday–Friday", time: "10 a.m.–6 p.m." },
  { day: "Weekend", time: "Call for weekend hours" },
] as const

export function RustiqueDesignsHomeCollectivePalmerPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "home" as const, icon: "decor" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EBDD] text-[#2A241C] selection:bg-[#6B7A4A]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A574]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A241C" foreground="#F3EBDD" accent="#C4A574" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4A574]/25 bg-[#2A241C]/94 shadow-[0_12px_40px_rgba(28,22,16,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#2A241C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.02rem] leading-none tracking-[-0.03em] text-[#F3EBDD] sm:text-[1.22rem]`}>
              Rustique Designs
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">Home Collective · Palmer</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EBDD]/78 lg:flex" aria-label="Preview sections">
            <a href="#shop" className="transition-colors hover:text-[#C4A574]">
              The shop
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C4A574]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A574]">
              Visit
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A574]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EBDD] uppercase transition hover:border-[#C4A574] hover:bg-[#C4A574]/10 sm:px-3.5 sm:text-[12px]"
            >
              <span className="sm:hidden">Note</span>
              <span className="hidden sm:inline">Shop note</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#6B7A4A] px-3.5 text-[13px] font-semibold tracking-tight text-[#F3EBDD] transition hover:bg-[#7B8A5A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A241C] text-[#F3EBDD]">
          <div className="rustique-linen pointer-events-none absolute inset-0" aria-hidden />
          <div className="rustique-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-6 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <CollectiveMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A574] uppercase">
                Home décor & gift boutique · Palmer, AK
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.5rem,7.8vw,5.3rem)] leading-[0.9] tracking-[-0.045em]`}>
                Almost 50 local makers,
                <span className="mt-2 block italic text-[#E4D2B0]">under one Palmer roof.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EBDD]/80">
                Rustique Designs Home Collective is a woman-owned boutique-style gift and home shop in Palmer, home to
                almost 50 local Alaskan makers and artisans.
              </p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.04em] text-[#F3EBDD]/72">
                  Owner {lead.principal} creates her own artwork.
                </p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#6B7A4A] px-6 text-base font-semibold tracking-tight text-[#F3EBDD] transition hover:-translate-y-0.5 hover:bg-[#7B8A5A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EBDD]/30 px-6 text-base font-semibold tracking-tight text-[#F3EBDD] transition hover:-translate-y-0.5 hover:border-[#C4A574] hover:text-[#C4A574]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A574]/35 bg-[#3A3228]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A574]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">S Trunk Road</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Woman-owned</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EBDD]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EBDD]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A574]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F3EBDD]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2A241C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EBDD]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="shop" aria-labelledby="rustique-shop" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B7A4A] uppercase">The shop</p>
              <h2 id="rustique-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Home décor, gifts, bath items, and local makers.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A5146]">
                Filter the published floor of the Palmer boutique.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`rustique-tab-${tab.id}`}
                    aria-controls="rustique-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#2A241C] text-[#F3EBDD]"
                        : "border border-[#2A241C]/15 bg-[#FBF6EE] text-[#2A241C] hover:border-[#6B7A4A] hover:text-[#6B7A4A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="rustique-panel" role="tabpanel" aria-labelledby={`rustique-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#2A241C]/10 bg-[#FBF6EE] p-5 shadow-[0_10px_30px_rgba(42,36,28,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#6B7A4A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#6B7A4A]/40 bg-[#F3EBDD] text-[#6B7A4A] transition group-hover:bg-[#2A241C] group-hover:text-[#C4A574]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A5146]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#3A3228] text-[#F3EBDD]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-center">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A574] uppercase">The collective</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Home to almost 50 local makers and artisans.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F3EBDD]/76">
                The Palmer shop carries products from local Alaskan makers and artisans. Owner Ashleigh Bruneau creates
                her own artwork.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <div className="grid grid-cols-2 gap-3">
                {["Home décor", "Gifts", "Bath items", "Local makers"].map((item) => (
                  <div key={item} className="border border-[#C4A574]/30 bg-[#2A241C] px-4 py-6">
                    <p className={`${display} text-xl tracking-[-0.03em]`}>{item}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="hours" aria-labelledby="rustique-hours" className="scroll-mt-24 bg-[#E7DCC8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B7A4A] uppercase">Palmer hours</p>
              <h2 id="rustique-hours" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Wednesday–Friday, then call for the weekend.
              </h2>
            </Reveal>
            <div className="mt-8 overflow-hidden border border-[#2A241C]/12 bg-[#FBF6EE]">
              {HOURS_ROWS.map((row) => (
                <div key={row.day} className="flex items-center justify-between gap-4 border-b border-[#2A241C]/10 px-5 py-4 last:border-b-0">
                  <p className="text-sm font-semibold tracking-[0.04em]">{row.day}</p>
                  <p className="text-right text-sm text-[#5A5146]">{row.time}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#5A5146]">Saturday hours are not confirmed. Call for weekend hours.</p>
          </div>
        </section>

        <section aria-labelledby="rustique-consult" className="bg-[#F3EBDD]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B7A4A] uppercase">Call the shop</p>
              <h2 id="rustique-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Rustique Designs, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A5146]">
                This preview form does not send a request to a server. Call {lead.phone} to reach the Palmer shop.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#2A241C]/10 bg-[#FBF6EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B7A4A] uppercase">Palmer, AK · Mat-Su Valley</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A5146]">{lead.serviceArea.join(" · ")}</p>
              {lead.principal ? (
                <p className="mt-3 text-sm leading-relaxed text-[#5A5146]">
                  Woman-owned. Owner {lead.principal} creates her own artwork.
                </p>
              ) : null}
              {lead.hours ? <p className="mt-3 text-sm leading-relaxed text-[#5A5146]">{lead.hours}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A241C] text-[#F3EBDD]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Rustique Designs Home Collective</p>
            <p className="mt-2 text-sm text-[#F3EBDD]/65">Palmer, AK · Woman-owned boutique</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EBDD]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop note" />
    </div>
  )
}

function CollectiveMark() {
  return (
    <svg viewBox="0 0 280 280" className="h-full w-full" fill="none" aria-hidden>
      <rect x="48" y="58" width="78" height="96" stroke="#C4A574" strokeWidth="1.4" opacity="0.4" />
      <rect x="138" y="42" width="86" height="112" stroke="#F3EBDD" strokeWidth="1.3" opacity="0.22" />
      <rect x="78" y="148" width="124" height="78" stroke="#6B7A4A" strokeWidth="1.4" opacity="0.4" />
      <path d="M62 86h50M62 104h36M154 72h54M154 92h40" stroke="#C4A574" strokeWidth="1.1" opacity="0.35" />
      <circle cx="198" cy="196" r="28" stroke="#E4D2B0" strokeWidth="1.2" opacity="0.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    decor: (
      <>
        <path d="M5 18h14" />
        <path d="M8 18V9l4-4 4 4v9" />
      </>
    ),
    gift: <path d="M5 11h14v8H5zM12 11v8M5 11c0-2 2-4 4-3 1-2 5-2 6 0 2-1 4 1 4 3" />,
    bath: (
      <>
        <path d="M5 12h14v3a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-3Z" />
        <path d="M8 12V8a2 2 0 0 1 2-2" />
      </>
    ),
    maker: (
      <>
        <circle cx="12" cy="8" r="2.4" />
        <path d="M7 19c.8-3.4 2.6-5 5-5s4.2 1.6 5 5" />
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
.rustique-page { color-scheme: light; }
.rustique-linen {
  background:
    radial-gradient(circle at 16% 20%, rgba(196,165,116,0.16), transparent 28%),
    radial-gradient(circle at 82% 70%, rgba(107,122,74,0.16), transparent 30%),
    repeating-linear-gradient(0deg, rgba(243,235,221,0.04) 0 1px, transparent 1px 18px),
    linear-gradient(180deg, #2A241C 0%, #3A3228 100%);
}
.rustique-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
