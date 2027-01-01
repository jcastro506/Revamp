"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "palace-page"
const TEL = "tel:+18063644500"
const HOURS_LINE = "Walk-ins welcome; call for hours"

const THEME: ConsultTheme = {
  ink: "#2C1824",
  paper: "#F6EDE8",
  accent: "#B08968",
  muted: "#5C4650",
  surface: "#FBF6F3",
  field: "#F6EDE8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All offerings" },
  { id: "chair", label: "Hair & nails" },
  { id: "visit", label: "Waxing & walk-ins" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Hair design": {
    category: "chair",
    icon: "hair",
    note: "Hair design at Crystal's Palace of Hair Design in Hereford.",
  },
  "Nail services": {
    category: "chair",
    icon: "nails",
    note: "Nail services in the same Hereford salon.",
  },
  Waxing: {
    category: "visit",
    icon: "wax",
    note: "Waxing at Crystal's Palace of Hair Design.",
  },
  "Walk-ins welcome": {
    category: "visit",
    icon: "walkin",
    note: "Walk-ins welcome. Call for hours.",
  },
}

type IconName = "hair" | "nails" | "wax" | "walkin"

export function CrystalsPalaceOfHairDesignHerefordPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const hours = lead.hours ?? HOURS_LINE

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
        ...(SERVICE_META[name] ?? { category: "chair" as const, icon: "hair" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div
      className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6EDE8] text-[#2C1824] selection:bg-[#B08968]/30 ${reduced ? "" : "pv-on"}`}
    >
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B08968]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2C1824" foreground="#F6EDE8" accent="#B08968" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#B08968]/25 bg-[#2C1824]/94 shadow-[0_12px_40px_rgba(20,10,16,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#2C1824]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F6EDE8] sm:text-[1.35rem]`}>
              Crystal&apos;s Palace
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.2em] text-[#B08968] uppercase">Hair Design · Hereford</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6EDE8]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#B08968]">
              Services
            </a>
            <a href="#visit" className="transition-colors hover:text-[#B08968]">
              Visit
            </a>
            <a href="#contact" className="transition-colors hover:text-[#B08968]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#B08968]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6EDE8] uppercase transition hover:border-[#B08968] sm:px-3.5 sm:text-[12px]"
            >
              Note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B08968] px-3.5 text-[13px] font-semibold text-[#2C1824] transition hover:bg-[#C4A07E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2C1824] text-[#F6EDE8]">
          <div className="palace-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="palace-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-10 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <PalaceArchMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#B08968] uppercase">
                Hair & nail salon · Hereford, TX
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,9vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Hair, nails,
                <span className="mt-1 block italic text-[#D4B08A]">and waxing.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F6EDE8]/78">{lead.tagline}</p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm font-semibold tracking-[0.04em] text-[#D4B08A]">{hours}</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#B08968] px-6 text-base font-semibold tracking-tight text-[#2C1824] transition hover:-translate-y-0.5 hover:bg-[#C4A07E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6EDE8]/30 px-6 text-base font-semibold tracking-tight text-[#F6EDE8] transition hover:-translate-y-0.5 hover:border-[#B08968] hover:text-[#D4B08A]"
                >
                  Prepare a salon note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#B08968]/35 bg-[#3A2230]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B08968]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B08968] uppercase">Walk-ins welcome</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Call for hours.</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6EDE8]/55 uppercase">Salon</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6EDE8]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#D4B08A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F6EDE8]/55 uppercase">Owner</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2C1824] px-5 py-4 text-[13px] leading-relaxed text-[#F6EDE8]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="palace-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6248] uppercase">The salon</p>
              <h2 id="palace-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Hair design, nails, waxing, and walk-ins.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4650]">
                Filter the published offerings. Every item listed here is taken from the salon’s verified services.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Salon offering groups">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`palace-tab-${tab.id}`}
                    aria-controls="palace-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#2C1824] text-[#F6EDE8]"
                        : "border border-[#2C1824]/15 bg-[#FBF6F3] hover:border-[#B08968]/60"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="palace-panel"
              role="tabpanel"
              aria-labelledby={`palace-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#2C1824]/10 bg-[#FBF6F3] p-6 shadow-[0_12px_30px_rgba(44,24,36,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B08968]/55"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B08968]/40 bg-[#F6EDE8] text-[#8A6248] transition group-hover:bg-[#2C1824] group-hover:text-[#D4B08A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.5rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C4650]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" aria-labelledby="palace-visit" className="scroll-mt-24 bg-[#E8D5C8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-2 md:items-stretch">
            <Reveal className="border border-[#2C1824]/10 bg-[#F6EDE8] p-7">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8A6248] uppercase">Texas cosmetology shop</p>
              <h2 id="palace-visit" className={`${display} mt-3 text-[clamp(2rem,4.5vw,3rem)] leading-[0.96] tracking-[-0.04em]`}>
                An established Hereford salon.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C4650]">
                Crystal&apos;s Palace of Hair Design holds a Texas cosmetology shop license. Hair, nails and waxing sit in
                one salon.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="border border-[#2C1824]/10 bg-[#2C1824] p-7 text-[#F6EDE8]">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B08968] uppercase">Hours</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{hours}</p>
              {lead.principal ? <p className="mt-4 text-sm text-[#F6EDE8]/75">Owner {lead.principal}</p> : null}
              <a
                href={TEL}
                className="mt-6 inline-flex min-h-12 items-center bg-[#B08968] px-5 text-sm font-semibold text-[#2C1824] transition hover:bg-[#C4A07E]"
              >
                Call {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="palace-consult" className="bg-[#F6EDE8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6248] uppercase">Visit</p>
              <h2 id="palace-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the salon, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C4650]">
                This preview form does not send a request to a server. Walk-ins are welcome. Call {lead.phone} for hours
                and to reach Crystal&apos;s Palace of Hair Design.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#2C1824] px-5 text-sm font-semibold text-[#F6EDE8]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#2C1824]/20 px-5 text-sm font-semibold"
                >
                  Open salon drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="palace-contact" className="scroll-mt-24 border-t border-[#2C1824]/10 bg-[#FBF6F3]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6248] uppercase">Hereford, TX</p>
              <h2 id="palace-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                Find the salon on 25 Mile Ave.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#2C1824]/10 bg-[#F6EDE8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6248] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5C4650]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2C1824]/10 bg-[#2C1824] p-6 text-[#F6EDE8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08968] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#D4B08A]">
                    {lead.phone}
                  </a>
                  <p className="mt-3 text-sm text-[#F6EDE8]/70">{hours}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#2C1824]/10 bg-[#F6EDE8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6248] uppercase">Owner</p>
                  <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{lead.principal}</p>
                  {lead.established ? <p className="mt-3 text-sm text-[#5C4650]">{lead.established}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2C1824] text-[#F6EDE8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Crystal&apos;s Palace of Hair Design</p>
            <p className="mt-2 text-sm text-[#F6EDE8]/65">Hereford, TX · Owner Crystal Escobal</p>
          </div>
          <PreviewCredit
            slug={lead.slug}
            className="max-w-md text-xs leading-7 text-[#F6EDE8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Salon preview note"
      />
    </div>
  )
}

function PalaceArchMark() {
  return (
    <svg viewBox="0 0 360 360" className="h-full w-full" fill="none" aria-hidden>
      <path d="M70 250V150c0-62 50-110 110-110s110 48 110 110v100" stroke="#B08968" strokeWidth="1.5" opacity="0.38" />
      <path d="M108 250V158c0-42 32-76 72-76s72 34 72 76v92" stroke="#D4B08A" strokeWidth="1.3" opacity="0.28" />
      <path d="M180 82v28" stroke="#B08968" strokeWidth="1.3" opacity="0.35" />
      <circle cx="180" cy="74" r="6" stroke="#D4B08A" strokeWidth="1.2" opacity="0.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    hair: <path d="M8 18c0-6 2-10 4-12 2 2 4 6 4 12M7 10c2-4 8-4 10 0" />,
    nails: (
      <>
        <path d="M9 19V9a3 3 0 0 1 6 0v10" />
        <path d="M8 19h8" />
      </>
    ),
    wax: (
      <>
        <path d="M7 8h10l-1 11H8L7 8Z" />
        <path d="M9 8V6h6v2" />
      </>
    ),
    walkin: (
      <>
        <path d="M5 19V8l7-4 7 4v11" />
        <path d="M10 19v-6h4v6" />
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
.palace-page { color-scheme: light; }
.palace-wash {
  background:
    radial-gradient(circle at 82% 12%, rgba(176,137,104,0.22), transparent 32%),
    radial-gradient(circle at 12% 80%, rgba(212,176,138,0.12), transparent 28%),
    linear-gradient(180deg, #2C1824 0%, #3A2230 100%);
}
.palace-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
