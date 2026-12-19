"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "baker-page"

const THEME: ConsultTheme = {
  ink: "#141414",
  paper: "#F4F2EE",
  accent: "#8A7348",
  muted: "#3A342C",
  surface: "#FFFcf8",
  field: "#F4F2EE",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All studio work" },
  { id: "ceramic", label: "Ceramic" },
  { id: "detail", label: "Detailing" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Ceramic coatings and paint protection": { category: "ceramic", icon: "coat" },
  "Full-service interior and exterior auto detailing": { category: "detail", icon: "detail" },
}

type IconName = "coat" | "detail"

export function DetailedByBakerPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)
  const ceramic = lead.services.find((service) => service.toLowerCase().includes("ceramic"))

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
        ...(SERVICE_META[name] ?? { category: "detail" as const, icon: "detail" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F2EE] text-[#141414] selection:bg-[#E4D8C4] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8A7348]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#141414" foreground="#F4F2EE" accent="#8A7348" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#8A7348]/30 bg-[#141414]/94 shadow-[0_12px_40px_rgba(16,16,16,0.28)] backdrop-blur-md" : "border-white/10 bg-[#141414]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.25rem] italic leading-none tracking-[-0.03em] text-[#F4F2EE]`}>Baker</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4B48A] uppercase">Detailing · Douglassville</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4F2EE]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C4B48A]">
              Studio work
            </a>
            <a href="#studio" className="hover:text-[#C4B48A]">
              The studio
            </a>
            <a href="#contact" className="hover:text-[#C4B48A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4B48A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4F2EE] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C4B48A] px-3.5 text-[13px] font-semibold text-[#141414] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#141414] text-[#F4F2EE]">
          <div className="baker-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden />
          <div className="baker-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 -right-6 hidden h-[28rem] w-[28rem] will-change-transform md:block" aria-hidden>
            <GlossMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-14 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4B48A] uppercase">
                Douglassville, Pennsylvania{lead.foundedYear ? ` · Since ${lead.foundedYear}` : ""}
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 text-[clamp(3rem,12vw,6.4rem)] leading-[0.88] tracking-[-0.04em]`}>
                Detailed
                <span className="mt-1 block italic">by Baker</span>
              </h1>
              <p className={`${display} pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-2xl leading-snug text-[#F4F2EE]/78 italic`}>{lead.tagline}</p>
              {lead.established ? <p className="pv-hero-in pv-hero-in-3 mt-3 max-w-xl text-sm text-[#F4F2EE]/65">{lead.established}</p> : null}
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm leading-relaxed">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C4B48A] px-6 text-base font-semibold text-[#141414]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4F2EE]/30 px-6 text-base font-semibold"
                >
                  Prepare a studio note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 border border-[#C4B48A]/35 bg-[#1C1C1C]/80 p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4B48A] uppercase">Studio</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>{lead.address}</p>
              <a href={tel} className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold hover:text-[#C4B48A]">
                {lead.phone}
              </a>
            </aside>
          </div>
        </section>

        {ceramic ? (
          <section className="bg-[#8A7348] text-[#F4F2EE]" aria-label="Ceramic coatings">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4F2EE]/75 uppercase">Finish work</p>
                <p className={`${display} mt-3 max-w-3xl text-3xl leading-snug italic md:text-4xl`}>{ceramic}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="baker-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A7348] uppercase">Studio work</p>
              <h2 id="baker-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Ceramic coatings and full detailing.
              </h2>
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
                    id={`baker-tab-${tab.id}`}
                    aria-controls="baker-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#141414] text-[#F4F2EE]" : "border border-[#141414]/15 bg-white hover:border-[#8A7348]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="baker-panel" role="tabpanel" aria-labelledby={`baker-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="flex gap-4 border border-[#141414]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#8A7348]/30 bg-[#F4F2EE] text-[#8A7348]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="studio" aria-label="The studio" className="bg-[#EBE6DC]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <ul className="grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#141414]/10 bg-[#F4F2EE] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="baker-consult" className="bg-[#F4F2EE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A7348] uppercase">Inquiry</p>
              <h2 id="baker-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the studio, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3A342C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the studio
                number to speak with Detailed by Baker directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="baker-contact" className="border-t border-[#141414]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <h2 id="baker-contact" className={`${display} text-3xl tracking-[-0.03em]`}>
                {lead.serviceArea.join(" · ")}
              </h2>
              <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#141414] text-[#F4F2EE]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl italic tracking-[-0.03em]`}>Detailed by Baker</p>
            <p className="mt-2 text-sm text-[#F4F2EE]/65">Douglassville, PA · Since 2019</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F2EE]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Studio inquiry" />
    </div>
  )
}

function GlossMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4B48A]/28" fill="none" aria-hidden>
      <ellipse cx="210" cy="230" rx="140" ry="70" stroke="currentColor" strokeWidth="1.6" />
      <path d="M90 210c40-50 200-50 240 0" stroke="currentColor" strokeWidth="1.4" />
      <path d="M140 150c20 20 120 20 140 0" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    coat: <path d="M5 16c4-8 10-8 14 0M8 10h8v4H8z" />,
    detail: <path d="M4 14h16l-2-5H8L4 14Zm2 0v3h3v-3m8 0v3h3v-3" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.baker-page { color-scheme: light; }
.baker-grid {
  background-image:
    linear-gradient(rgba(196,180,138,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,180,138,0.08) 1px, transparent 1px);
  background-size: 38px 38px;
}
.baker-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
