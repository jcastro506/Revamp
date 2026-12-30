"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "msm-page"
const TEL = "tel:+17124892601"

const THEME: ConsultTheme = {
  ink: "#3A2218",
  paper: "#F6EDE0",
  accent: "#9C2F2A",
  muted: "#5C4336",
  surface: "#FBF6EE",
  field: "#F6EDE0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the kitchen" },
  { id: "catering", label: "Catering" },
  { id: "meals", label: "Breakfast & Lunch" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Event catering": {
    category: "catering",
    icon: "platter",
    note: "Event catering from Main Street Market in Panama.",
  },
  "Customized menu planning": {
    category: "catering",
    icon: "menu",
    note: "Customized menu planning for the occasion.",
  },
  "Menu tastings": {
    category: "catering",
    icon: "taste",
    note: "Menu tastings with Main Street Market.",
  },
  Breakfast: {
    category: "meals",
    icon: "sunrise",
    note: "Breakfast at 202 Main Street in Panama.",
  },
  Lunch: {
    category: "meals",
    icon: "plate",
    note: "Lunch at Main Street Market.",
  },
}

type IconName = "platter" | "menu" | "taste" | "sunrise" | "plate"

export function MainStreetMarketPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "catering" as const, icon: "platter" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6EDE0] text-[#3A2218] selection:bg-[#9C2F2A]/20 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A15A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3A2218" foreground="#F6EDE0" accent="#C4A15A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A15A]/25 bg-[#2A1812]/94 shadow-[0_12px_40px_rgba(42,24,18,0.28)] backdrop-blur-md" : "border-white/10 bg-[#2A1812]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F6EDE0] sm:text-[1.35rem]`}>
              Main Street Market
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Panama, IA · Since 1999</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6EDE0]/78 lg:flex" aria-label="Preview sections">
            <a href="#kitchen" className="transition-colors hover:text-[#C4A15A]">
              Kitchen
            </a>
            <a href="#owners" className="transition-colors hover:text-[#C4A15A]">
              Owners
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6EDE0] uppercase transition hover:border-[#C4A15A] hover:bg-[#C4A15A]/10 sm:px-3.5 sm:text-[12px]"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#9C2F2A] px-3.5 text-[13px] font-semibold tracking-tight text-[#F6EDE0] transition hover:bg-[#B43A34] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6EDE0] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A1812] text-[#F6EDE0]">
          <div className="msm-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="msm-grain pointer-events-none absolute inset-0" aria-hidden />
          <p className={`${display} pointer-events-none absolute -right-4 top-8 hidden text-[11rem] leading-none tracking-[-0.08em] text-[#C4A15A]/12 md:block`} aria-hidden>
            1999
          </p>
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-8 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <MarketMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A15A] uppercase">
                Catering & restaurant · Panama, IA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,8.5vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Serving every occasion since 1999.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F6EDE0]/78">
                Main Street Market prepares food from scratch, using family recipes from the owners, Tracey and Allen
                Kenkel.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#9C2F2A] px-6 text-base font-semibold tracking-tight text-[#F6EDE0] transition hover:-translate-y-0.5 hover:bg-[#B43A34] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F6EDE0]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6EDE0]/30 px-6 text-base font-semibold tracking-tight text-[#F6EDE0] transition hover:-translate-y-0.5 hover:border-[#C4A15A] hover:text-[#C4A15A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4A15A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#C4A15A]/35 bg-[#3A2218]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A15A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">On Main Street</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6EDE0]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6EDE0]/55 uppercase">Owners</dt>
                  <dd className="mt-1">Tracey and Allen Kenkel</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6EDE0]/55 uppercase">Serving</dt>
                  <dd className="mt-1">{lead.serviceArea.join(" · ")}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2A1812] px-5 py-4 text-[12px] font-semibold tracking-[0.12em] text-[#F6EDE0]/88 uppercase sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="kitchen" aria-labelledby="msm-kitchen" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9C2F2A] uppercase">The kitchen</p>
              <h2 id="msm-kitchen" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Catering, tastings, breakfast, and lunch.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4336]">
                Filter the published work. Every item listed here is taken from Main Street Market’s verified services.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Kitchen categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`msm-tab-${tab.id}`}
                    aria-controls="msm-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#3A2218] text-[#F6EDE0]"
                        : "border border-[#3A2218]/15 bg-white/70 text-[#3A2218] hover:border-[#9C2F2A] hover:text-[#9C2F2A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="msm-panel"
              role="tabpanel"
              aria-labelledby={`msm-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#3A2218]/10 bg-white p-5 shadow-[0_10px_30px_rgba(58,34,24,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A15A]/70 hover:shadow-[0_18px_40px_rgba(58,34,24,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4A15A]/40 bg-[#F6EDE0] text-[#9C2F2A] transition group-hover:bg-[#3A2218] group-hover:text-[#C4A15A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#9C2F2A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C4336]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="owners" aria-labelledby="msm-owners" className="scroll-mt-24 bg-[#3A2218] text-[#F6EDE0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A15A] uppercase">The owners</p>
              <h2 id="msm-owners" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Tracey and Allen Kenkel.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F6EDE0]/75">
                Family recipes from the owners. Food prepared from scratch. Serving every occasion since 1999.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#2A1812] p-6">
                <p className={`${display} text-4xl text-[#C4A15A]`}>1999</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6EDE0]/75">Serving every occasion since 1999.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#2A1812] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Family recipes</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6EDE0]/75">Family recipes from the owners.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#2A1812] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>From scratch</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6EDE0]/75">Food prepared from scratch.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="msm-consult" className="bg-[#EFE2CC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9C2F2A] uppercase">Call the market</p>
              <h2 id="msm-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Main Street Market, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C4336]">
                This preview form does not send a request to a server. Call{" "}
                <span className="whitespace-nowrap">{lead.phone}</span> to reach Main Street Market directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#3A2218] px-5 text-sm font-semibold text-[#F6EDE0]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="msm-contact" className="scroll-mt-24 border-t border-[#3A2218]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9C2F2A] uppercase">Panama, IA</p>
              <h2 id="msm-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                202 Main Street.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#3A2218]/10 bg-[#F6EDE0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9C2F2A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5C4336]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#3A2218]/10 bg-[#3A2218] p-6 text-[#F6EDE0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A15A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F6EDE0]/65">Tracey and Allen Kenkel</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A1812] text-[#F6EDE0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Main Street Market</p>
            <p className="mt-2 text-sm text-[#F6EDE0]/65">Panama, IA · Since 1999</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6EDE0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Market preview note" />
    </div>
  )
}

function MarketMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C4A15A]/40" fill="none" aria-hidden>
      <rect x="38" y="78" width="164" height="112" stroke="currentColor" strokeWidth="1.4" />
      <path d="M38 78 120 36l82 42" stroke="currentColor" strokeWidth="1.6" />
      <path d="M70 190V118h40v72M130 190v-48h40v48" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="120" cy="108" r="10" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    platter: (
      <>
        <ellipse cx="12" cy="14" rx="8" ry="4" />
        <path d="M6 14c0 3 2.5 5 6 5s6-2 6-5" />
      </>
    ),
    menu: (
      <>
        <rect x="6" y="4" width="12" height="16" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </>
    ),
    taste: (
      <>
        <path d="M8 10c0-3 1.8-5 4-5s4 2 4 5" />
        <path d="M7 10h10v8H7z" />
      </>
    ),
    sunrise: (
      <>
        <path d="M4 16h16" />
        <path d="M12 8v3" />
        <path d="M7 16a5 5 0 0 1 10 0" />
      </>
    ),
    plate: (
      <>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="3" />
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
.msm-page { color-scheme: light; }
.msm-wash {
  background:
    radial-gradient(circle at 82% 8%, rgba(196,161,90,0.18), transparent 32%),
    radial-gradient(circle at 12% 88%, rgba(156,47,42,0.18), transparent 36%),
    linear-gradient(180deg, #2A1812 0%, #3A2218 100%);
}
.msm-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
