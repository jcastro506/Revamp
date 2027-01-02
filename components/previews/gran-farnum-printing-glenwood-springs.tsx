"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "farnum-page"
const TEL = "tel:+19709459605"

const THEME: ConsultTheme = {
  ink: "#1A1612",
  paper: "#F6F1E7",
  accent: "#B4332A",
  muted: "#4A433A",
  surface: "#FBF8F1",
  field: "#F6F1E7",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "print", label: "Print" },
  { id: "design", label: "Design" },
  { id: "finish", label: "Mail, signs & promo" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Full-color printing": {
    category: "print",
    icon: "press",
    note: "Full-color printing. The shop offers digital and traditional printing.",
  },
  "Graphic design": {
    category: "design",
    icon: "design",
    note: "Graphic design from Gran Farnum Printing in Glenwood Springs.",
  },
  "Business cards and stationery": {
    category: "print",
    icon: "card",
    note: "Business cards and stationery.",
  },
  "Brochures and postcards": {
    category: "print",
    icon: "brochure",
    note: "Brochures and postcards.",
  },
  "Mailing services": {
    category: "finish",
    icon: "mail",
    note: "Mailing services from the same local business that designs and prints.",
  },
  "Signs and banners": {
    category: "finish",
    icon: "banner",
    note: "Signs and banners.",
  },
  "Labels and promotional products": {
    category: "finish",
    icon: "label",
    note: "Labels and promotional products.",
  },
}

type IconName = "press" | "design" | "card" | "brochure" | "mail" | "banner" | "label"

export function GranFarnumPrintingGlenwoodSpringsPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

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
        ...(SERVICE_META[name] ?? { category: "print" as const, icon: "press" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6F1E7] text-[#1A1612] selection:bg-[#B4332A]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B4332A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1612" foreground="#F6F1E7" accent="#B4332A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#B4332A]/25 bg-[#1A1612]/94 shadow-[0_12px_40px_rgba(12,10,8,0.3)] backdrop-blur-md"
            : "border-white/10 bg-[#1A1612]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#F6F1E7] sm:text-[1.3rem]`}>
              Gran Farnum
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.16em] text-[#E0B15A] uppercase sm:tracking-[0.2em]">
              <span className="sm:hidden">Glenwood Springs</span>
              <span className="hidden sm:inline">Printing · Glenwood Springs</span>
            </p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6F1E7]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#E0B15A]">
              Work
            </a>
            <a href="#shop" className="transition-colors hover:text-[#E0B15A]">
              The shop
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E0B15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center whitespace-nowrap border border-[#E0B15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6F1E7] uppercase transition hover:border-[#E0B15A] hover:bg-[#E0B15A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B4332A] px-3.5 text-[13px] font-semibold text-[#FBF8F1] transition hover:bg-[#C7443A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1612] text-[#F6F1E7]">
          <div className="farnum-press pointer-events-none absolute inset-0" aria-hidden />
          <div className="farnum-crop pointer-events-none absolute inset-4 border border-[#F6F1E7]/10 md:inset-8" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-10 right-8 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <PressMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-16 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:pt-24">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.22em] text-[#E0B15A] uppercase">
                Commercial printing & graphic design · Glenwood Springs, CO · Since {lead.foundedYear ?? "1979"}
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.4vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Design, printing and mailing from one local shop.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F6F1E7]/78">
                Gran Farnum Printing opened in Glenwood Springs in 1979. The shop offers graphic design, digital and
                traditional printing, and mailing services.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-lg text-sm leading-relaxed text-[#E0B15A]">Call for hours.</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#B4332A] px-6 text-base font-semibold text-[#FBF8F1] transition hover:-translate-y-0.5 hover:bg-[#C7443A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6F1E7]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#E0B15A] hover:text-[#E0B15A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#E0B15A]/35 bg-[#241E18]/85 p-6">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B4332A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0B15A] uppercase">Grand Avenue</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>1526 Grand</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F6F1E7]/72">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6F1E7]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#E0B15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6F1E7]/55 uppercase">Owner</dt>
                  <dd className="mt-1">Stacey James</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6F1E7]/55 uppercase">Hours</dt>
                  <dd className="mt-1">Call for hours</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1612] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F6F1E7]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="farnum-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4332A] uppercase">The shop list</p>
              <h2 id="farnum-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Printing, design, stationery, mail, signs and promotional work.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Print shop categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`farnum-tab-${tab.id}`}
                    aria-controls="farnum-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1A1612] text-[#F6F1E7]" : "border border-[#1A1612]/15 bg-[#FBF8F1] hover:border-[#B4332A]/45"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="farnum-panel"
              role="tabpanel"
              aria-labelledby={`farnum-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A1612]/10 bg-[#FBF8F1] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#B4332A]/45"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#B4332A]/35 text-[#B4332A] transition group-hover:bg-[#1A1612] group-hover:text-[#E0B15A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#B4332A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A433A]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="farnum-shop" className="scroll-mt-24 bg-[#EFE4D2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4332A] uppercase">Award-winning work</p>
              <h2 id="farnum-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Eight Best of Show awards.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A433A]">
                The shop website lists eight Best of Show awards from Printing & Imaging Association competitions.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
              <Reveal className="border border-[#1A1612]/10 bg-[#1A1612] p-8 text-[#F6F1E7]">
                <p className={`${display} text-[clamp(4.4rem,12vw,6.5rem)] leading-none tracking-[-0.06em] text-[#E0B15A]`}>8</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6F1E7]/75">Best of Show awards</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-[#1A1612]/10 bg-[#FBF8F1] p-8">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B4332A] uppercase">One local business</p>
                <p className={`${display} mt-4 text-3xl tracking-[-0.03em]`}>Design, printing and mailing</p>
                <p className="mt-4 text-sm leading-relaxed text-[#4A433A]">
                  Owner Stacey James. Open since 1979. Serving {lead.serviceArea.join(", ")}.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="farnum-consult" className="bg-[#F6F1E7]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4332A] uppercase">Call for hours</p>
              <h2 id="farnum-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the Grand Avenue shop, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A433A]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Gran Farnum Printing.
                Call for hours.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#1A1612] px-5 text-sm font-semibold text-[#F6F1E7]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="farnum-contact" className="scroll-mt-24 border-t border-[#1A1612]/10 bg-[#FBF8F1]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4332A] uppercase">Glenwood Springs, CO</p>
              <h2 id="farnum-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A433A]">Call for hours.</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold hover:text-[#B4332A]">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1612] text-[#F6F1E7]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Gran Farnum Printing</p>
            <p className="mt-2 text-sm text-[#F6F1E7]/65">Glenwood Springs, CO · Since 1979</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6F1E7]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Print shop preview note" />
    </div>
  )
}

function PressMark() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full" fill="none" aria-hidden>
      <rect x="48" y="42" width="164" height="118" stroke="#F6F1E7" strokeWidth="1.3" opacity="0.28" />
      <rect x="64" y="58" width="132" height="86" stroke="#E0B15A" strokeWidth="1.2" opacity="0.55" />
      <path d="M40 176h180" stroke="#B4332A" strokeWidth="1.4" opacity="0.7" />
      <circle cx="78" cy="198" r="10" stroke="#E0B15A" strokeWidth="1.2" opacity="0.55" />
      <circle cx="130" cy="198" r="10" stroke="#F6F1E7" strokeWidth="1.2" opacity="0.28" />
      <circle cx="182" cy="198" r="10" stroke="#B4332A" strokeWidth="1.2" opacity="0.6" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    press: (
      <>
        <rect x="4" y="5" width="16" height="10" />
        <path d="M7 15v4h10v-4" />
      </>
    ),
    design: (
      <>
        <path d="M5 19 16 8l3 3L8 22H5v-3Z" />
        <path d="M14 10l3 3" />
      </>
    ),
    card: (
      <>
        <rect x="4" y="7" width="16" height="10" />
        <path d="M7 11h6" />
      </>
    ),
    brochure: (
      <>
        <path d="M5 5h6v14H5zM13 5h6v14h-6" />
      </>
    ),
    mail: (
      <>
        <rect x="4" y="6" width="16" height="12" />
        <path d="m4 8 8 6 8-6" />
      </>
    ),
    banner: (
      <>
        <path d="M5 5h14v12H5z" />
        <path d="M5 17v3M19 17v3" />
      </>
    ),
    label: (
      <>
        <path d="M4 10 10 4h10v10l-6 6H4z" />
        <circle cx="15" cy="9" r="1.4" />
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
.farnum-page { color-scheme: light; }
.farnum-press {
  background:
    radial-gradient(circle at 84% 10%, rgba(180,51,42,0.22), transparent 28%),
    radial-gradient(circle at 10% 88%, rgba(224,177,90,0.12), transparent 32%),
    linear-gradient(180deg, #1A1612 0%, #241E18 100%);
}
.farnum-crop::before,
.farnum-crop::after {
  content: "";
  position: absolute;
  width: 14px;
  height: 14px;
  border-color: rgba(224,177,90,0.45);
}
.farnum-crop::before {
  top: -1px;
  left: -1px;
  border-top: 1px solid;
  border-left: 1px solid;
}
.farnum-crop::after {
  right: -1px;
  bottom: -1px;
  border-right: 1px solid;
  border-bottom: 1px solid;
}
`
