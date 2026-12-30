"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "thompson-page"
const TEL = "tel:+17086874446"

const THEME: ConsultTheme = {
  ink: "#1A2433",
  paper: "#F3EDE3",
  accent: "#D4782A",
  muted: "#4A5160",
  surface: "#FBF7F0",
  field: "#F3EDE3",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "move", label: "Moving" },
  { id: "who", label: "Who we move" },
  { id: "pack", label: "Packing & storage" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Local moving": {
    category: "move",
    icon: "local",
    note: "Local moving from Thompson Moving & Storage, Inc.",
  },
  "Long-distance moving": {
    category: "move",
    icon: "long",
    note: "Long-distance moving.",
  },
  "Residential moving": {
    category: "who",
    icon: "home",
    note: "Residential moving for individuals.",
  },
  "Business moving": {
    category: "who",
    icon: "biz",
    note: "Business moving.",
  },
  Packing: {
    category: "pack",
    icon: "pack",
    note: "Packing for individuals and businesses.",
  },
  Storage: {
    category: "pack",
    icon: "store",
    note: "Storage for individuals and businesses.",
  },
}

type IconName = "local" | "long" | "home" | "biz" | "pack" | "store"

const HOURS_ROWS = [
  { day: "Monday–Friday", time: "9 AM–5 PM" },
  { day: "Saturday", time: "9 AM–12 PM" },
] as const

const LICENSES = ["ILCC-7337-MC", "DOT 854516"] as const

export function ThompsonMovingStoragePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "move" as const, icon: "local" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EDE3] text-[#1A2433] selection:bg-[#D4782A]/24 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#D4782A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A2433" foreground="#F3EDE3" accent="#D4782A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#D4782A]/25 bg-[#1A2433]/94 shadow-[0_12px_40px_rgba(12,18,28,0.3)] backdrop-blur-md" : "border-white/10 bg-[#1A2433]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F3EDE3] sm:text-[1.25rem]`}>
              Thompson Moving
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#D4782A] uppercase">Storage · Orland Park · 1947</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EDE3]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#D4782A]">
              Services
            </a>
            <a href="#licenses" className="transition-colors hover:text-[#D4782A]">
              Licenses
            </a>
            <a href="#area" className="transition-colors hover:text-[#D4782A]">
              Area
            </a>
            <a href="#contact" className="transition-colors hover:text-[#D4782A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#D4782A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EDE3] uppercase transition hover:border-[#D4782A] hover:bg-[#D4782A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#D4782A] px-3.5 text-[13px] font-semibold tracking-tight text-[#1A2433] transition hover:bg-[#E08A3C] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2433] text-[#F3EDE3]">
          <div className="thompson-kraft pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-10 right-6 hidden h-64 w-80 will-change-transform md:block"
            aria-hidden
          >
            <CrateMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#D4782A] uppercase">
                Moving & storage · Orland Park, IL · Since 1947
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Moving customers
                <span className="mt-2 block italic text-[#E8C9A4]">since 1947.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EDE3]/78">
                Thompson Moving & Storage, Inc. provides packing, moving and storage for individuals and businesses.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#D4782A] px-6 text-base font-semibold tracking-tight text-[#1A2433] transition hover:-translate-y-0.5 hover:bg-[#E08A3C]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EDE3]/30 px-6 text-base font-semibold tracking-tight text-[#F3EDE3] transition hover:-translate-y-0.5 hover:border-[#D4782A] hover:text-[#D4782A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#D4782A]/35 bg-[#243044]/84 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#D4782A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D4782A] uppercase">Orland Park office</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>15331 S 70th Ct</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE3]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE3]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#D4782A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE3]/55 uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A2433] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EDE3]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="thompson-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4782A] uppercase">The work</p>
              <h2 id="thompson-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Local, long-distance, packing, and storage.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5160]">
                Filter the published services. Every item listed here is named for Thompson Moving & Storage, Inc.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`thompson-tab-${tab.id}`}
                    aria-controls="thompson-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#1A2433] text-[#F3EDE3]"
                        : "border border-[#1A2433]/15 bg-[#FBF7F0] text-[#1A2433] hover:border-[#D4782A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="thompson-panel"
              role="tabpanel"
              aria-labelledby={`thompson-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A2433]/10 bg-[#FBF7F0] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D4782A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#D4782A]/40 bg-[#F3EDE3] text-[#D4782A] transition group-hover:bg-[#1A2433] group-hover:text-[#D4782A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5160]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="licenses" aria-labelledby="thompson-licenses" className="scroll-mt-24 bg-[#1A2433] text-[#F3EDE3]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4782A] uppercase">Licensed mover</p>
              <h2 id="thompson-licenses" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                ILCC-7337-MC and DOT 854516.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F3EDE3]/72">
                2016 Most Referred Movers in Chicagoland award.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {LICENSES.map((license, index) => (
                <Reveal
                  key={license}
                  delay={reduced ? 0 : index * 80}
                  className="border border-[#D4782A]/35 bg-[#243044] p-6"
                >
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#D4782A] uppercase">License</p>
                  <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{license}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-8 overflow-hidden border border-white/10">
              {HOURS_ROWS.map((row) => (
                <div key={row.day} className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 last:border-b-0">
                  <p className="text-sm font-semibold">{row.day}</p>
                  <p className={`${display} text-xl tracking-[-0.03em]`}>{row.time}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="area" aria-labelledby="thompson-area" className="relative overflow-hidden bg-[#E6DCCA]">
          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4782A] uppercase">Service area</p>
              <h2 id="thompson-area" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Orland Park and Chicagoland.
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {lead.serviceArea.map((place, index) => (
                <Reveal
                  key={place}
                  delay={reduced ? 0 : index * 60}
                  as="li"
                  className="border border-[#1A2433]/10 bg-[#FBF7F0] px-5 py-5"
                >
                  <p className={`${display} text-2xl tracking-[-0.03em]`}>{place}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="thompson-consult" className="bg-[#F3EDE3]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4782A] uppercase">Preview note</p>
              <h2 id="thompson-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the office, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5160]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Thompson Moving &
                Storage, Inc.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#1A2433] px-5 text-sm font-semibold text-[#F3EDE3]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="thompson-contact" className="scroll-mt-24 border-t border-[#1A2433]/10 bg-[#FBF7F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4782A] uppercase">Orland Park, IL</p>
              <h2 id="thompson-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                S 70th Court.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A2433]/10 bg-[#F3EDE3] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4782A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A5160]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A2433]/10 bg-[#1A2433] p-6 text-[#F3EDE3]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4782A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#D4782A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#F3EDE3]/68">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2433] text-[#F3EDE3]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Thompson Moving & Storage, Inc.</p>
            <p className="mt-2 text-sm text-[#F3EDE3]/65">Orland Park, IL · Moving customers since 1947</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EDE3]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Moving preview note" />
    </div>
  )
}

function CrateMark() {
  return (
    <svg viewBox="0 0 280 220" className="h-full w-full text-[#D4782A]/40" fill="none" aria-hidden>
      <rect x="36" y="48" width="208" height="132" stroke="currentColor" strokeWidth="1.4" />
      <path d="M36 92h208M36 136h208M88 48v132M192 48v132" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    local: <path d="M4 16h10V8H4v8ZM14 12h4l2 4h-6" />,
    long: <path d="M4 12h16M14 8l6 4-6 4" />,
    home: <path d="M4 11 12 4l8 7v8H4v-8Z" />,
    biz: <path d="M6 19V7h12v12M9 10h2M13 10h2M9 14h2M13 14h2" />,
    pack: <path d="M5 8h14v11H5zM5 8l7-3 7 3" />,
    store: <path d="M6 9h12v10H6zM9 9V7h6v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.thompson-page { color-scheme: light; }
.thompson-kraft {
  background:
    radial-gradient(circle at 82% 16%, rgba(212,120,42,0.2), transparent 28%),
    radial-gradient(circle at 10% 82%, rgba(36,48,68,0.4), transparent 34%),
    repeating-linear-gradient(135deg, rgba(232,201,164,0.04) 0 2px, transparent 2px 16px),
    linear-gradient(180deg, #1A2433 0%, #141C28 100%);
}
`
