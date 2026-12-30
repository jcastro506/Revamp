"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "crystalskin-page"
const TEL = "tel:+14357900777"
const HOURS_NOTE = "Call (435) 790-0777 for current hours."

const THEME: ConsultTheme = {
  ink: "#120E0C",
  paper: "#F4EDE4",
  accent: "#C41E3A",
  muted: "#5A5148",
  surface: "#FBF6F0",
  field: "#F4EDE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "tattoo", label: "Tattoos" },
  { id: "pierce", label: "Piercing" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Custom tattoos": {
    category: "tattoo",
    icon: "custom",
    note: "Custom tattoos at Crystal Skin Tattoo & Art Studio in Vernal.",
  },
  "Flash tattoos": {
    category: "tattoo",
    icon: "flash",
    note: "Flash tattoos from the Vernal studio.",
  },
  "Black and grey tattoos": {
    category: "tattoo",
    icon: "grey",
    note: "Black and grey tattoos.",
  },
  "Body piercing": {
    category: "pierce",
    icon: "pierce",
    note: "Body piercing with the studio piercers.",
  },
  "Piercing jewelry": {
    category: "pierce",
    icon: "jewel",
    note: "Piercing jewelry at the Vernal studio.",
  },
}

type IconName = "custom" | "flash" | "grey" | "pierce" | "jewel"

export function CrystalSkinTattooArtStudioPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("tattoo")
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
        ...(SERVICE_META[name] ?? { category: "tattoo" as const, icon: "custom" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div
      className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EDE4] text-[#120E0C] selection:bg-[#C41E3A]/22 ${reduced ? "" : "pv-on"}`}
    >
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C41E3A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#120E0C" foreground="#F4EDE4" accent="#C41E3A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C41E3A]/30 bg-[#120E0C]/94 shadow-[0_12px_40px_rgba(18,14,12,0.32)] backdrop-blur-md"
            : "border-white/10 bg-[#120E0C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F4EDE4] sm:text-[1.3rem]`}>
              Crystal Skin
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C41E3A] uppercase">Tattoo & Art · Vernal</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4EDE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#C41E3A]">
              Studio
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C41E3A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C41E3A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C41E3A]/55 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4EDE4] uppercase transition hover:border-[#C41E3A] hover:bg-[#C41E3A]/12 sm:px-3.5 sm:text-[12px]"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C41E3A] px-3.5 text-[13px] font-semibold text-[#F4EDE4] transition hover:bg-[#D42A46] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#120E0C] text-[#F4EDE4]">
          <div className="crystalskin-ink pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-6 -right-10 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <NeedleMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#C41E3A] uppercase">
              Tattoo & piercing studio · Vernal, Utah
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-4xl text-[clamp(2.8rem,8.4vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
              Crystal Skin
              <span className="mt-2 block italic text-[#E8B4B8]">Tattoo & Art Studio</span>
            </h1>
            <p className={`${display} pv-hero-in pv-hero-in-3 mt-5 max-w-xl text-2xl leading-snug italic text-[#F4EDE4]/88`}>
              {lead.tagline}
            </p>
            {lead.principal ? (
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm tracking-[0.04em] text-[#F4EDE4]/70">Owner: {lead.principal}</p>
            ) : null}
            <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#F4EDE4]/72">{HOURS_NOTE}</p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={TEL}
                className="inline-flex min-h-14 items-center justify-center bg-[#C41E3A] px-6 text-base font-semibold text-[#F4EDE4] transition hover:-translate-y-0.5 hover:bg-[#D42A46]"
              >
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#F4EDE4]/30 px-6 text-base font-semibold text-[#F4EDE4] transition hover:-translate-y-0.5 hover:border-[#C41E3A] hover:text-[#E8B4B8]"
              >
                Preview demo form
              </button>
            </div>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((point) => (
              <li key={point} className="bg-[#120E0C] px-5 py-4 text-[12px] font-semibold tracking-[0.12em] text-[#F4EDE4]/88 uppercase sm:px-6">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section id="hours" className="scroll-mt-24 bg-[#C41E3A] text-[#F4EDE4]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4EDE4]/75 uppercase">Hours</p>
              <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{HOURS_NOTE}</p>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#1C1614] text-[#F4EDE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-center">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C41E3A] uppercase">Studio and gallery</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Tattoo studio and art gallery in Vernal.
              </h2>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <div className="grid gap-4 sm:grid-cols-2">
                <article className="border border-white/10 bg-[#120E0C] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C41E3A] uppercase">Artists</p>
                  <p className={`${display} mt-3 text-2xl leading-snug`}>Multiple tattoo artists and piercers</p>
                </article>
                <article className="border border-white/10 bg-[#120E0C] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C41E3A] uppercase">Owner</p>
                  <p className={`${display} mt-3 text-2xl leading-snug`}>{lead.principal ?? "Kevin Nicholas"}</p>
                </article>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="work" aria-labelledby="crystalskin-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C41E3A] uppercase">The studio</p>
              <h2 id="crystalskin-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Custom, flash, and black and grey tattoos. Body piercing and piercing jewelry.
              </h2>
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
                    id={`crystalskin-tab-${tab.id}`}
                    aria-controls="crystalskin-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#120E0C] text-[#F4EDE4]"
                        : "border border-[#120E0C]/15 bg-[#FBF6F0] hover:border-[#C41E3A]/40"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="crystalskin-panel"
              role="tabpanel"
              aria-labelledby={`crystalskin-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#120E0C]/10 bg-[#FBF6F0] p-6 shadow-[0_12px_30px_rgba(18,14,12,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C41E3A]/45"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C41E3A]/30 bg-[#F4EDE4] text-[#C41E3A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A5148]">{service.note}</p>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-sm leading-relaxed text-[#5A5148]">{lead.serviceArea.join(" · ")}</p>
          </div>
        </section>

        <section aria-labelledby="crystalskin-consult" className="bg-[#E8DCD0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C41E3A] uppercase">Call the studio</p>
              <h2 id="crystalskin-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Crystal Skin, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A5148]">
                This preview form does not send a request to a server. {HOURS_NOTE}
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#120E0C]/10 bg-[#FBF6F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C41E3A] uppercase">Vernal, UT</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A5148]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm text-[#5A5148]">{HOURS_NOTE}</p>
              {lead.principal ? <p className="mt-3 text-sm text-[#5A5148]">Owner: {lead.principal}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#120E0C] text-[#F4EDE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Crystal Skin Tattoo & Art Studio</p>
            <p className="mt-2 text-sm text-[#F4EDE4]/65">Vernal, UT · Tattoo studio and art gallery</p>
          </div>
          <PreviewCredit
            slug={lead.slug}
            className="max-w-md text-xs leading-7 text-[#F4EDE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"
          />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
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

function NeedleMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <path d="M48 188 168 52" stroke="#C41E3A" strokeWidth="1.4" opacity="0.5" />
      <path d="M168 52 188 40 176 64Z" fill="#C41E3A" opacity="0.4" />
      <circle cx="92" cy="148" r="28" stroke="#F4EDE4" strokeWidth="1.1" opacity="0.22" />
      <circle cx="148" cy="128" r="18" stroke="#C41E3A" strokeWidth="1.1" opacity="0.35" />
      <path d="M70 86h36M78 78v16" stroke="#F4EDE4" strokeWidth="1" opacity="0.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    custom: <path d="M6 18 16 6l2 2L8 20H6v-2Zm10-10 2 2" />,
    flash: <path d="M5 7h14v10H5zM8 10h8M8 13h5" />,
    grey: <path d="M7 17c2-8 8-8 10 0M9 11h6" />,
    pierce: <path d="M12 5v14M8 9h8M9 15h6" />,
    jewel: <path d="M12 5 18 10 12 19 6 10 12 5Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.crystalskin-page { color-scheme: light; }
.crystalskin-ink {
  background:
    radial-gradient(circle at 16% 18%, rgba(196,30,58,0.28), transparent 32%),
    radial-gradient(circle at 84% 8%, rgba(244,237,228,0.08), transparent 28%),
    repeating-linear-gradient(135deg, rgba(244,237,228,0.035) 0 1px, transparent 1px 14px),
    linear-gradient(180deg, #120E0C 0%, #1C1614 100%);
}
`
