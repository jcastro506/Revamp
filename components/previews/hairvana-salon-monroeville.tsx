"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "hairvana-page"
const TEL = "tel:+12517433034"

const THEME: ConsultTheme = {
  ink: "#2A2422",
  paper: "#F7F1EE",
  accent: "#B76E79",
  muted: "#5A504C",
  surface: "#FFFCFB",
  field: "#F7F1EE",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "hair", label: "Hair" },
  { id: "spa", label: "Spa & wellness" },
  { id: "lash", label: "Lashes & brows" },
  { id: "tan", label: "Tan" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Hair services": {
    category: "hair",
    icon: "hair",
    note: "Hair services at Hairvana Salon in Monroeville.",
  },
  "Head spa treatments": {
    category: "spa",
    icon: "spa",
    note: "Head spa treatments, listed among the salon’s beauty and wellness services.",
  },
  "Korean lash lifts": {
    category: "lash",
    icon: "lash",
    note: "Korean lash lifts at Hairvana Salon.",
  },
  Brows: {
    category: "lash",
    icon: "brow",
    note: "Brows at the Monroeville salon.",
  },
  "UV lash extensions": {
    category: "lash",
    icon: "uv",
    note: "UV lash extensions.",
  },
  "Spray tans": {
    category: "tan",
    icon: "spray",
    note: "Spray tans at Hairvana Salon.",
  },
  "Red light and tanning wellness beds": {
    category: "spa",
    icon: "bed",
    note: "Red light and tanning wellness beds.",
  },
}

type IconName = "hair" | "spa" | "lash" | "brow" | "uv" | "spray" | "bed"

export function HairvanaSalonMonroevillePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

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
        ...(SERVICE_META[name] ?? { category: "hair" as const, icon: "hair" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F1EE] text-[#2A2422] selection:bg-[#B76E79]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B76E79]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A2422" foreground="#F7F1EE" accent="#B76E79" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#2A2422]/10 bg-[#F7F1EE]/94 shadow-[0_12px_40px_rgba(42,36,34,0.1)] backdrop-blur-md"
            : "border-[#2A2422]/10 bg-[#F7F1EE]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] sm:text-[1.4rem]`}>Hairvana</p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.2em] text-[#B76E79] uppercase">Salon · Monroeville</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A2422]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#B76E79]">
              Services
            </a>
            <a href="#booking" className="transition-colors hover:text-[#B76E79]">
              Booking
            </a>
            <a href="#contact" className="transition-colors hover:text-[#B76E79]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#2A2422]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#B76E79] sm:px-3.5 sm:text-[12px]"
            >
              Consult
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#2A2422] px-3.5 text-[13px] font-semibold text-[#F7F1EE] transition hover:bg-[#3A322E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="hairvana-wash pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-10 right-4 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <SalonArcMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#B76E79] uppercase">
              Hair salon & beauty · Monroeville, Alabama
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(2.9rem,8.6vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
              Hair, head spa,
              <span className="mt-2 block italic text-[#B76E79]">and specialty lash work.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-5 max-w-xl text-lg leading-relaxed text-[#5A504C]">{lead.tagline}</p>
            {lead.principal ? (
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.04em] text-[#5A504C]">Owned by {lead.principal}</p>
            ) : null}
            {lead.established ? (
              <p className="pv-hero-in pv-hero-in-4 mt-3 max-w-xl text-sm leading-relaxed text-[#5A504C]">{lead.established}</p>
            ) : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={TEL}
                className="inline-flex min-h-14 items-center justify-center bg-[#2A2422] px-6 text-base font-semibold text-[#F7F1EE] transition hover:-translate-y-0.5 hover:bg-[#3A322E]"
              >
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#2A2422]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#B76E79] hover:text-[#B76E79]"
              >
                Prepare a salon note
              </button>
            </div>
          </div>
        </section>

        <section className="bg-[#2A2422] text-[#F7F1EE]">
          <div className="mx-auto grid max-w-6xl gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <p key={item} className="bg-[#2A2422] px-5 py-5 text-[13px] leading-relaxed text-[#F7F1EE]/88 sm:px-6">
                {item}
              </p>
            ))}
          </div>
        </section>

        <section id="services" aria-labelledby="hairvana-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B76E79] uppercase">The salon</p>
              <h2 id="hairvana-services" className={`${display} mt-3 max-w-3xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Hair, head spa, lashes, brows, spray tans, and wellness beds.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A504C]">
                Filter the published work. Every service listed here is taken from Hairvana Salon.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Salon service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`hairvana-tab-${tab.id}`}
                    aria-controls="hairvana-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#2A2422] text-[#F7F1EE]"
                        : "border border-[#2A2422]/15 bg-[#FFFCFB] hover:border-[#B76E79]/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="hairvana-panel"
              role="tabpanel"
              aria-labelledby={`hairvana-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#2A2422]/10 bg-[#FFFCFB] p-6 shadow-[0_12px_30px_rgba(42,36,34,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B76E79]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B76E79]/35 bg-[#F7F1EE] text-[#B76E79] transition group-hover:bg-[#2A2422] group-hover:text-[#F7F1EE]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A504C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#E7DDD6]">
          <div className="mx-auto grid max-w-6xl gap-4 px-5 py-14 sm:px-8 md:grid-cols-2">
            <Reveal className="border border-[#2A2422]/10 bg-[#F7F1EE] p-7">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B76E79] uppercase">Beauty</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Hair services, brows, Korean lash lifts, and UV lash extensions.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="border border-[#2A2422]/10 bg-[#2A2422] p-7 text-[#F7F1EE]">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9D7C8] uppercase">Wellness</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Head spa treatments, spray tans, and red light and tanning wellness beds.</p>
            </Reveal>
          </div>
        </section>

        <section id="booking" aria-labelledby="hairvana-booking" className="scroll-mt-24 bg-[#B76E79] text-[#F7F1EE]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase">Appointments</p>
              <h2 id="hairvana-booking" className={`${display} mt-3 max-w-3xl text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Online appointment booking is available.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F7F1EE]/82">
                Hairvana Salon lists online appointment booking. Call {lead.phone} to reach the salon at its current
                Monroeville location.
              </p>
              <a
                href={TEL}
                className="mt-7 inline-flex min-h-12 items-center bg-[#2A2422] px-5 text-sm font-semibold text-[#F7F1EE] transition hover:bg-[#3A322E]"
              >
                Call {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="hairvana-consult" className="bg-[#F7F1EE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B76E79] uppercase">Visit</p>
              <h2 id="hairvana-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Hairvana Salon, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A504C]">
                This preview form does not send a request to a server. Online appointment booking is available. Call{" "}
                {lead.phone} to reach the salon.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#2A2422]/10 bg-[#FFFCFB]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B76E79] uppercase">Monroeville, AL</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A504C]">{lead.serviceArea.join(" · ")}</p>
              {lead.principal ? <p className="mt-3 text-sm text-[#5A504C]">Owner: {lead.principal}</p> : null}
              {lead.established ? <p className="mt-3 text-sm text-[#5A504C]">{lead.established}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2422] text-[#F7F1EE]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Hairvana Salon</p>
            <p className="mt-2 text-sm text-[#F7F1EE]/65">Monroeville, AL · Owned by Nikki Helton</p>
          </div>
          <PreviewCredit
            slug={lead.slug}
            className="max-w-md text-xs leading-7 text-[#F7F1EE]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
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

function SalonArcMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <path d="M48 168c24-72 120-72 144 0" stroke="#B76E79" strokeWidth="1.5" opacity="0.4" />
      <path d="M72 168c16-44 80-44 96 0" stroke="#6B8F7A" strokeWidth="1.3" opacity="0.4" />
      <circle cx="120" cy="92" r="18" stroke="#B76E79" strokeWidth="1.3" opacity="0.35" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    hair: <path d="M8 18c0-6 2-10 4-12 2 2 4 6 4 12M7 10c2-4 8-4 10 0" />,
    spa: (
      <>
        <path d="M12 19c4-4 6-7 6-10a6 6 0 1 0-12 0c0 3 2 6 6 10Z" />
        <path d="M12 9v3" />
      </>
    ),
    lash: <path d="M5 14c3-6 11-6 14 0M8 14c1.5 2 2.5 2 4 0M12 14c1.5 2 2.5 2 4 0" />,
    brow: <path d="M5 13c3-4 11-4 14 0" />,
    uv: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 4v2M12 18v2M4 12h2M18 12h2" />
      </>
    ),
    spray: <path d="M9 8h6v11H9zM11 8V5h2v3M15 11h3" />,
    bed: <path d="M4 15h16v3H4zM6 15V11h12v4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.hairvana-page { color-scheme: light; }
.hairvana-wash {
  background:
    radial-gradient(circle at 84% 12%, rgba(183,110,121,0.16), transparent 32%),
    radial-gradient(circle at 12% 78%, rgba(107,143,122,0.16), transparent 30%),
    linear-gradient(180deg, #F7F1EE 0%, #EFE4DE 100%);
}
`
