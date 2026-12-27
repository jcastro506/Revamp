"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "berg-page"

const THEME: ConsultTheme = {
  ink: "#1A1612",
  paper: "#E8DCC8",
  accent: "#C45C3A",
  muted: "#4A4036",
  surface: "#F3EBDD",
  field: "#E8DCC8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "print", label: "Screen Printing" },
  { id: "stitch", label: "Embroidery" },
  { id: "art", label: "Art & Wholesale" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Custom screen printing": {
    category: "print",
    icon: "print",
    note: "Custom screen printing from the Corinna shop.",
  },
  "Ready-made t-shirts and hats": {
    category: "print",
    icon: "shirt",
    note: "Ready-made t-shirts and hats alongside custom print work.",
  },
  "Custom embroidery": {
    category: "stitch",
    icon: "stitch",
    note: "Custom embroidery for smaller runs and finished goods.",
  },
  "In-house art department": {
    category: "art",
    icon: "art",
    note: "An in-house art department prepares the work before it goes to press or stitch.",
  },
  "Promotional products": {
    category: "art",
    icon: "promo",
    note: "Promotional products sit with the shop’s custom and wholesale work.",
  },
  Wholesale: {
    category: "art",
    icon: "crate",
    note: "Wholesale, with goods sold at Maine retailers.",
  },
}

type IconName = "print" | "shirt" | "stitch" | "art" | "promo" | "crate"

export function BergActivewearPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("print")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const tel = toTelHref(lead.phone)
  const tollFree = lead.extraPhones?.[0]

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
        ...(SERVICE_META[name] ?? { category: "art" as const, icon: "art" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8DCC8] text-[#1A1612] selection:bg-[#C45C3A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C45C3A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1612" foreground="#E8DCC8" accent="#C45C3A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#1A1612]/12 bg-[#E8DCC8]/94 backdrop-blur-md" : "border-[#1A1612]/10 bg-[#E8DCC8]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] sm:text-[1.4rem]`}>Berg Activewear</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#1F3A2E] uppercase">Corinna, Maine · Since {lead.foundedYear}</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1A1612]/72 lg:flex" aria-label="Preview sections">
            <a href="#press" className="transition-colors hover:text-[#C45C3A]">
              The press
            </a>
            <a href="#shop" className="transition-colors hover:text-[#C45C3A]">
              The shop
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C45C3A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1A1612]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Proof
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1A1612] px-3.5 text-[13px] font-semibold text-[#E8DCC8] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="berg-canvas pointer-events-none absolute inset-0" aria-hidden />
          <RegistrationMarks />
          <div ref={parallaxRef} className="pointer-events-none absolute top-16 right-8 hidden h-56 w-56 will-change-transform md:block" aria-hidden>
            <StitchMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#C45C3A] uppercase">
              Custom screen printing and embroidery · Dexter Road
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-4xl text-[clamp(3rem,10vw,6.2rem)] leading-[0.88] tracking-[-0.04em]`}>
              Ink on cotton.
              <span className="mt-1 block italic text-[#1F3A2E]">Stitch on cloth.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#4A4036]">
              {lead.businessName} is a Maine-owned print and embroidery shop in Corinna. {lead.established}
            </p>
            {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm text-[#4A4036]">{lead.hours}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={tel}
                className="inline-flex min-h-14 items-center justify-center bg-[#1A1612] px-6 text-base font-semibold text-[#E8DCC8] transition hover:-translate-y-0.5 hover:bg-[#2A241C]"
              >
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#1A1612]/25 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#C45C3A] hover:text-[#C45C3A]"
              >
                Preview demo form
              </button>
            </div>
            {tollFree ? (
              <p className="pv-hero-in pv-hero-in-6 mt-4 text-sm text-[#4A4036]">
                Toll-free{" "}
                <a href={toTelHref(tollFree.phone)} className="font-semibold underline-offset-4 hover:underline">
                  {tollFree.phone}
                </a>
                . Primary tap-to-call is {lead.phone}.
              </p>
            ) : null}
          </div>
        </section>

        <section className="border-y border-dashed border-[#1A1612]/20 bg-[#1F3A2E] text-[#E8DCC8]">
          <div className="mx-auto grid max-w-6xl gap-px sm:grid-cols-2 lg:grid-cols-4">
            <Reveal className="px-5 py-6 sm:px-6">
              <p className={`${display} text-3xl tracking-[-0.03em]`}>50,000</p>
              <p className="mt-2 text-sm text-[#E8DCC8]/75">sq. ft. production and warehouse facility</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70} className="px-5 py-6 sm:px-6">
              <p className={`${display} text-3xl tracking-[-0.03em]`}>Over 35,000</p>
              <p className="mt-2 text-sm text-[#E8DCC8]/75">dozen shirts printed or embroidered per year</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 140} className="px-5 py-6 sm:px-6">
              <p className={`${display} text-3xl tracking-[-0.03em]`}>3–12</p>
              <p className="mt-2 text-sm text-[#E8DCC8]/75">dozen pieces: smaller custom runs</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 210} className="px-5 py-6 sm:px-6">
              <p className={`${display} text-3xl tracking-[-0.03em]`}>Around 20</p>
              <p className="mt-2 text-sm text-[#E8DCC8]/75">employees</p>
            </Reveal>
          </div>
        </section>

        <section id="press" aria-labelledby="berg-press" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C3A] uppercase">The press</p>
              <h2 id="berg-press" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Screen printing, embroidery, then art and wholesale.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Print, embroidery, and wholesale">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`berg-tab-${tab.id}`}
                    aria-controls="berg-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 border border-dashed px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "border-[#1A1612] bg-[#1A1612] text-[#E8DCC8]"
                        : "border-[#1A1612]/25 bg-[#F3EBDD] text-[#1A1612] hover:border-[#C45C3A] hover:text-[#C45C3A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="berg-panel" role="tabpanel" aria-labelledby={`berg-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group relative h-full border border-[#1A1612]/12 bg-[#F3EBDD] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C45C3A]/50"
                >
                  <span className="absolute top-3 right-3 h-3 w-3 border-t border-r border-[#C45C3A]/50" aria-hidden />
                  <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#C45C3A]/50" aria-hidden />
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#1F3A2E]/30 bg-[#E8DCC8] text-[#1F3A2E] transition group-hover:bg-[#1A1612] group-hover:text-[#E8DCC8]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C45C3A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4036]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="berg-shop" className="scroll-mt-24 bg-[#1A1612] text-[#E8DCC8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C3A] uppercase">Family shop</p>
              <h2 id="berg-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Maine-owned since {lead.foundedYear}.
              </h2>
              {lead.established ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E8DCC8]/72">{lead.established}</p> : null}
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal
                  key={point}
                  delay={reduced ? 0 : index * 50}
                  as="li"
                  className="border border-dashed border-white/15 px-4 py-3 text-sm leading-relaxed text-[#E8DCC8]/86"
                >
                  {point}
                </Reveal>
              ))}
            </ul>
            <p className="mt-8 text-sm text-[#E8DCC8]/65">{lead.serviceArea.join(" · ")}</p>
          </div>
        </section>

        <section aria-labelledby="berg-consult" className="bg-[#F3EBDD]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45C3A] uppercase">Custom run</p>
              <h2 id="berg-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4036]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap {lead.phone} to
                speak with Berg Activewear directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="berg-contact" className="scroll-mt-24 border-t border-[#1A1612]/10 bg-[#E8DCC8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F3A2E] uppercase">Corinna, ME</p>
              <h2 id="berg-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Dexter Road, Suite A.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#4A4036]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-dashed border-[#1A1612]/20 bg-[#F3EBDD] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C45C3A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1612]/10 bg-[#1A1612] p-6 text-[#E8DCC8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C45C3A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C45C3A]">
                    {lead.phone}
                  </a>
                  {tollFree ? (
                    <p className="mt-4 text-sm text-[#E8DCC8]/70">
                      Toll-free{" "}
                      <a href={toTelHref(tollFree.phone)} className="font-semibold underline-offset-4 hover:underline">
                        {tollFree.phone}
                      </a>
                    </p>
                  ) : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1612] text-[#E8DCC8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Berg Activewear</p>
            <p className="mt-2 text-sm text-[#E8DCC8]/65">Corinna, ME · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8DCC8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Print or embroidery note" />
    </div>
  )
}

function RegistrationMarks() {
  return (
    <div className="pointer-events-none absolute inset-4 hidden md:block" aria-hidden>
      <span className="absolute top-0 left-0 h-6 w-6 border-t border-l border-[#1A1612]/35" />
      <span className="absolute top-0 right-0 h-6 w-6 border-t border-r border-[#1A1612]/35" />
      <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-[#1A1612]/35" />
      <span className="absolute right-0 bottom-0 h-6 w-6 border-r border-b border-[#1A1612]/35" />
    </div>
  )
}

function StitchMark() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full text-[#1F3A2E]/35" fill="none" aria-hidden>
      <rect x="28" y="36" width="144" height="128" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 5" />
      <path d="M48 70h104M48 100h104M48 130h80" stroke="#C45C3A" strokeWidth="1.4" opacity="0.55" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    print: <path d="M6 8h12v4H6zM8 12v6h8v-6M9 5h6v3H9z" />,
    shirt: <path d="M8 6 5 9l2 2v8h10v-8l2-2-3-3-2 2h-4L8 6Z" />,
    stitch: <path d="M6 12h12M8 8v8M12 8v8M16 8v8" />,
    art: <path d="M6 16 12 6l6 10H6Zm6-3v.1" />,
    promo: <path d="M7 7h10v10H7zM10 10h4M10 13h4" />,
    crate: <path d="M5 9h14v10H5zM5 13h14M9 9v10M15 9v10" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.berg-page { color-scheme: light; }
.berg-canvas {
  background:
    radial-gradient(circle at 18% 12%, rgba(196,92,58,0.12), transparent 28%),
    radial-gradient(circle at 88% 70%, rgba(31,58,46,0.1), transparent 32%),
    repeating-linear-gradient(0deg, rgba(26,22,18,0.03) 0 1px, transparent 1px 7px),
    linear-gradient(180deg, #E8DCC8 0%, #E2D4BE 100%);
}
`
