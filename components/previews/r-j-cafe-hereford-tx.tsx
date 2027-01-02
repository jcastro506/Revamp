"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "rj-cafe-page"
const TEL = "tel:+18063604154"
const HOURS_LINE = "Call for today's hours"

const THEME: ConsultTheme = {
  ink: "#2C1A12",
  paper: "#F6E7C8",
  accent: "#B84A32",
  muted: "#5C4334",
  surface: "#FBF3E0",
  field: "#F6E7C8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the café" },
  { id: "morning", label: "Breakfast & brunch" },
  { id: "midday", label: "Lunch" },
  { id: "visit", label: "Dine-in" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]
type IconName = "sunrise" | "brunch" | "plate" | "table"

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  Breakfast: {
    category: "morning",
    icon: "sunrise",
    note: "Breakfast at R & J Cafe in Hereford.",
  },
  Brunch: {
    category: "morning",
    icon: "brunch",
    note: "Brunch at the locally owned Hereford café.",
  },
  Lunch: {
    category: "midday",
    icon: "plate",
    note: "Lunch at R & J Cafe on S 25 Mile Ave.",
  },
  "Dine-in": {
    category: "visit",
    icon: "table",
    note: "Dine-in at 203 S 25 Mile Ave., Hereford.",
  },
}

export function RJCafeHerefordTxPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "morning" as const, icon: "plate" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6E7C8] text-[#2C1A12] selection:bg-[#B84A32]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#D4A017]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyTel phone={lead.phone} name={lead.businessName} />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#D4A017]/30 bg-[#2C1A12]/94 shadow-[0_12px_40px_rgba(28,16,10,0.3)] backdrop-blur-md"
            : "border-white/10 bg-[#2C1A12]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F6E7C8] sm:text-[1.4rem]`}>
              R &amp; J Cafe
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E0B84A] uppercase">Breakfast &amp; lunch · Hereford</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6E7C8]/78 lg:flex" aria-label="Preview sections">
            <a href="#cafe" className="transition-colors hover:text-[#E0B84A]">
              The café
            </a>
            <a href="#pancakes" className="transition-colors hover:text-[#E0B84A]">
              Weekly pancakes
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E0B84A]">
              Visit
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#D4A017]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6E7C8] uppercase transition hover:border-[#D4A017] hover:bg-[#D4A017]/10 sm:px-3.5 sm:text-[12px]"
            >
              Note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B84A32] px-3.5 text-[13px] font-semibold tracking-tight text-[#F6E7C8] transition hover:bg-[#C85A40] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2C1A12] text-[#F6E7C8]">
          <div className="rj-morning pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-6 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <CafeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-28 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#E0B84A] uppercase">
                Breakfast, brunch &amp; lunch · Hereford, TX
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.5vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                R &amp; J Cafe
                <span className="mt-2 block italic text-[#F0D48A]">Hereford mornings, through lunch.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F6E7C8]/78">
                A locally owned breakfast, brunch and lunch café in Hereford.
                {lead.principal ? ` Owned by ${lead.principal}.` : ""} Dine-in at 203 S 25 Mile Ave. The café posts weekly
                specialty pancakes.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.04em] text-[#F6E7C8]/72">{HOURS_LINE}.</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#B84A32] px-6 text-base font-semibold tracking-tight text-[#F6E7C8] transition hover:-translate-y-0.5 hover:bg-[#C85A40]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6E7C8]/30 px-6 text-base font-semibold tracking-tight text-[#F6E7C8] transition hover:-translate-y-0.5 hover:border-[#E0B84A] hover:text-[#E0B84A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#D4A017]/35 bg-[#3C261C]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#D4A017]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0B84A] uppercase">S 25 Mile Ave</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Hereford café</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E7C8]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E7C8]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#E0B84A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E7C8]/55 uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">{HOURS_LINE}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2C1A12] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F6E7C8]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="pancakes" aria-labelledby="rj-pancakes" className="scroll-mt-24 bg-[#B84A32] text-[#F6E7C8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F6E7C8]/75 uppercase">This week</p>
              <h2 id="rj-pancakes" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Weekly specialty pancakes.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F6E7C8]/82">
                R &amp; J Cafe posts weekly specialty pancakes. Call {lead.phone} for today’s hours and the current weekly
                specialty.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="border border-[#F6E7C8]/20 bg-[#2C1A12]/25 p-7">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">Hours</p>
              <p className={`${display} mt-3 text-3xl leading-snug`}>{HOURS_LINE}</p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#F6E7C8] px-5 text-sm font-semibold text-[#2C1A12]">
                Call the café
              </a>
            </Reveal>
          </div>
        </section>

        <section id="cafe" aria-labelledby="rj-cafe" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B84A32] uppercase">The café</p>
              <h2 id="rj-cafe" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Breakfast, brunch, lunch, and dine-in.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4334]">
                Filter the published offerings from R &amp; J Cafe in Hereford. Call for today’s hours.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Café offerings">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`rj-tab-${tab.id}`}
                    aria-controls="rj-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#2C1A12] text-[#F6E7C8]"
                        : "border border-[#2C1A12]/15 bg-[#FBF3E0] text-[#2C1A12] hover:border-[#B84A32] hover:text-[#B84A32]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="rj-panel" role="tabpanel" aria-labelledby={`rj-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#2C1A12]/10 bg-[#FBF3E0] p-5 shadow-[0_10px_30px_rgba(44,26,18,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B84A32]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B84A32]/40 bg-[#F6E7C8] text-[#B84A32] transition group-hover:bg-[#2C1A12] group-hover:text-[#E0B84A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C4334]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#3C261C] text-[#F6E7C8]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0B84A] uppercase">Locally owned</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>
                {lead.principal ? `Owned by ${lead.principal}.` : "Locally owned in Hereford."}
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0B84A] uppercase">Dine-in</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>Dine-in at 203 S 25 Mile Ave.</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="rj-consult" className="bg-[#EED9B0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B84A32] uppercase">Call the café</p>
              <h2 id="rj-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call R &amp; J Cafe, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C4334]">
                This preview form does not send a request to a server. Call {lead.phone} to reach R &amp; J Cafe.{" "}
                {HOURS_LINE}.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#2C1A12] px-5 text-sm font-semibold text-[#F6E7C8]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#2C1A12]/20 px-5 text-sm font-semibold"
                >
                  Open café drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="rj-contact" className="scroll-mt-24 border-t border-[#2C1A12]/10 bg-[#FBF3E0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B84A32] uppercase">Hereford, TX</p>
              <h2 id="rj-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] tracking-[-0.04em]`}>
                203 S 25 Mile Ave.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#2C1A12]/10 bg-[#F6E7C8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B84A32] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5C4334]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2C1A12]/10 bg-[#2C1A12] p-6 text-[#F6E7C8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0B84A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E0B84A]">
                    {lead.phone}
                  </a>
                  <p className="mt-3 text-sm text-[#F6E7C8]/70">{HOURS_LINE}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2C1A12] text-[#F6E7C8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>R &amp; J Cafe</p>
            <p className="mt-2 text-sm text-[#F6E7C8]/65">
              Hereford, TX · Locally owned
              {lead.principal ? ` · ${lead.principal}` : ""}
            </p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6E7C8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Café preview note" />
    </div>
  )
}

function StickyTel({ phone, name }: { phone: string; name: string }) {
  return (
    <a
      href={TEL}
      className="fixed inset-x-0 bottom-0 z-50 flex min-h-16 items-center justify-between gap-4 px-5 md:hidden"
      style={{
        backgroundColor: "#2C1A12",
        color: "#F6E7C8",
        boxShadow: "inset 0 3px 0 0 #D4A017",
        paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
      }}
      aria-label={`Call ${name} at ${phone}`}
    >
      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">Tap to call</span>
      <span className="text-lg leading-none font-semibold tracking-tight whitespace-nowrap">{phone}</span>
    </a>
  )
}

function CafeMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="120" cy="108" r="46" stroke="#E0B84A" strokeWidth="1.5" opacity="0.45" />
      <circle cx="120" cy="108" r="28" stroke="#F0D48A" strokeWidth="1.2" opacity="0.35" />
      <path d="M78 168h84" stroke="#B84A32" strokeWidth="1.3" opacity="0.4" />
      <path d="M92 168c8-16 20-24 28-24s20 8 28 24" stroke="#E0B84A" strokeWidth="1.2" opacity="0.35" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    sunrise: <path d="M4 16h16M7 16a5 5 0 0 1 10 0M12 6v3M6 9l1.5 1.5M18 9l-1.5 1.5" />,
    brunch: <path d="M5 17h14M8 17V9h8v8M10 9V7h4v2" />,
    plate: (
      <>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    table: <path d="M5 10h14M8 10v8M16 10v8M7 18h10" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.rj-cafe-page { color-scheme: light; }
.rj-morning {
  background:
    radial-gradient(circle at 80% 8%, rgba(224,184,74,0.26), transparent 32%),
    radial-gradient(circle at 12% 88%, rgba(184,74,50,0.18), transparent 28%),
    repeating-linear-gradient(0deg, rgba(224,184,74,0.05) 0 1px, transparent 1px 32px),
    linear-gradient(180deg, #2C1A12 0%, #3C261C 100%);
}
`
