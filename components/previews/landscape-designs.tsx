"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "ldi-page"

const THEME: ConsultTheme = {
  ink: "#1E2A24",
  paper: "#F7F4EE",
  accent: "#4F6B52",
  muted: "#3C4A40",
  surface: "#FFFcf7",
  field: "#F3EFE6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All practice" },
  { id: "design", label: "Design & stone" },
  { id: "garden", label: "Gardens & light" },
  { id: "nursery", label: "Plants & nursery" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Custom residential landscape design and installation": { category: "design", icon: "plan" },
  "Entrances, patios and walks": { category: "design", icon: "walk" },
  "Timber, natural stone and modular concrete retaining walls": { category: "design", icon: "wall" },
  "Brick and paver installations": { category: "design", icon: "paver" },
  "Aquatic features, ponds and waterfalls": { category: "garden", icon: "water" },
  "Theme, rock, zen and oriental (Japanese/Chinese) gardens": { category: "garden", icon: "zen" },
  "12-volt landscape and garden lighting": { category: "garden", icon: "light" },
  "Digitally recorded landscape consultations": { category: "garden", icon: "consult" },
  "Trees, shrubs and perennials": { category: "nursery", icon: "plant" },
  "Plant nursery (about 15,000 perennials and woody ornamentals grown annually)": { category: "nursery", icon: "nursery" },
}

type IconName = "plan" | "walk" | "wall" | "paver" | "water" | "zen" | "light" | "consult" | "plant" | "nursery"

export function LandscapeDesignsPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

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
        ...(SERVICE_META[name] ?? { category: "design" as const, icon: "plan" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)
  const lecturePhone = lead.extraPhones?.find((line) => line.label.toLowerCase().includes("lecture"))
  const nurseryPhone = lead.extraPhones?.find((line) => line.label.toLowerCase().includes("nursery"))

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F4EE] text-[#1E2A24] selection:bg-[#C9D7C4]/50 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8AA084]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1E2A24" foreground="#F7F4EE" accent="#8AA084" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#1E2A24]/10 bg-[#F7F4EE]/92 shadow-[0_10px_30px_rgba(30,42,36,0.08)] backdrop-blur-md" : "border-[#1E2A24]/10 bg-[#F7F4EE]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.25rem] italic leading-none tracking-[-0.03em] sm:text-[1.45rem]`}>Landscape Designs</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#4F6B52] uppercase">McFarland nursery · Madison office</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1E2A24]/75 lg:flex" aria-label="Preview sections">
            <a href="#practice" className="hover:text-[#4F6B52]">
              Practice
            </a>
            <a href="#places" className="hover:text-[#4F6B52]">
              Places
            </a>
            <a href="#contact" className="hover:text-[#4F6B52]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1E2A24]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Consult
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1E2A24] px-3.5 text-[13px] font-semibold text-[#F7F4EE] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="ldi-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-0 hidden h-72 w-40 will-change-transform md:block" aria-hidden>
            <StemMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-12 sm:px-8 md:pt-20 md:pb-16">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#4F6B52] uppercase">
              Landscape design · McFarland, WI
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-4xl text-[clamp(2.7rem,7.2vw,5.4rem)] leading-[0.94] tracking-[-0.04em]`}>
              Custom residential landscapes for Madison, Dane County, and southern Wisconsin.
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-2xl text-lg leading-relaxed text-[#3C4A40]">
              Landscape Designs, Inc. was founded in 1997. {lead.principal} has been designing residential landscapes since
              1973. The nursery grows its own stock in McFarland.
            </p>
            <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#1E2A24] px-6 text-base font-semibold text-[#F7F4EE]">
                Call the office {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#1E2A24]/20 px-6 text-base font-semibold"
              >
                Prepare a consultation note
              </button>
            </div>
          </div>
        </section>

        <section id="places" aria-labelledby="ldi-places" className="border-y border-[#1E2A24]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <Reveal>
              <h2 id="ldi-places" className={`${display} text-3xl tracking-[-0.03em]`}>
                Office and nursery
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {(lead.locations ?? []).map((place, index) => (
                <Reveal key={place.label} delay={reduced ? 0 : index * 80} as="article" className="border border-[#1E2A24]/10 bg-[#F7F4EE] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#4F6B52] uppercase">{place.label}</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{place.address}</p>
                  {place.phone ? (
                    <a href={toTelHref(place.phone)} className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold tracking-tight hover:text-[#4F6B52]">
                      {place.phone}
                    </a>
                  ) : null}
                  {place.phoneLabel ? <p className="text-sm text-[#3C4A40]">{place.phoneLabel}</p> : null}
                </Reveal>
              ))}
            </div>
            {lecturePhone ? (
              <Reveal className="mt-4 border border-[#1E2A24]/10 px-6 py-5">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4F6B52] uppercase">{lecturePhone.label}</p>
                <a href={toTelHref(lecturePhone.phone)} className="mt-2 inline-flex min-h-11 items-center text-xl font-semibold">
                  {lecturePhone.phone}
                </a>
              </Reveal>
            ) : null}
          </div>
        </section>

        <section id="practice" aria-labelledby="ldi-practice">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F6B52] uppercase">The practice</p>
              <h2 id="ldi-practice" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Design, gardens, and a working nursery.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Practice categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`ldi-tab-${tab.id}`}
                    aria-controls="ldi-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1E2A24] text-[#F7F4EE]" : "border border-[#1E2A24]/15 bg-white text-[#1E2A24] hover:border-[#8AA084]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="ldi-panel" role="tabpanel" aria-labelledby={`ldi-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#1E2A24]/10 bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#8AA084]"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#8AA084]/40 bg-[#F3EFE6] text-[#4F6B52]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4F6B52] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </p>
                    <h3 className={`${display} mt-2 text-[1.35rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="ldi-night" className="relative overflow-hidden bg-[#1A2420] text-[#F7F4EE]">
          <div className="ldi-dusk pointer-events-none absolute inset-0" aria-hidden />
          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9D7C4] uppercase">Night and nursery</p>
              <h2 id="ldi-night" className={`${display} mt-3 max-w-3xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Lighting, lectures, and plants grown on site.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} className="border border-white/10 bg-white/5 p-5 text-sm leading-relaxed text-[#F7F4EE]/82">
                  {point}
                </Reveal>
              ))}
            </div>
            {nurseryPhone ? (
              <Reveal className="mt-8">
                <a href={toTelHref(nurseryPhone.phone)} className="inline-flex min-h-12 items-center border border-[#C9D7C4]/40 px-5 text-sm font-semibold">
                  Nursery manager {nurseryPhone.phone}
                </a>
              </Reveal>
            ) : null}
          </div>
        </section>

        <section aria-labelledby="ldi-consult" className="bg-[#F7F4EE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F6B52] uppercase">Consultation</p>
              <h2 id="ldi-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the office, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3C4A40]">
                This preview form does not send a request to a server. Landscape Designs publishes digitally recorded
                landscape consultations. Use the form to prepare a call or email.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="ldi-contact" className="border-t border-[#1E2A24]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F6B52] uppercase">Service area</p>
              <h2 id="ldi-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.serviceArea.join(" · ")}
              </h2>
              <a href={`mailto:${lead.email}`} className="mt-6 inline-flex min-h-11 items-center break-all text-base underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1E2A24] text-[#F7F4EE]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl italic tracking-[-0.03em]`}>Landscape Designs, Inc.</p>
            <p className="mt-2 text-sm text-[#F7F4EE]/65">McFarland, WI · Founded 1997</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F4EE]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Landscape consultation" />
    </div>
  )
}

function StemMark() {
  return (
    <svg viewBox="0 0 120 220" className="h-full w-full text-[#4F6B52]/30" fill="none" aria-hidden>
      <path d="M60 210C58 140 66 90 58 16" stroke="currentColor" strokeWidth="1.2" />
      <path d="M59 160C34 150 16 128 10 96" stroke="currentColor" strokeWidth="1.2" />
      <path d="M61 124C88 112 108 88 114 56" stroke="currentColor" strokeWidth="1.2" />
      <path d="M58 80C40 70 26 48 24 24" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    plan: <path d="M5 19V7l7-3 7 3v12H5Z" />,
    walk: <path d="M4 18c4-8 12-8 16 0M8 10h8" />,
    wall: <path d="M4 18h16M6 18V8h12v10M6 13h12" />,
    paver: (
      <>
        <rect x="4" y="5" width="7" height="6" />
        <rect x="13" y="5" width="7" height="6" />
        <rect x="4" y="13" width="7" height="6" />
        <rect x="13" y="13" width="7" height="6" />
      </>
    ),
    water: <path d="M12 4c4 6 6 8 6 11a6 6 0 1 1-12 0c0-3 2-5 6-11Z" />,
    zen: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 5v14M5 12h14" />
      </>
    ),
    light: (
      <>
        <path d="M12 3v3M12 18v3M4 12h3M17 12h3" />
        <circle cx="12" cy="12" r="4" />
      </>
    ),
    consult: <path d="M5 6h14v9H9l-4 3V6Z" />,
    plant: (
      <>
        <path d="M12 20V10" />
        <path d="M12 12c-4-1-6-4-6-7 4 0 6 2 6 7Z" />
        <path d="M12 11c4-1 6-4 6-7-4 0-6 2-6 7Z" />
      </>
    ),
    nursery: (
      <>
        <path d="M4 19h16" />
        <path d="M7 19V9l5-4 5 4v10" />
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
.ldi-page { color-scheme: light; }
.ldi-wash {
  background:
    radial-gradient(circle at 80% 10%, rgba(138,160,132,0.18), transparent 32%),
    linear-gradient(180deg, #F7F4EE 0%, #EEF3EA 100%);
}
.ldi-dusk {
  background:
    radial-gradient(circle at 20% 20%, rgba(201,215,196,0.12), transparent 28%),
    radial-gradient(circle at 80% 70%, rgba(138,160,132,0.1), transparent 30%);
}
`
