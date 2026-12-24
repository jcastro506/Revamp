"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "bennys-page"

const THEME: ConsultTheme = {
  ink: "#2A1C14",
  paper: "#F6EFE4",
  accent: "#6B2430",
  muted: "#4A3A30",
  surface: "#FFF9F1",
  field: "#F6EFE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the kitchen" },
  { id: "day", label: "Breakfast & lunch" },
  { id: "evening", label: "Evening & coffee" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  Breakfast: { category: "day", icon: "breakfast" },
  Lunch: { category: "day", icon: "lunch" },
  "Dinner on Friday and Saturday nights (per 2019 Chicago Tribune)": { category: "evening", icon: "dinner" },
  Coffee: { category: "evening", icon: "coffee" },
}

type IconName = "breakfast" | "lunch" | "dinner" | "coffee"

export function BennysPlacePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)

  useEffect(() => {
    setMotionReady(!reduced)
  }, [reduced])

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
        ...(SERVICE_META[name] ?? { category: "day" as const, icon: "breakfast" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6EFE4] text-[#2A1C14] selection:bg-[#C4A15B]/30 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A15B]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A1C14" foreground="#F6EFE4" accent="#C4A15B" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-white/10 bg-[#2A1C14]/94 backdrop-blur-md" : "border-white/10 bg-[#2A1C14]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F6EFE4]`}>Benny&apos;s Place</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A15B] uppercase">Oswego · Breakfast & lunch</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6EFE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#kitchen" className="hover:text-[#C4A15B]">
              Kitchen
            </a>
            <a href="#house" className="hover:text-[#C4A15B]">
              The house
            </a>
            <a href="#contact" className="hover:text-[#C4A15B]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A15B]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6EFE4] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#6B2430] px-3.5 text-[13px] font-semibold text-[#F6EFE4] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A1C14] text-[#F6EFE4]">
          <div className="bennys-walnut pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-x-0 top-0 h-1.5 bg-[#C4A15B]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <PlateMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A15B] uppercase">Oswego, Illinois · Family owned since {lead.foundedYear}</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
              Benny&apos;s Place
              <span className="mt-2 block italic text-[#E2C98A]">breakfast and lunch in town.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F6EFE4]/78">
              {lead.tagline}
              {lead.principal ? ` Owner ${lead.principal} opened the restaurant in ${lead.foundedYear}.` : ""} Call to confirm hours.
            </p>
            <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#6B2430] px-6 text-base font-semibold text-[#F6EFE4]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#F6EFE4]/30 px-6 text-base font-semibold"
              >
                Prepare a visit note
              </button>
            </div>
          </div>
        </section>

        <section id="house" className="bg-[#6B2430] text-[#F6EFE4]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A15B] uppercase">Oswego</p>
              <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug md:text-3xl`}>
                Village of Oswego Business of the Month, June 2026.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="kitchen" aria-labelledby="bennys-kitchen">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B2430] uppercase">From the kitchen</p>
              <h2 id="bennys-kitchen" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Breakfast, lunch, coffee, and weekend dinner.
              </h2>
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
                    id={`bennys-tab-${tab.id}`}
                    aria-controls="bennys-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#2A1C14] text-[#F6EFE4]" : "border border-[#2A1C14]/15 bg-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="bennys-panel" role="tabpanel" aria-labelledby={`bennys-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="h-full border border-[#2A1C14]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A15B]/40 bg-[#F6EFE4] text-[#6B2430]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8">
              <div className="border border-[#2A1C14]/10 bg-[#F6EFE4] p-6 md:p-8">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#6B2430] uppercase">House plate</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>Benny&apos;s Frittata</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A3A30]">
                  Named among the restaurant&apos;s signature dishes in a 2019 Chicago Tribune report.
                </p>
              </div>
            </Reveal>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#2A1C14]/10 bg-[#F6EFE4] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="bennys-consult" className="bg-[#E8DCC8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B2430] uppercase">Visit</p>
              <h2 id="bennys-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the restaurant, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A3A30]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the restaurant
                number to speak with Benny&apos;s Place directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B2430] uppercase">Oswego, IL</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-4 text-base text-[#4A3A30]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm text-[#4A3A30]">Call to confirm hours.</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#2A1C14]/10 bg-[#F6EFE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6B2430] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#2A1C14]/10 bg-[#2A1C14] p-6 text-[#F6EFE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15B] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A1C14] text-[#F6EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Benny&apos;s Place</p>
            <p className="mt-2 text-sm text-[#F6EFE4]/65">Oswego, IL · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6EFE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Visit note" />
    </div>
  )
}

function PlateMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C4A15B]/35" fill="none" aria-hidden>
      <circle cx="120" cy="120" r="72" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="120" cy="120" r="48" stroke="currentColor" strokeWidth="1.3" />
      <path d="M120 48v-16M120 208v-16" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    breakfast: <path d="M6 14c0-5 12-5 12 0v4H6v-4ZM9 10V7h6v3" />,
    lunch: <path d="M5 11h14v7H5zM8 11V8h8v3" />,
    dinner: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    coffee: <path d="M7 8h8v10H7zM15 10h3v5h-3" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.bennys-page { color-scheme: light; }
.bennys-walnut {
  background:
    linear-gradient(180deg, rgba(196,161,91,0.12), transparent 28%),
    repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 22px),
    linear-gradient(180deg, #2A1C14 0%, #3A261C 100%);
}
`
