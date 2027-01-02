"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "likelyfinds-page"
const TEL = "tel:+19712721694"

const THEME: ConsultTheme = {
  ink: "#1C2422",
  paper: "#EFE6D6",
  accent: "#2A5A58",
  muted: "#4E5854",
  surface: "#F7F0E4",
  field: "#EFE6D6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "finds", label: "Antiques & vintage" },
  { id: "home", label: "Furniture & lighting" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  Antiques: {
    category: "finds",
    icon: "antique",
    note: "Antiques at Likely Finds Antique Boutique in Garibaldi.",
  },
  "Vintage items": {
    category: "finds",
    icon: "vintage",
    note: "Vintage items, including tiaras, at the Garibaldi boutique.",
  },
  "Mid-century furniture and decor": {
    category: "home",
    icon: "midcentury",
    note: "Mid-century furniture and decor from the shop across from the marina.",
  },
  "Lamps and lighting": {
    category: "home",
    icon: "lamp",
    note: "Lamps and lighting at Likely Finds Antique Boutique.",
  },
}

const HOURS_BOARD = [
  { day: "Mon–Wed", hours: "Closed" },
  { day: "Thursday", hours: "11 a.m.–5 p.m." },
  { day: "Fri–Sat", hours: "10 a.m.–5 p.m." },
  { day: "Sunday", hours: "11 a.m.–5 p.m." },
] as const

type IconName = "antique" | "vintage" | "midcentury" | "lamp"

export function LikelyFindsAntiqueBoutiqueGaribaldiPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "finds" as const, icon: "antique" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EFE6D6] text-[#1C2422] selection:bg-[#C9A15B]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C9A15B]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2422" foreground="#EFE6D6" accent="#C9A15B" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#1C2422]/10 bg-[#EFE6D6]/94 shadow-[0_12px_40px_rgba(28,36,34,0.1)] backdrop-blur-md" : "border-[#1C2422]/10 bg-[#EFE6D6]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] sm:text-[1.28rem]`}>Likely Finds</p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.18em] text-[#2A5A58] uppercase">
              Antique Boutique · Garibaldi
            </p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1C2422]/75 lg:flex" aria-label="Preview sections">
            <a href="#shop" className="transition-colors hover:text-[#2A5A58]">
              The shop
            </a>
            <a href="#hours" className="transition-colors hover:text-[#2A5A58]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#2A5A58]">
              Visit
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1C2422]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#2A5A58]"
            >
              <span className="sm:hidden">Note</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#1C2422] px-3.5 text-[13px] font-semibold tracking-tight whitespace-nowrap text-[#EFE6D6] transition hover:bg-[#2A3532] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="likelyfinds-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="likelyfinds-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-4 right-0 hidden h-[26rem] w-[26rem] will-change-transform md:block"
            aria-hidden
          >
            <LampMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-8 pb-40 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-20 md:pb-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#2A5A58] uppercase">
                Antique & vintage shop · Garibaldi, OR
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-3 max-w-xl text-[clamp(2.2rem,8vw,5.4rem)] leading-[0.92] tracking-[-0.045em] md:mt-4`}>
                Vintage finds,
                <span className="mt-2 block italic text-[#2A5A58]">across from the marina.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-4 max-w-lg text-base leading-relaxed text-[#4E5854] sm:text-lg md:mt-6">
                Likely Finds Antique Boutique is owned by Christine Coiteux. The shop sells vintage items, mid-century
                pieces, lamps and tiaras, and sits across from the Garibaldi marina and train station.
              </p>
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm leading-relaxed text-[#4E5854] md:mt-4">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-row sm:gap-3 md:mt-8">
                <a
                  href={TEL}
                  className="inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1C2422] px-2 text-[13px] font-semibold tracking-tight text-[#EFE6D6] transition hover:-translate-y-0.5 hover:bg-[#2A3532] sm:min-h-14 sm:px-6 sm:text-base"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1C2422]/20 px-2 text-[13px] font-semibold tracking-tight transition hover:-translate-y-0.5 hover:border-[#2A5A58] hover:text-[#2A5A58] sm:min-h-14 sm:px-6 sm:text-base"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C9A15B]/45 bg-[#F7F0E4]/94 p-6 shadow-[0_20px_50px_rgba(28,36,34,0.1)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C9A15B]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#2A5A58] uppercase">Garibaldi Avenue</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Across from the marina</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed text-[#4E5854]">{lead.address}</p> : null}
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#4E5854] uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#2A5A58]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#4E5854] uppercase">Owner</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#1C2422] text-[#EFE6D6]">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A15B] uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {HOURS_BOARD.map((row, index) => (
                  <Reveal
                    key={row.day}
                    delay={reduced ? 0 : index * 50}
                    as="li"
                    className="border border-white/12 bg-[#24302E] px-4 py-4"
                  >
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A15B] uppercase">{row.day}</p>
                    <p className={`${display} mt-2 text-xl tracking-[-0.03em]`}>{row.hours}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section id="shop" aria-labelledby="likelyfinds-shop" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2A5A58] uppercase">The shop</p>
              <h2 id="likelyfinds-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Antiques, vintage, mid-century pieces, lamps and lighting.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4E5854]">
                An eclectic vintage and mid-century selection. Filter the published list.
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
                    id={`likelyfinds-tab-${tab.id}`}
                    aria-controls="likelyfinds-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1C2422] text-[#EFE6D6]" : "border border-[#1C2422]/15 bg-[#F7F0E4] hover:border-[#C9A15B]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="likelyfinds-panel"
              role="tabpanel"
              aria-labelledby={`likelyfinds-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group flex h-full gap-5 border border-[#1C2422]/10 bg-[#F7F0E4] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C9A15B]/70"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C9A15B]/40 bg-[#EFE6D6] text-[#2A5A58] transition group-hover:bg-[#1C2422] group-hover:text-[#C9A15B]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <div>
                    <h3 className={`${display} text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4E5854]">{service.note}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="likelyfinds-place" className="bg-[#2A5A58] text-[#EFE6D6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9A15B] uppercase">On Garibaldi Avenue</p>
              <h2 id="likelyfinds-place" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Across from the Garibaldi marina and train station.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#EFE6D6]/80">
                Christine Coiteux owns the antique and vintage boutique at {lead.address}.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <ul className="grid gap-3">
                {lead.differentiators.map((point) => (
                  <li key={point} className="border border-white/15 bg-[#234E4C] px-4 py-4 text-sm leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="likelyfinds-consult" className="bg-[#E2D3BC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2A5A58] uppercase">Call the shop</p>
              <h2 id="likelyfinds-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Likely Finds, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4E5854]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Likely Finds Antique
                Boutique directly.
              </p>
              <a
                href={TEL}
                className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1C2422] px-5 text-sm font-semibold text-[#EFE6D6]"
              >
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="likelyfinds-contact" className="scroll-mt-24 border-t border-[#1C2422]/10 bg-[#F7F0E4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2A5A58] uppercase">Garibaldi, OR</p>
              <h2 id="likelyfinds-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address ?? lead.location}
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C2422]/10 bg-[#EFE6D6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2A5A58] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4E5854]">{lead.serviceArea.join(" · ")}</p>
                  {lead.hours ? <p className="mt-3 text-sm text-[#4E5854]">{lead.hours}</p> : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C2422]/10 bg-[#1C2422] p-6 text-[#EFE6D6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A15B] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C9A15B]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#EFE6D6]/65">Likely Finds Antique Boutique · Christine Coiteux</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2422] text-[#EFE6D6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Likely Finds Antique Boutique</p>
            <p className="mt-2 text-sm text-[#EFE6D6]/65">Garibaldi, OR · Across from the marina and train station</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EFE6D6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Shop preview note"
      />
    </div>
  )
}

function LampMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#2A5A58]/28" fill="none" aria-hidden>
      <path d="M210 70c-48 0-86 34-86 78h172c0-44-38-78-86-78Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M210 148v150" stroke="currentColor" strokeWidth="1.3" />
      <path d="M168 318h84" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="210" cy="188" r="10" stroke="currentColor" strokeWidth="1.1" />
      <path d="M92 360h236" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    antique: (
      <>
        <path d="M7 19h10" />
        <path d="M9 19V9l3-4 3 4v10" />
        <path d="M8 12h8" />
      </>
    ),
    vintage: (
      <>
        <path d="M5 16c2-8 12-8 14 0" />
        <path d="M8 16v3h8v-3" />
        <path d="M12 8V5" />
      </>
    ),
    midcentury: (
      <>
        <path d="M5 16h14v3H5z" />
        <path d="M7 16V10h10v6" />
        <path d="M9 10V7h6v3" />
      </>
    ),
    lamp: (
      <>
        <path d="M8 10c0-3 1.8-5 4-5s4 2 4 5H8Z" />
        <path d="M12 10v8" />
        <path d="M9 18h6" />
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
.likelyfinds-page { color-scheme: light; }
.likelyfinds-wash {
  background:
    radial-gradient(circle at 88% 0%, rgba(42,90,88,0.16), transparent 32%),
    radial-gradient(circle at 8% 90%, rgba(201,161,91,0.18), transparent 30%),
    linear-gradient(180deg, #EFE6D6 0%, #E2D3BC 100%);
}
.likelyfinds-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
