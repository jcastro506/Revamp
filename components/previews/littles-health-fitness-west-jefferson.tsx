"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "littles-page"
const TEL = "tel:+13368467474"

const THEME: ConsultTheme = {
  ink: "#121816",
  paper: "#E8E2D4",
  accent: "#2F6B4F",
  muted: "#3E4A44",
  surface: "#F4F0E6",
  field: "#E8E2D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All offerings" },
  { id: "member", label: "Memberships" },
  { id: "train", label: "Classes & training" },
  { id: "pass", label: "Passes" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "24/7 gym memberships": {
    category: "member",
    icon: "clock",
    note: "24/7 gym memberships. Members have 24-hour access.",
  },
  "Student, senior, military and corporate memberships": {
    category: "member",
    icon: "group",
    note: "Student, senior, military and corporate memberships.",
  },
  "Group fitness classes": {
    category: "train",
    icon: "class",
    note: "Group fitness classes at Little's Health & Fitness in West Jefferson.",
  },
  "Personal training": {
    category: "train",
    icon: "train",
    note: "Personal training. The gym lists certified personal trainers.",
  },
  "Day, week and month passes": {
    category: "pass",
    icon: "pass",
    note: "Day, week and month passes.",
  },
}

type IconName = "clock" | "group" | "class" | "train" | "pass"

const STAFFED_HOURS = [
  { day: "Mon–Tue", hours: "8am–7:30pm" },
  { day: "Wed", hours: "8am–4pm" },
  { day: "Thu", hours: "8am–7:30pm" },
  { day: "Fri", hours: "8am–4:30pm" },
  { day: "Sat", hours: "9am–12pm" },
] as const

export function LittlesHealthFitnessWestJeffersonPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "member" as const, icon: "clock" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8E2D4] text-[#121816] selection:bg-[#2F6B4F]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C45C26]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#121816" foreground="#E8E2D4" accent="#C45C26" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-white/10 bg-[#121816]/94 shadow-[0_12px_40px_rgba(8,12,10,0.32)] backdrop-blur-md"
            : "border-white/10 bg-[#121816]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E8E2D4] sm:text-[1.35rem]`}>
              Little&apos;s
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C45C26] uppercase">Health & Fitness · Ashe County</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8E2D4]/78 lg:flex" aria-label="Preview sections">
            <a href="#floor" className="transition-colors hover:text-[#C45C26]">
              The floor
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C45C26]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C45C26]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C45C26]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8E2D4] uppercase transition hover:border-[#C45C26] hover:bg-[#C45C26]/10"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C45C26] px-3.5 text-[13px] font-semibold text-[#F4F0E6] transition hover:bg-[#D46A32] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#121816] text-[#E8E2D4]">
          <div className="littles-ridge pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <RidgeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C45C26] uppercase">
                Gym & fitness · West Jefferson, NC
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.6rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                First fitness center
                <span className="mt-2 block italic text-[#8FCBAA]">in Ashe County.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#E8E2D4]/78">{lead.tagline}</p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#E8E2D4]/68">
                40 years serving the community. 24-hour member access.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C45C26] px-6 text-base font-semibold text-[#F4F0E6] transition hover:-translate-y-0.5 hover:bg-[#D46A32]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E8E2D4]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#C45C26] hover:text-[#C45C26]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#2F6B4F]/40 bg-[#1A2420]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.3)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C45C26]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8FCBAA] uppercase">Hwy 194 N</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>24/7 access</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed text-[#E8E2D4]/75">{lead.address}</p> : null}
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8E2D4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C45C26]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#E8E2D4]/55 uppercase">Owner</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E8E2D4]/55 uppercase">Serving</dt>
                  <dd className="mt-1">{lead.serviceArea.join(" · ")}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#121816]/90 px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E8E2D4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="floor" aria-labelledby="littles-floor" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6B4F] uppercase">The floor</p>
              <h2 id="littles-floor" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Memberships, classes, training, and passes.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4A44]">
                Filter the published offerings. Little&apos;s Health & Fitness serves West Jefferson and Ashe County.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Gym categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`littles-tab-${tab.id}`}
                    aria-controls="littles-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#121816] text-[#E8E2D4]" : "border border-[#121816]/15 bg-[#F4F0E6] hover:border-[#2F6B4F]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="littles-panel"
              role="tabpanel"
              aria-labelledby={`littles-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#121816]/10 bg-[#F4F0E6] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#2F6B4F]/55"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#2F6B4F]/35 bg-[#E8E2D4] text-[#2F6B4F]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4A44]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="hours" aria-labelledby="littles-hours" className="scroll-mt-24 bg-[#121816] text-[#E8E2D4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C26] uppercase">Staffed hours</p>
              <h2 id="littles-hours" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Staffed hours, plus 24/7 member access.
              </h2>
              {lead.hours ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E8E2D4]/72">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {STAFFED_HOURS.map((row, index) => (
                <Reveal
                  key={row.day}
                  delay={reduced ? 0 : index * 60}
                  className="border border-white/10 bg-[#1A2420] p-5"
                >
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8FCBAA] uppercase">{row.day}</p>
                  <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>{row.hours}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8 border border-[#2F6B4F]/35 bg-[#1A2420] p-6">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#8FCBAA] uppercase">Benefit programs</p>
              <p className="mt-3 text-base leading-relaxed text-[#E8E2D4]/82">
                Little&apos;s Health & Fitness accepts SilverSneakers and other fitness benefit programs. The gym also
                accepts several insurance fitness programs, including SilverSneakers. Certified personal trainers.
                Owner: Martin Little.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="littles-consult" className="bg-[#D9D2C2]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6B4F] uppercase">Call the gym</p>
              <h2 id="littles-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Little&apos;s, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A44]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Little&apos;s Health
                & Fitness directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#121816] px-5 text-sm font-semibold text-[#E8E2D4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="littles-contact" className="scroll-mt-24 border-t border-[#121816]/10 bg-[#F4F0E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6B4F] uppercase">West Jefferson, NC</p>
              <h2 id="littles-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                1114 Hwy 194 N.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#121816]/10 bg-[#E8E2D4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2F6B4F] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4A44]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#121816]/10 bg-[#121816] p-6 text-[#E8E2D4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C45C26] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C45C26]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#E8E2D4]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#121816] text-[#E8E2D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Little&apos;s Health & Fitness</p>
            <p className="mt-2 text-sm text-[#E8E2D4]/65">West Jefferson, NC · First fitness center in Ashe County</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8E2D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Gym preview note" />
    </div>
  )
}

function RidgeMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#8FCBAA]/35" fill="none" aria-hidden>
      <path d="M16 168 72 92l36 40 28-52 88 88" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="168" cy="58" r="18" stroke="currentColor" strokeWidth="1.3" />
      <path d="M48 196h144" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    clock: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    group: (
      <>
        <circle cx="8" cy="9" r="2.4" />
        <circle cx="16" cy="9" r="2.4" />
        <path d="M4 19c1-3 7-3 8 0m0 0c1-3 7-3 8 0" />
      </>
    ),
    class: (
      <>
        <path d="M5 18V8l7-3 7 3v10" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    train: (
      <>
        <path d="M6 12h12" />
        <path d="M8 8v8M16 8v8" />
      </>
    ),
    pass: (
      <>
        <rect x="5" y="7" width="14" height="10" rx="1.5" />
        <path d="M9 12h6" />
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
.littles-page { color-scheme: light; }
.littles-ridge {
  background:
    radial-gradient(circle at 84% 12%, rgba(196,92,38,0.2), transparent 28%),
    radial-gradient(circle at 12% 78%, rgba(47,107,79,0.22), transparent 34%),
    linear-gradient(180deg, #121816 0%, #0E1412 100%);
}
`
