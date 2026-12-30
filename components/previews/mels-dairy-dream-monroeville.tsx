"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "melsdream-page"
const TEL = "tel:+12517432483"
const HOURS_NOTE = "Call (251) 743-2483 for current hours."

const THEME: ConsultTheme = {
  ink: "#1C3330",
  paper: "#F7F1E4",
  accent: "#C43B3B",
  muted: "#4A5A54",
  surface: "#FFF9F0",
  field: "#F7F1E4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "kitchen", label: "Kitchen" },
  { id: "sweets", label: "Shakes & Ice Cream" },
  { id: "takeout", label: "Takeout" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  Hamburgers: {
    category: "kitchen",
    icon: "burger",
    note: "Hamburgers at Mel's Dairy Dream in Monroeville.",
  },
  "Steak and fish sandwiches": {
    category: "kitchen",
    icon: "sandwich",
    note: "Steak and fish sandwiches.",
  },
  "Chicken tenders": {
    category: "kitchen",
    icon: "tenders",
    note: "Chicken tenders from the Monroeville restaurant.",
  },
  "Homemade milkshakes": {
    category: "sweets",
    icon: "shake",
    note: "Homemade milkshakes.",
  },
  "Ice cream": {
    category: "sweets",
    icon: "scoop",
    note: "Ice cream at Mel's Dairy Dream.",
  },
  Takeout: {
    category: "takeout",
    icon: "box",
    note: "Takeout in Monroeville, AL.",
  },
}

type IconName = "burger" | "sandwich" | "tenders" | "shake" | "scoop" | "box"

export function MelsDairyDreamMonroevillePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("kitchen")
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
        ...(SERVICE_META[name] ?? { category: "kitchen" as const, icon: "burger" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div
      className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F1E4] text-[#1C3330] selection:bg-[#C43B3B]/20 ${reduced ? "" : "pv-on"}`}
    >
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C43B3B]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C3330" foreground="#F7F1E4" accent="#7EC8B0" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#1C3330]/10 bg-[#F7F1E4]/94 shadow-[0_12px_40px_rgba(28,51,48,0.1)] backdrop-blur-md"
            : "border-[#1C3330]/10 bg-[#F7F1E4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] sm:text-[1.35rem]`}>
              Mel&apos;s Dairy Dream
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.16em] text-[#C43B3B] uppercase sm:tracking-[0.2em]">Monroeville · Historic district</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1C3330]/75 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="transition-colors hover:text-[#C43B3B]">
              Menu
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C43B3B]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C43B3B]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1C3330]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#C43B3B] sm:px-3.5 sm:text-[12px]"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C43B3B] px-3.5 text-[13px] font-semibold text-[#F7F1E4] transition hover:bg-[#D44A4A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="melsdream-checker pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-x-0 top-0 h-2 bg-[#C43B3B]" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 right-2 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <ShakeMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-14 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#C43B3B] uppercase">
              Old-fashioned fast food & ice cream · Monroeville, Alabama
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(2.9rem,8.6vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
              Mel&apos;s Dairy Dream
              <span className="mt-2 block italic text-[#C43B3B]">homemade milkshakes in the historic district.</span>
            </h1>
            <p className={`${display} pv-hero-in pv-hero-in-3 mt-5 max-w-xl text-2xl leading-snug italic`}>{lead.tagline}</p>
            {lead.principal ? (
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.04em] text-[#4A5A54]">Owner: {lead.principal}</p>
            ) : null}
            <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#4A5A54]">{HOURS_NOTE}</p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={TEL}
                className="inline-flex min-h-14 items-center justify-center bg-[#C43B3B] px-6 text-base font-semibold text-[#F7F1E4] transition hover:-translate-y-0.5 hover:bg-[#D44A4A]"
              >
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#1C3330]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#1C3330]"
              >
                Preview demo form
              </button>
            </div>
          </div>
        </section>

        <section id="hours" className="scroll-mt-24 bg-[#1C3330] text-[#F7F1E4]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#7EC8B0] uppercase">Hours</p>
              <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{HOURS_NOTE}</p>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#C43B3B] text-[#F7F1E4]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 sm:px-8 md:grid-cols-2">
            {lead.differentiators.map((point, index) => (
              <Reveal key={point} delay={reduced ? 0 : index * 70}>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F7F1E4]/75 uppercase">
                  {index === 0 ? "Monroeville" : "Shakes"}
                </p>
                <p className={`${display} mt-2 text-2xl leading-snug md:text-3xl`}>{point}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="menu" aria-labelledby="melsdream-menu" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C43B3B] uppercase">The restaurant</p>
              <h2 id="melsdream-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Hamburgers, sandwiches, chicken tenders, homemade milkshakes, and ice cream.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`melsdream-tab-${tab.id}`}
                    aria-controls="melsdream-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#1C3330] text-[#F7F1E4]"
                        : "border border-[#1C3330]/15 bg-[#FFF9F0] hover:border-[#C43B3B]/40"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="melsdream-panel"
              role="tabpanel"
              aria-labelledby={`melsdream-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#1C3330]/10 bg-[#FFF9F0] p-6 shadow-[0_12px_30px_rgba(28,51,48,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C43B3B]/45"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#7EC8B0]/70 bg-[#F7F1E4] text-[#1C3330]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5A54]">{service.note}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-sm leading-relaxed text-[#4A5A54]">
              {lead.location} · Monroeville&apos;s historic district
            </p>
          </div>
        </section>

        <section aria-labelledby="melsdream-consult" className="bg-[#DCEBE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C43B3B] uppercase">Call the restaurant</p>
              <h2 id="melsdream-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Mel&apos;s Dairy Dream, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5A54]">
                This preview form does not send a request to a server. {HOURS_NOTE}
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#1C3330]/10 bg-[#FFF9F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C43B3B] uppercase">Monroeville, AL</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>
                Monroeville&apos;s historic district
              </h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#4A5A54]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm text-[#4A5A54]">{HOURS_NOTE}</p>
              {lead.principal ? <p className="mt-3 text-sm text-[#4A5A54]">Owner: {lead.principal}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C3330] text-[#F7F1E4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Mel&apos;s Dairy Dream</p>
            <p className="mt-2 text-sm text-[#F7F1E4]/65">Monroeville, AL · Historic district</p>
          </div>
          <PreviewCredit
            slug={lead.slug}
            className="max-w-md text-xs leading-7 text-[#F7F1E4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Dairy Dream preview note"
      />
    </div>
  )
}

function ShakeMark() {
  return (
    <svg viewBox="0 0 220 220" className="h-full w-full" fill="none" aria-hidden>
      <path d="M86 48h48l-8 28H94L86 48Z" stroke="#C43B3B" strokeWidth="1.4" opacity="0.5" />
      <path d="M94 76h32l10 92H84L94 76Z" stroke="#1C3330" strokeWidth="1.4" opacity="0.35" />
      <path d="M110 28c8 10 8 18 0 24" stroke="#7EC8B0" strokeWidth="1.3" opacity="0.7" />
      <circle cx="110" cy="118" r="10" stroke="#C43B3B" strokeWidth="1.2" opacity="0.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    burger: <path d="M5 11h14M6 11c0-3 2.5-5 6-5s6 2 6 5M6 14h12v3H6z" />,
    sandwich: <path d="M5 10h14v3H5zM6 13h12v4H6z" />,
    tenders: <path d="M7 8c2 0 3 2 3 4s-1 5-3 5-3-3-3-5 1-4 3-4Zm10 0c2 0 3 2 3 4s-1 5-3 5-3-3-3-5 1-4 3-4Z" />,
    shake: <path d="M9 6h6l-1 4H10L9 6Zm1 4h4l2 10H8l2-10Z" />,
    scoop: <path d="M8 13a4 4 0 1 1 8 0M7 13h10l-1 6H8l-1-6Z" />,
    box: <path d="M5 9h14v10H5zM5 9l7-4 7 4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.melsdream-page { color-scheme: light; }
.melsdream-checker {
  background:
    radial-gradient(circle at 84% 16%, rgba(196,59,59,0.12), transparent 30%),
    radial-gradient(circle at 12% 78%, rgba(126,200,176,0.22), transparent 34%),
    repeating-linear-gradient(90deg, rgba(28,51,48,0.035) 0 18px, transparent 18px 36px),
    repeating-linear-gradient(0deg, rgba(28,51,48,0.03) 0 18px, transparent 18px 36px),
    linear-gradient(180deg, #F7F1E4 0%, #EFE4D0 100%);
}
`
