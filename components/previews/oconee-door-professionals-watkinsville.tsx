"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { ExactTelStickyCall } from "@/components/previews/leads-172-175-call"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "oconee-door-page"
const TEL = "tel:+16787631696"
const SERVING = "Serving Watkinsville & Oconee County"

const THEME: ConsultTheme = {
  ink: "#1A1C1A",
  paper: "#F3EDE3",
  accent: "#C4841A",
  muted: "#4A4E48",
  surface: "#FBF7F0",
  field: "#F3EDE3",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "doors", label: "Doors" },
  { id: "hardware", label: "Springs & motors" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Garage door services": {
    category: "doors",
    icon: "door",
    note: "Garage door services from Oconee Door Professionals in Watkinsville.",
  },
  "Garage door installation": {
    category: "doors",
    icon: "install",
    note: "Garage door installation for Watkinsville and Oconee County.",
  },
  "Garage door spring conversion": {
    category: "hardware",
    icon: "spring",
    note: "Garage door spring conversion.",
  },
  "Garage door motor replacement": {
    category: "hardware",
    icon: "motor",
    note: "Garage door motor replacement.",
  },
}

type IconName = "door" | "install" | "spring" | "motor"

export function OconeeDoorProfessionalsWatkinsvillePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "doors" as const, icon: "door" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EDE3] text-[#1A1C1A] selection:bg-[#E8A317]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E8A317]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <ExactTelStickyCall tel={TEL} phone={lead.phone} name={lead.businessName} background="#1A1C1A" foreground="#F3EDE3" accent="#E8A317" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#E8A317]/25 bg-[#1A1C1A]/94 shadow-[0_12px_40px_rgba(10,12,10,0.34)] backdrop-blur-md" : "border-white/10 bg-[#1A1C1A]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.02rem] leading-none tracking-[-0.03em] text-[#F3EDE3] sm:text-[1.28rem]`}>
              Oconee Door
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.18em] text-[#E8A317] uppercase">
              Professionals · Watkinsville
            </p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EDE3]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#E8A317]">
              Work
            </a>
            <a href="#area" className="transition-colors hover:text-[#E8A317]">
              Area
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E8A317]">
              Call
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E8A317]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EDE3] uppercase"
            >
              Note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#E8A317] px-3.5 text-[13px] font-semibold tracking-tight whitespace-nowrap text-[#1A1C1A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1C1A] text-[#F3EDE3]">
          <div className="oconee-steel pointer-events-none absolute inset-0" aria-hidden />
          <div className="oconee-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-6 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block"
            aria-hidden
          >
            <DoorMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.18fr)_minmax(17rem,0.82fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E8A317] uppercase">
                Garage door services · Watkinsville, GA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.55rem,8.4vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Garage doors,
                <span className="mt-1 block italic text-[#E8A317]">locally owned in Watkinsville.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EDE3]/78">
                Oconee Door Professionals is a locally owned and operated garage door company based in Watkinsville, with
                over eight years of garage door experience. {SERVING}.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#E8A317] px-6 text-base font-semibold tracking-tight text-[#1A1C1A] transition hover:-translate-y-0.5 hover:bg-[#F0B42A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EDE3]/30 px-6 text-base font-semibold tracking-tight text-[#F3EDE3] transition hover:-translate-y-0.5 hover:border-[#E8A317] hover:text-[#E8A317]"
                >
                  Prepare a call note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#E8A317]/40 bg-[#242824]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#E8A317]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8A317] uppercase">Service area</p>
              <p className={`${display} mt-3 text-[1.85rem] leading-tight tracking-[-0.04em]`}>{SERVING}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE3]/55 uppercase">Based in</dt>
                  <dd className="mt-1 leading-relaxed">Watkinsville, GA</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE3]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#E8A317]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE3]/55 uppercase">Experience</dt>
                  <dd className="mt-1 leading-relaxed">Over eight years of garage door experience</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1C1A] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EDE3]/88 sm:px-6">
                {item}
              </li>
            ))}
            <li className="bg-[#1A1C1A] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EDE3]/88 sm:px-6">
              Joined the Oconee County Chamber in 2026
            </li>
          </ul>
        </section>

        <section id="services" aria-labelledby="oconee-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A12] uppercase">Published work</p>
              <h2 id="oconee-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Installation, spring conversion, and motor replacement.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4E48]">
                Filter the verified garage door list. Call to talk through the job.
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
                    id={`oconee-tab-${tab.id}`}
                    aria-controls="oconee-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1A1C1A] text-[#F3EDE3]"
                        : "border border-[#1A1C1A]/15 bg-[#FBF7F0] text-[#1A1C1A] hover:border-[#E8A317] hover:text-[#8A5A12]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="oconee-panel" role="tabpanel" aria-labelledby={`oconee-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A1C1A]/10 bg-[#FBF7F0] p-5 shadow-[0_10px_30px_rgba(26,28,26,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#E8A317]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#E8A317]/40 bg-[#F3EDE3] text-[#8A5A12] transition group-hover:bg-[#1A1C1A] group-hover:text-[#E8A317]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5A12] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4E48]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="area" aria-labelledby="oconee-area" className="scroll-mt-24 bg-[#1A1C1A] text-[#F3EDE3]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8A317] uppercase">Where the work is</p>
              <h2 id="oconee-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                {SERVING}.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {lead.serviceArea.map((area, index) => (
                <Reveal key={area} delay={reduced ? 0 : index * 70} className="border border-white/10 bg-[#242824] p-6">
                  <p className={`${display} text-3xl tracking-[-0.03em]`}>{area}</p>
                </Reveal>
              ))}
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/10 p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Locally owned</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE3]/72">
                  Locally owned and operated, based in Watkinsville, with over eight years of garage door experience.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>2026</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE3]/72">Joined the Oconee County Chamber in 2026.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="oconee-consult" className="bg-[#E7DFD0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A12] uppercase">Call the shop line</p>
              <h2 id="oconee-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Oconee Door Professionals, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4E48]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the number to speak
                with Oconee Door Professionals directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#1A1C1A] px-5 text-sm font-semibold text-[#F3EDE3]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1A1C1A]/20 px-5 text-sm font-semibold"
                >
                  Open call drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="oconee-contact" className="scroll-mt-24 border-t border-[#1A1C1A]/10 bg-[#FBF7F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A12] uppercase">Watkinsville, GA</p>
              <h2 id="oconee-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                {SERVING}.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A1C1A]/10 bg-[#F3EDE3] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5A12] uppercase">Area</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{SERVING}</p>
                  <p className="mt-4 text-sm text-[#4A4E48]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1C1A]/10 bg-[#1A1C1A] p-6 text-[#F3EDE3]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8A317] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E8A317]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1C1A] text-[#F3EDE3]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Oconee Door Professionals</p>
            <p className="mt-2 text-sm text-[#F3EDE3]/65">{SERVING}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EDE3]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Call note" />
    </div>
  )
}

function DoorMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E8A317]/28" fill="none" aria-hidden>
      <path d="M78 86h264v248H78z" stroke="currentColor" strokeWidth="3" />
      <path d="M78 148h264M78 210h264M78 272h264" stroke="currentColor" strokeWidth="1.6" />
      <path d="M108 112h48M108 174h48M108 236h48M108 298h48" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="318" cy="210" r="8" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    door: <path d="M5 19V6h14v13H5Zm0-4h14M5 11h14" />,
    install: <path d="M4 18h16M7 18V8l5-3 5 3v10" />,
    spring: <path d="M8 5c4 2 4 4 0 6s-4 4 0 6 4 4 0 6M16 5c-4 2-4 4 0 6s4 4 0 6-4 4 0 6" />,
    motor: <path d="M7 9h10v8H7zM10 9V6h4v3M9 17v2h6v-2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.oconee-door-page { color-scheme: light; }
.oconee-steel {
  background:
    radial-gradient(circle at 16% 18%, rgba(232,163,23,0.22), transparent 34%),
    linear-gradient(180deg, #1A1C1A 0%, #242824 100%);
}
.oconee-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
