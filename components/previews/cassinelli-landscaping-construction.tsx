"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "cassinelli-page"

const THEME: ConsultTheme = {
  ink: "#1C1E1A",
  paper: "#EFE6D6",
  accent: "#6B7A52",
  muted: "#3E4638",
  surface: "#F7F1E6",
  field: "#EFE6D6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "land", label: "Landscaping" },
  { id: "build", label: "Construction" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName }> = {
  "Landscape installation": { category: "land", icon: "plant" },
  "Irrigation design and installation": { category: "land", icon: "water" },
  "Patios and pavers": { category: "land", icon: "paver" },
  "Retaining walls": { category: "land", icon: "wall" },
  "Outdoor kitchens and fire pits": { category: "land", icon: "fire" },
  "Water features": { category: "land", icon: "feature" },
  "Landscape lighting": { category: "land", icon: "light" },
  "Commercial landscape maintenance": { category: "land", icon: "care" },
  "Decks and fences": { category: "build", icon: "deck" },
  Excavation: { category: "build", icon: "earth" },
  "Snow plowing": { category: "build", icon: "snow" },
}

type IconName = "plant" | "water" | "paver" | "wall" | "fire" | "feature" | "light" | "care" | "deck" | "earth" | "snow"

export function CassinelliLandscapingConstructionPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("land")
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
        ...(SERVICE_META[name] ?? { category: "land" as const, icon: "plant" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EFE6D6] text-[#1C1E1A] selection:bg-[#C4A07A]/35 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A07A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C1E1A" foreground="#EFE6D6" accent="#C4A07A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A07A]/30 bg-[#1C1E1A]/94 shadow-[0_12px_40px_rgba(18,20,16,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1C1E1A]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#EFE6D6] sm:text-[1.3rem]`}>
              Cassinelli
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A07A] uppercase">Landscaping & Construction · Dayton</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EFE6D6]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#C4A07A]">
              Work
            </a>
            <a href="#area" className="transition-colors hover:text-[#C4A07A]">
              Area
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A07A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A07A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EFE6D6] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C4A07A] px-3.5 text-[13px] font-semibold text-[#1C1E1A] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#3D4F3A] text-[#EFE6D6]">
          <div className="cassinelli-canyon pointer-events-none absolute inset-0" aria-hidden />
          <div className="cassinelli-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <StoneMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(17rem,0.8fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A07A] uppercase">
                High desert · Dayton, NV · Since {lead.foundedYear}
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,9vw,6rem)] leading-[0.88] tracking-[-0.045em]`}>
                Stone, sage,
                <span className="mt-1 block italic text-[#E2C8A4]">and outdoor rooms.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#EFE6D6]/80">{lead.tagline}</p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#EFE6D6]/72">Led by {lead.principal}.</p>
              ) : null}
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-3 max-w-xl text-sm leading-relaxed text-[#EFE6D6]/72">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={tel}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A07A] px-6 text-base font-semibold tracking-tight text-[#1C1E1A] transition hover:-translate-y-0.5 hover:bg-[#D4B48C]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EFE6D6]/30 px-6 text-base font-semibold tracking-tight text-[#EFE6D6] transition hover:-translate-y-0.5 hover:border-[#C4A07A] hover:text-[#C4A07A]"
                >
                  Prepare a request
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A07A]/35 bg-[#2C3A2A]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A07A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A07A] uppercase">Family owned</p>
              <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>{lead.foundedYear}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE6D6]/55 uppercase">Office</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#EFE6D6]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={tel} className="text-lg font-semibold tracking-tight hover:text-[#C4A07A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#EFE6D6]/55 uppercase">Principal</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#3D4F3A] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#EFE6D6]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="cassinelli-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B7A52] uppercase">The work</p>
              <h2 id="cassinelli-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Landscaping on one side. Construction on the other.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4638]">
                Filter the published services. Landscape installation, stone, water, and lighting sit with the outdoor
                living work; decks, excavation, and snow plowing sit with construction.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Landscaping and construction">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`cassinelli-tab-${tab.id}`}
                    aria-controls="cassinelli-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1C1E1A] text-[#EFE6D6]"
                        : "border border-[#1C1E1A]/15 bg-[#F7F1E6] text-[#1C1E1A] hover:border-[#C4A07A] hover:text-[#6B7A52]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="cassinelli-panel" role="tabpanel" aria-labelledby={`cassinelli-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C1E1A]/10 bg-[#F7F1E6] p-5 shadow-[0_10px_30px_rgba(28,30,26,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A07A]/70 hover:shadow-[0_18px_40px_rgba(28,30,26,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4A07A]/40 bg-[#EFE6D6] text-[#6B7A52] transition group-hover:bg-[#1C1E1A] group-hover:text-[#C4A07A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#6B7A52] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="area" aria-labelledby="cassinelli-area" className="scroll-mt-24 bg-[#1C1E1A] text-[#EFE6D6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A07A] uppercase">Service area</p>
              <h2 id="cassinelli-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Dayton, Carson Valley, and the Tahoe side of the work.
              </h2>
              {lead.established ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#EFE6D6]/72">{lead.established}</p> : null}
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lead.serviceArea.map((place, index) => (
                <Reveal key={place} delay={reduced ? 0 : index * 60} as="li" className="border border-white/10 bg-[#2A2C28] px-5 py-4 text-sm">
                  {place}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="cassinelli-consult" className="bg-[#E4D3B8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B7A52] uppercase">Request</p>
              <h2 id="cassinelli-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the office, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4638]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the office
                number to speak with Cassinelli Landscaping & Construction directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-12 items-center justify-center bg-[#1C1E1A] px-5 text-sm font-semibold text-[#EFE6D6]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-[#1C1E1A]/20 px-5 text-sm font-semibold">
                  Open request drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="cassinelli-contact" className="scroll-mt-24 border-t border-[#1C1E1A]/10 bg-[#F7F1E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6B7A52] uppercase">Dayton, NV</p>
              <h2 id="cassinelli-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Visit, call, or write.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#3E4638]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1C1E1A]/10 bg-[#EFE6D6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6B7A52] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C1E1A]/10 bg-[#1C1E1A] p-6 text-[#EFE6D6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A07A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4A07A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1C1E1A]/10 bg-[#EFE6D6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6B7A52] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all text-base underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C1E1A] text-[#EFE6D6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Cassinelli Landscaping & Construction</p>
            <p className="mt-2 text-sm text-[#EFE6D6]/65">Dayton, NV · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EFE6D6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Landscape request" />
    </div>
  )
}

function StoneMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A07A]/30" fill="none" aria-hidden>
      <path d="M70 300 150 120h80l70 180H70Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M150 120 190 300M230 120 210 300" stroke="currentColor" strokeWidth="1.2" />
      <path d="M110 220h180" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="300" cy="110" r="36" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    plant: (
      <>
        <path d="M12 20V10" />
        <path d="M12 12c-4-1-6-4-6-7 4 0 6 2 6 7Z" />
        <path d="M12 11c4-1 6-4 6-7-4 0-6 2-6 7Z" />
      </>
    ),
    water: <path d="M12 5c4 6 6 8 6 11a6 6 0 1 1-12 0c0-3 2-5 6-11Z" />,
    paver: (
      <>
        <rect x="4" y="5" width="7" height="6" />
        <rect x="13" y="5" width="7" height="6" />
        <rect x="4" y="13" width="7" height="6" />
        <rect x="13" y="13" width="7" height="6" />
      </>
    ),
    wall: <path d="M4 18h16M6 18V8h12v10M6 13h12" />,
    fire: <path d="M12 19c4-3 5-6 3-9-1 2-3 2-3 0 0 3-3 4-3 7 0 2 1 3 3 2Z" />,
    feature: <path d="M5 16c3-6 11-6 14 0M8 16v3h8v-3M12 8v5" />,
    light: <path d="M12 4v3M8 9h8l-1 6H9L8 9Zm2 6v4h4v-4" />,
    care: <path d="M4 17c2-6 4-6 6 0 2-6 4-6 6 0 2-6 4-6 4 0" />,
    deck: <path d="M4 16h16M6 16V9h12v7M8 9V6h8v3" />,
    earth: <path d="M4 16c3-5 13-5 16 0M7 16v3h10v-3" />,
    snow: <path d="M12 4v16M6 8l12 8M18 8 6 16" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.cassinelli-page { color-scheme: light; }
.cassinelli-canyon {
  background:
    radial-gradient(circle at 16% 20%, rgba(196,160,122,0.22), transparent 30%),
    linear-gradient(rgba(196,160,122,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,160,122,0.08) 1px, transparent 1px),
    linear-gradient(180deg, #3D4F3A 0%, #2C3A2A 100%);
  background-size: auto, 48px 48px, 48px 48px, auto;
}
.cassinelli-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
