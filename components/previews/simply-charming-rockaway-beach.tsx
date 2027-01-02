"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { ExactTelStickyCall } from "@/components/previews/leads-172-175-call"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "charming-page"
const TEL = "tel:+15038871900"
const HOURS = "Call for current hours"

const THEME: ConsultTheme = {
  ink: "#1F3A3A",
  paper: "#F7F1E8",
  accent: "#C45C4A",
  muted: "#4E5C5A",
  surface: "#FFF9F2",
  field: "#F7F1E8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "handmade", label: "Handmade" },
  { id: "shop", label: "Antiques & jewelry" },
  { id: "garden", label: "Garden pieces" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Handmade gifts": {
    category: "handmade",
    icon: "gift",
    note: "Handmade gifts and handmade treasures at Simply Charming.",
  },
  Antiques: {
    category: "shop",
    icon: "antique",
    note: "Antiques at the Rockaway Beach shop.",
  },
  Jewelry: {
    category: "shop",
    icon: "jewel",
    note: "Jewelry at Simply Charming.",
  },
  Birdbaths: {
    category: "garden",
    icon: "bath",
    note: "Birdbaths at Simply Charming.",
  },
  "Wire art": {
    category: "handmade",
    icon: "wire",
    note: "Wire art at Simply Charming.",
  },
}

type IconName = "gift" | "antique" | "jewel" | "bath" | "wire"

export function SimplyCharmingRockawayBeachPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "handmade" as const, icon: "gift" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)
  const hoursLine = lead.hours ?? HOURS

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F1E8] text-[#1F3A3A] selection:bg-[#C45C4A]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C45C4A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <ExactTelStickyCall tel={TEL} phone={lead.phone} name={lead.businessName} background="#1F3A3A" foreground="#F7F1E8" accent="#C45C4A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#1F3A3A]/10 bg-[#F7F1E8]/94 shadow-[0_12px_40px_rgba(31,58,58,0.1)] backdrop-blur-md" : "border-[#1F3A3A]/10 bg-[#F7F1E8]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.12rem] leading-none tracking-[-0.03em] sm:text-[1.34rem]`}>Simply Charming</p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.18em] text-[#2A6A68] uppercase">
              Gift & antique shop · Rockaway Beach
            </p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1F3A3A]/75 lg:flex" aria-label="Preview sections">
            <a href="#shop" className="transition-colors hover:text-[#C45C4A]">
              The shop
            </a>
            <a href="#visit" className="transition-colors hover:text-[#C45C4A]">
              Visit
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C45C4A]">
              Call
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1F3A3A]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#C45C4A]"
            >
              Note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#1F3A3A] px-3.5 text-[13px] font-semibold tracking-tight whitespace-nowrap text-[#F7F1E8] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="charming-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="charming-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-6 right-0 hidden h-[26rem] w-[26rem] will-change-transform md:block"
            aria-hidden
          >
            <ShoreMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-10 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#2A6A68] uppercase">
                Gift & antique shop · Rockaway Beach, OR
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.45rem,8.2vw,5.4rem)] leading-[0.92] tracking-[-0.045em]`}>
                Handmade treasures,
                <span className="mt-2 block italic text-[#C45C4A]">near the beach.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#4E5C5A]">
                Simply Charming is a gift and antique shop near the beach in Rockaway Beach, owned by Kim Tackett. The shop
                sells handmade treasures, antiques, jewelry, birdbaths, and wire art.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm leading-relaxed text-[#4E5C5A]">{hoursLine}</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#1F3A3A] px-6 text-base font-semibold tracking-tight text-[#F7F1E8] transition hover:-translate-y-0.5 hover:bg-[#2A4C4C]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#1F3A3A]/25 px-6 text-base font-semibold tracking-tight text-[#1F3A3A] transition hover:-translate-y-0.5 hover:border-[#C45C4A] hover:text-[#C45C4A]"
                >
                  Prepare a shop note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#1F3A3A]/12 bg-[#FFF9F2]/90 p-6 shadow-[0_24px_60px_rgba(31,58,58,0.08)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C45C4A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#2A6A68] uppercase">Owner</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.principal}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#4E5C5A] uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#4E5C5A] uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#C45C4A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#4E5C5A] uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">{hoursLine}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-[#1F3A3A]/10 bg-[#1F3A3A]/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#F7F1E8] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#1F3A3A] sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="shop" aria-labelledby="charming-shop" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2A6A68] uppercase">In the shop</p>
              <h2 id="charming-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Handmade gifts, antiques, jewelry, birdbaths, and wire art.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4E5C5A]">
                Unique handmade and antique merchandise, near the beach in Rockaway Beach.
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
                    id={`charming-tab-${tab.id}`}
                    aria-controls="charming-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1F3A3A] text-[#F7F1E8]"
                        : "border border-[#1F3A3A]/15 bg-[#FFF9F2] text-[#1F3A3A] hover:border-[#C45C4A] hover:text-[#C45C4A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="charming-panel" role="tabpanel" aria-labelledby={`charming-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1F3A3A]/10 bg-[#FFF9F2] p-5 shadow-[0_10px_30px_rgba(31,58,58,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C45C4A]/60"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C45C4A]/35 bg-[#F7F1E8] text-[#C45C4A] transition group-hover:bg-[#1F3A3A] group-hover:text-[#F7F1E8]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#2A6A68] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E5C5A]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" aria-labelledby="charming-visit" className="scroll-mt-24 bg-[#1F3A3A] text-[#F7F1E8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8C4A8] uppercase">Rockaway Beach</p>
              <h2 id="charming-visit" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                130 Hwy 101 N, near the beach.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/10 bg-[#274848] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Kim Tackett</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F1E8]/72">Owner of Simply Charming in Rockaway Beach.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#274848] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>{hoursLine}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F1E8]/72">
                  Call the shop for current hours before you visit.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="charming-consult" className="bg-[#EFE4D4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2A6A68] uppercase">Call the shop</p>
              <h2 id="charming-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Simply Charming, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4E5C5A]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the shop number to
                speak with Simply Charming directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#1F3A3A] px-5 text-sm font-semibold text-[#F7F1E8]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1F3A3A]/20 px-5 text-sm font-semibold"
                >
                  Open shop drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="charming-contact" className="scroll-mt-24 border-t border-[#1F3A3A]/10 bg-[#FFF9F2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2A6A68] uppercase">Rockaway Beach, OR</p>
              <h2 id="charming-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Visit the shop on Highway 101.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1F3A3A]/10 bg-[#F7F1E8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2A6A68] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1F3A3A]/10 bg-[#1F3A3A] p-6 text-[#F7F1E8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8C4A8] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E8C4A8]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1F3A3A]/10 bg-[#F7F1E8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2A6A68] uppercase">Hours</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{hoursLine}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1F3A3A] text-[#F7F1E8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Simply Charming</p>
            <p className="mt-2 text-sm text-[#F7F1E8]/65">Kim Tackett · Rockaway Beach, OR</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F1E8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop note" />
    </div>
  )
}

function ShoreMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#2A6A68]/26" fill="none" aria-hidden>
      <path d="M40 250c40-28 80-28 120 0s80 28 120 0 80-28 120 0" stroke="currentColor" strokeWidth="1.6" />
      <path d="M40 286c40-22 80-22 120 0s80 22 120 0 80-22 120 0" stroke="currentColor" strokeWidth="1.2" />
      <path d="M210 92c-28 18-42 46-42 78h84c0-32-14-60-42-78Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M210 170v70" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    gift: <path d="M5 11h14v8H5zM5 11l2-4h10l2 4M12 7v12" />,
    antique: <path d="M8 19h8M9 19V10l3-4 3 4v9M8 13h8" />,
    jewel: <path d="M12 5 7 10l5 9 5-9-5-5Zm-5 5h10" />,
    bath: <path d="M6 13h12v2a6 6 0 0 1-12 0v-2ZM12 13V8M9 8h6" />,
    wire: <path d="M6 18c4-10 8-10 12 0M8 10c2-4 6-4 8 0M12 6v3" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.charming-page { color-scheme: light; }
.charming-wash {
  background:
    radial-gradient(circle at 88% 0%, rgba(42,106,104,0.16), transparent 32%),
    radial-gradient(circle at 8% 90%, rgba(196,92,74,0.14), transparent 30%),
    linear-gradient(180deg, #F7F1E8 0%, #EFE4D4 100%);
}
.charming-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
