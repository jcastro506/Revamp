"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "jimspizza-page"
const TEL = "tel:+12603471453"

const THEME: ConsultTheme = {
  ink: "#1C120C",
  paper: "#F3E6D0",
  accent: "#B42318",
  muted: "#5A4334",
  surface: "#FBF3E4",
  field: "#F3E6D0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "pizza", label: "Pizza" },
  { id: "service", label: "Takeout & Delivery" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Tavern-style pizza": {
    category: "pizza",
    icon: "tavern",
    note: "Tavern-style pizza with homemade tavern-style crust.",
  },
  "Frozen pizza": {
    category: "pizza",
    icon: "frozen",
    note: "Frozen pizza from Jim's Pizza in Kendallville.",
  },
  Takeout: {
    category: "service",
    icon: "box",
    note: "Takeout from 405 E Wayne St, Kendallville.",
  },
  Delivery: {
    category: "service",
    icon: "route",
    note: "Delivery in Kendallville, IN.",
  },
}

type IconName = "tavern" | "frozen" | "box" | "route"

const HOURS_ROWS = [
  { day: "Monday", time: "Closed" },
  { day: "Tuesday", time: "Closed" },
  { day: "Wednesday", time: "Closed" },
  { day: "Thursday", time: "4 PM–8:30 PM" },
  { day: "Friday", time: "4 PM–9:30 PM" },
  { day: "Saturday", time: "4 PM–9 PM" },
  { day: "Sunday", time: "4 PM–9:30 PM" },
] as const

export function JimsPizzaKendallvillePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("pizza")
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
        ...(SERVICE_META[name] ?? { category: "pizza" as const, icon: "tavern" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div
      className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3E6D0] text-[#1C120C] selection:bg-[#B42318]/22 ${reduced ? "" : "pv-on"}`}
    >
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C9A227]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C120C" foreground="#F3E6D0" accent="#B42318" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C9A227]/25 bg-[#1C120C]/94 shadow-[0_12px_40px_rgba(28,18,12,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#1C120C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F3E6D0] sm:text-[1.35rem]`}>
              Jim&apos;s Pizza
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C9A227] uppercase">Pizzeria · Kendallville</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3E6D0]/78 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="transition-colors hover:text-[#C9A227]">
              Pizza
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C9A227]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C9A227]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C9A227]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3E6D0] uppercase transition hover:border-[#C9A227] hover:bg-[#C9A227]/10 sm:px-3.5 sm:text-[12px]"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B42318] px-3.5 text-[13px] font-semibold text-[#F3E6D0] transition hover:bg-[#C43328] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C120C] text-[#F3E6D0]">
          <div className="jimspizza-brick pointer-events-none absolute inset-0" aria-hidden />
          <div className="jimspizza-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-8 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <PizzaMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-20 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#C9A227] uppercase">
                Pizzeria · Kendallville, Indiana
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-xl text-[clamp(3.1rem,9vw,6.2rem)] leading-[0.88] tracking-[-0.045em]`}>
                Jim&apos;s Pizza
                <span className="mt-2 block italic text-[#E8C56A]">homemade tavern-style crust.</span>
              </h1>
              <p className={`${display} pv-hero-in pv-hero-in-3 mt-5 max-w-xl text-2xl leading-snug italic text-[#F3E6D0]/88`}>
                {lead.tagline}
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-lg text-sm leading-relaxed text-[#F3E6D0]/72">
                Longtime local pizzeria. Over 65 years making pizza in Kendallville.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#B42318] px-6 text-base font-semibold text-[#F3E6D0] transition hover:-translate-y-0.5 hover:bg-[#C43328]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3E6D0]/30 px-6 text-base font-semibold text-[#F3E6D0] transition hover:-translate-y-0.5 hover:border-[#C9A227] hover:text-[#C9A227]"
                >
                  Preview demo form
                </button>
              </div>
            </div>

            <aside className="pv-hero-in relative border border-[#C9A227]/35 bg-[#2A1A12]/85 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B42318]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A227] uppercase">On Wayne Street</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>65+</p>
              <p className="mt-1 text-sm text-[#F3E6D0]/72">Years making pizza</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D0]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D0]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C9A227]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D0]/55 uppercase">Evenings</dt>
                  <dd className="mt-1 leading-relaxed">Thu–Sun. Monday through Wednesday closed.</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="hours" className="scroll-mt-24 bg-[#B42318] text-[#F3E6D0]">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E6D0]/75 uppercase">Hours</p>
              <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
            </Reveal>
            <ul className="mt-8 grid gap-px bg-[#F3E6D0]/20 sm:grid-cols-2 lg:grid-cols-7">
              {HOURS_ROWS.map((row, index) => (
                <Reveal
                  key={row.day}
                  delay={reduced ? 0 : index * 40}
                  as="li"
                  className="bg-[#B42318] px-4 py-4"
                >
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#F3E6D0]/70 uppercase">{row.day}</p>
                  <p className={`${display} mt-2 text-lg leading-snug`}>{row.time}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#2C4A3A] text-[#F3E6D0]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:px-8 md:grid-cols-2">
            {lead.differentiators.map((point, index) => (
              <Reveal key={point} delay={reduced ? 0 : index * 70}>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A227] uppercase">
                  {index === 0 ? "Kendallville" : "Crust"}
                </p>
                <p className={`${display} mt-2 text-2xl leading-snug md:text-3xl`}>{point}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="menu" aria-labelledby="jimspizza-menu" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B42318] uppercase">From the pizzeria</p>
              <h2 id="jimspizza-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Tavern-style pizza, frozen pizza, takeout, and delivery.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Pizza and service">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`jimspizza-tab-${tab.id}`}
                    aria-controls="jimspizza-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#1C120C] text-[#F3E6D0]"
                        : "border border-[#1C120C]/15 bg-[#FBF3E4] hover:border-[#B42318]/40"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="jimspizza-panel"
              role="tabpanel"
              aria-labelledby={`jimspizza-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#1C120C]/10 bg-[#FBF3E4] p-6 shadow-[0_12px_30px_rgba(28,18,12,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B42318]/45"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B42318]/30 bg-[#F3E6D0] text-[#B42318]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4334]">{service.note}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-sm leading-relaxed text-[#5A4334]">{lead.serviceArea.join(" · ")}</p>
          </div>
        </section>

        <section aria-labelledby="jimspizza-consult" className="bg-[#E7D3B4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B42318] uppercase">Call the pizzeria</p>
              <h2 id="jimspizza-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Jim&apos;s Pizza, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4334]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Jim&apos;s Pizza in
                Kendallville.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#1C120C]/10 bg-[#FBF3E4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B42318] uppercase">Kendallville, IN</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A4334]">{lead.serviceArea.join(" · ")}</p>
              {lead.hours ? <p className="mt-3 text-sm leading-relaxed text-[#5A4334]">{lead.hours}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C120C] text-[#F3E6D0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Jim&apos;s Pizza</p>
            <p className="mt-2 text-sm text-[#F3E6D0]/65">Kendallville, IN · Tavern-style pizza</p>
          </div>
          <PreviewCredit
            slug={lead.slug}
            className="max-w-md text-xs leading-7 text-[#F3E6D0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Pizza preview note"
      />
    </div>
  )
}

function PizzaMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="120" cy="120" r="86" stroke="#C9A227" strokeWidth="1.4" opacity="0.45" />
      <circle cx="120" cy="120" r="62" stroke="#B42318" strokeWidth="1.2" opacity="0.4" />
      <path d="M120 34v172M34 120h172" stroke="#C9A227" strokeWidth="1" opacity="0.28" />
      <circle cx="96" cy="98" r="7" fill="#B42318" opacity="0.35" />
      <circle cx="142" cy="112" r="6" fill="#B42318" opacity="0.3" />
      <circle cx="118" cy="148" r="8" fill="#B42318" opacity="0.28" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    tavern: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    frozen: <path d="M7 6h10v12H7zM9 9h6M9 12h6" />,
    box: <path d="M5 9h14v10H5zM5 9l7-4 7 4" />,
    route: <path d="M5 16c3-8 11-8 14 0M8 16h8M12 8v4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.jimspizza-page { color-scheme: light; }
.jimspizza-brick {
  background:
    radial-gradient(circle at 18% 20%, rgba(180,35,24,0.28), transparent 34%),
    radial-gradient(circle at 82% 12%, rgba(201,162,39,0.16), transparent 30%),
    repeating-linear-gradient(0deg, rgba(243,230,208,0.04) 0 18px, transparent 18px 36px),
    repeating-linear-gradient(90deg, rgba(243,230,208,0.03) 0 42px, transparent 42px 84px),
    linear-gradient(180deg, #1C120C 0%, #2A1A12 100%);
}
.jimspizza-grain {
  background-image: radial-gradient(rgba(243,230,208,0.08) 0.6px, transparent 0.6px);
  background-size: 3px 3px;
  opacity: 0.45;
}
`
