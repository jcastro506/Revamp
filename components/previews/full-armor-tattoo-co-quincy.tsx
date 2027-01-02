"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "fullarmor-page"
const TEL = "tel:+15176395419"
const HOURS_NOTE = "Call or stop by for availability"

const THEME: ConsultTheme = {
  ink: "#12100E",
  paper: "#EDE6D8",
  accent: "#B08A4A",
  muted: "#5A5348",
  surface: "#F6F0E6",
  field: "#EDE6D8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "tattoos", label: "Tattoos" },
  { id: "piercing", label: "Piercing" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  Tattoos: {
    category: "tattoos",
    icon: "tattoo",
    note: "Tattoos at Full Armor Tattoo Co. in downtown Quincy.",
  },
  Piercing: {
    category: "piercing",
    icon: "pierce",
    note: "Piercing at Full Armor Tattoo Co., offered with tattoos in the same studio.",
  },
}

type IconName = "tattoo" | "pierce"

export function FullArmorTattooCoQuincyPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("tattoos")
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
        ...(SERVICE_META[name] ?? { category: "tattoos" as const, icon: "tattoo" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EDE6D8] text-[#12100E] selection:bg-[#B08A4A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B08A4A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#12100E" foreground="#EDE6D8" accent="#B08A4A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#B08A4A]/30 bg-[#12100E]/94 shadow-[0_12px_40px_rgba(12,10,8,0.32)] backdrop-blur-md"
            : "border-white/10 bg-[#12100E]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#EDE6D8] sm:text-[1.3rem]`}>
              Full Armor
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.18em] text-[#B08A4A] uppercase">
              Tattoo Co. · Quincy
            </p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EDE6D8]/78 lg:flex" aria-label="Preview sections">
            <a href="#studio" className="transition-colors hover:text-[#B08A4A]">
              Studio
            </a>
            <a href="#hours" className="transition-colors hover:text-[#B08A4A]">
              Availability
            </a>
            <a href="#contact" className="transition-colors hover:text-[#B08A4A]">
              Contact
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#B08A4A]/55 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EDE6D8] uppercase transition hover:border-[#B08A4A] hover:bg-[#B08A4A]/12 sm:px-3.5 sm:text-[12px]"
            >
              <span className="sm:hidden">Note</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B08A4A] px-3.5 text-[13px] font-semibold whitespace-nowrap text-[#12100E] transition hover:bg-[#C49A58] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#12100E] text-[#EDE6D8]">
          <div className="fullarmor-ink pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-4 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <ArmorOrnament />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-8 pb-40 sm:px-8 md:pt-20 md:pb-16">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#B08A4A] uppercase">
              Tattoo & piercing studio · Quincy, Michigan
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-4xl text-[clamp(2.3rem,8.2vw,5.6rem)] leading-[0.92] tracking-[-0.045em] md:mt-5`}>
              Full Armor
              <span className="mt-2 block italic text-[#D4BC8A]">Tattoo Co.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-4 max-w-xl text-base leading-relaxed text-[#EDE6D8]/80 sm:text-lg md:mt-5">
              Tattoo and piercing studio in downtown Quincy. Soft opening in March 2026. Listed on Michigan&apos;s state
              list of licensed body art facilities.
            </p>
            <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#EDE6D8]/70">{HOURS_NOTE}</p>
            {lead.address ? (
              <p className="pv-hero-in pv-hero-in-4 mt-2 max-w-xl text-sm leading-relaxed text-[#EDE6D8]/70">{lead.address}</p>
            ) : null}
            <div className="pv-hero-in pv-hero-in-5 mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-row sm:gap-3 md:mt-8">
              <a
                href={TEL}
                className="inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#B08A4A] px-2 text-[13px] font-semibold text-[#12100E] transition hover:-translate-y-0.5 hover:bg-[#C49A58] sm:min-h-14 sm:px-6 sm:text-base"
              >
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-12 items-center justify-center border border-[#EDE6D8]/30 px-2 text-[13px] font-semibold text-[#EDE6D8] transition hover:-translate-y-0.5 hover:border-[#B08A4A] hover:text-[#D4BC8A] sm:min-h-14 sm:px-6 sm:text-base"
              >
                Preview demo form
              </button>
            </div>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((point) => (
              <li key={point} className="bg-[#12100E] px-5 py-4 text-[12px] font-semibold tracking-[0.12em] text-[#EDE6D8]/88 uppercase sm:px-6">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section id="hours" className="scroll-mt-24 bg-[#B08A4A] text-[#12100E]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#12100E]/70 uppercase">Availability</p>
              <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{HOURS_NOTE}</p>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#1C1814] text-[#EDE6D8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B08A4A] uppercase">Downtown Quincy</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Licensed body art facility on Chicago Street.
              </h2>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <div className="grid gap-4 sm:grid-cols-2">
                <article className="border border-white/10 bg-[#12100E] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08A4A] uppercase">Opening</p>
                  <p className={`${display} mt-3 text-2xl leading-snug`}>Soft opening March 2026</p>
                </article>
                <article className="border border-white/10 bg-[#12100E] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08A4A] uppercase">Chamber</p>
                  <p className={`${display} mt-3 text-2xl leading-snug`}>Branch County Chamber, 2026</p>
                </article>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="studio" aria-labelledby="fullarmor-studio" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A32] uppercase">The studio</p>
              <h2 id="fullarmor-studio" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Tattoos and piercing, together in one studio.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A5348]">
                Tattoo and piercing services together, at a licensed body art facility in downtown Quincy.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Studio work">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`fullarmor-tab-${tab.id}`}
                    aria-controls="fullarmor-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#12100E] text-[#EDE6D8]" : "border border-[#12100E]/15 bg-[#F6F0E6] hover:border-[#B08A4A]/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="fullarmor-panel"
              role="tabpanel"
              aria-labelledby={`fullarmor-tab-${category}`}
              className="mt-8 grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.9fr)]"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#12100E]/10 bg-[#F6F0E6] p-6 shadow-[0_12px_30px_rgba(18,16,14,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B08A4A]/45"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B08A4A]/30 bg-[#EDE6D8] text-[#8A6A32]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A5348]">{service.note}</p>
                </Reveal>
              ))}
              <Reveal delay={reduced ? 0 : 80} className="border border-[#12100E]/10 bg-[#12100E] p-6 text-[#EDE6D8]">
                <ArmorOrnament compact />
                <p className="mt-4 text-sm leading-relaxed text-[#EDE6D8]/70">
                  Downtown Quincy · Call or stop by for availability
                </p>
              </Reveal>
            </div>
            <p className="mt-8 text-sm leading-relaxed text-[#5A5348]">{lead.serviceArea.join(" · ")}</p>
          </div>
        </section>

        <section aria-labelledby="fullarmor-consult" className="bg-[#E2D6C4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A32] uppercase">Call the studio</p>
              <h2 id="fullarmor-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Full Armor Tattoo Co., or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A5348]">
                This preview form does not send a request to a server. {HOURS_NOTE}.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#12100E]/10 bg-[#F6F0E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A32] uppercase">Quincy, MI</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A5348]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm text-[#5A5348]">{HOURS_NOTE}</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#12100E] text-[#EDE6D8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Full Armor Tattoo Co.</p>
            <p className="mt-2 text-sm text-[#EDE6D8]/65">Quincy, MI · Downtown tattoo and piercing studio</p>
          </div>
          <PreviewCredit
            slug={lead.slug}
            className="max-w-md text-xs leading-7 text-[#EDE6D8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Studio preview note"
      />
    </div>
  )
}

function ArmorOrnament({ compact = false }: { compact?: boolean }) {
  return (
    <svg viewBox="0 0 240 240" className={compact ? "h-40 w-full" : "h-full w-full"} fill="none" aria-hidden>
      <path d="M120 28 196 68v72c0 42-32 72-76 84-44-12-76-42-76-84V68L120 28Z" stroke="#B08A4A" strokeWidth="1.4" opacity="0.7" />
      <path d="M120 52 176 80v52c0 28-22 50-56 60-34-10-56-32-56-60V80L120 52Z" stroke="#EDE6D8" strokeWidth="1" opacity="0.28" />
      <path d="M120 78v92M86 112h68M96 148h48" stroke="#B08A4A" strokeWidth="1.1" opacity="0.55" />
      <circle cx="120" cy="112" r="10" stroke="#EDE6D8" strokeWidth="1" opacity="0.35" />
      <path d="M48 196c24-10 48-10 72 0s48 10 72 0" stroke="#B08A4A" strokeWidth="1" opacity="0.35" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    tattoo: <path d="M6 18 16 6l2 2L8 20H6v-2Zm10-10 2 2" />,
    pierce: <path d="M12 5v14M8 9h8M9 15h6" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.fullarmor-page { color-scheme: light; }
.fullarmor-ink {
  background:
    radial-gradient(circle at 16% 18%, rgba(176,138,74,0.28), transparent 32%),
    radial-gradient(circle at 84% 8%, rgba(237,230,216,0.08), transparent 28%),
    repeating-linear-gradient(135deg, rgba(237,230,216,0.035) 0 1px, transparent 1px 14px),
    linear-gradient(180deg, #12100E 0%, #1C1814 100%);
}
`
