"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const SCOPE = "toms-page"

const THEME: ConsultTheme = {
  ink: "#1A1C1E",
  paper: "#F2F0EA",
  accent: "#C4841D",
  muted: "#3A3D40",
  surface: "#FFFcf7",
  field: "#F2F0EA",
}

const CATEGORIES = [
  { id: "all", label: "All shop work" },
  { id: "repair", label: "Repair" },
  { id: "tires", label: "Tires" },
  { id: "parts", label: "Parts" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "General automotive repair and preventative maintenance": { category: "repair", icon: "wrench" },
  "Tire sales, mounting, and TPMS service": { category: "tires", icon: "tire" },
  "Quality OEM-grade parts replacement and diagnostics": { category: "parts", icon: "parts" },
}

type IconName = "wrench" | "tire" | "parts"

export function TomsAutoPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "repair" as const, icon: "wrench" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F2F0EA] text-[#1A1C1E] selection:bg-[#E4D3B0] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4841D]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1C1E" foreground="#F2F0EA" accent="#C4841D" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4841D]/30 bg-[#1A1C1E]/94 shadow-[0_12px_40px_rgba(16,16,18,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1A1C1E]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className="truncate text-[1.05rem] font-semibold tracking-[0.08em] text-[#F2F0EA] uppercase">Tom&apos;s Auto</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4841D] uppercase">Apollo · Since {lead.foundedYear}</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F2F0EA]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C4841D]">
              Shop work
            </a>
            <a href="#shop" className="hover:text-[#C4841D]">
              The shop
            </a>
            <a href="#contact" className="hover:text-[#C4841D]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4841D]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F2F0EA] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C4841D] px-3.5 text-[13px] font-semibold text-[#1A1C1E] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1C1E] text-[#F2F0EA]">
          <div className="toms-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-6 hidden h-[28rem] w-[28rem] will-change-transform md:block" aria-hidden>
            <GearMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-8 md:pt-16">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4841D] uppercase">
              Auto repair · Apollo, PA · Since {lead.foundedYear}
            </p>
            <h1 className="pv-hero-in pv-hero-in-2 mt-4 max-w-4xl text-[clamp(2.8rem,11vw,6rem)] leading-[0.86] font-semibold tracking-[-0.045em] uppercase">
              Tom&apos;s
              <span className="mt-1 block text-[0.42em] font-medium tracking-[0.12em] text-[#F2F0EA]/70">Auto Service</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F2F0EA]/78">{lead.tagline}</p>
            {lead.hours ? (
              <p className="pv-hero-in pv-hero-in-4 mt-5 inline-block border border-[#C4841D]/50 px-4 py-3 text-sm leading-relaxed">{lead.hours}</p>
            ) : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C4841D] px-6 text-base font-semibold text-[#1A1C1E]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#F2F0EA]/30 px-6 text-base font-semibold"
              >
                Prepare a shop note
              </button>
            </div>
          </div>
        </section>

        <section id="services" aria-labelledby="toms-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4841D] uppercase">Shop work</p>
              <h2 id="toms-services" className="mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] font-semibold tracking-[-0.04em] uppercase">
                Repair, tires, and parts.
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
                    id={`toms-tab-${tab.id}`}
                    aria-controls="toms-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#1A1C1E] text-[#F2F0EA]" : "border border-[#1A1C1E]/15 bg-white hover:border-[#C4841D]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="toms-panel" role="tabpanel" aria-labelledby={`toms-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#1A1C1E]/10 bg-white p-5 transition hover:-translate-y-1 hover:border-[#C4841D]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4841D]/40 bg-[#F2F0EA] text-[#C4841D]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className="mt-5 text-[1.25rem] leading-snug font-semibold tracking-[-0.03em]">{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="toms-shop" className="bg-[#1A1C1E] text-[#F2F0EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="toms-shop" className="text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] font-semibold tracking-[-0.04em] uppercase">
                Serving Apollo since 1982.
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 60} as="li" className="border border-white/10 px-4 py-4 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="toms-consult" className="bg-[#F2F0EA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4841D] uppercase">Request</p>
              <h2 id="toms-consult" className="mt-3 text-[clamp(2rem,4.5vw,3.1rem)] leading-[0.96] font-semibold tracking-[-0.04em]">
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3A3D40]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with Tom&apos;s Auto Service of Apollo, LLC directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="toms-contact" className="border-t border-[#1A1C1E]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="toms-contact" className="text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] font-semibold tracking-[-0.04em] uppercase">
                Shop, phone, and email.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1A1C1E]/10 bg-[#F2F0EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">Address</p>
                  <p className="mt-3 text-xl leading-snug">{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3A3D40]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full bg-[#1A1C1E] p-6 text-[#F2F0EA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4841D] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold hover:text-[#C4841D]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1A1C1E]/10 bg-[#F2F0EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1C1E] text-[#F2F0EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-2xl font-semibold tracking-[-0.03em] uppercase">Tom&apos;s Auto Service</p>
            <p className="mt-2 text-sm text-[#F2F0EA]/65">Apollo, PA · Since 1982</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F2F0EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop request" />
    </div>
  )
}

function GearMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4841D]/28" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="90" stroke="currentColor" strokeWidth="2" />
      <circle cx="210" cy="210" r="36" stroke="currentColor" strokeWidth="1.6" />
      <path d="M210 70v40M210 310v40M70 210h40M310 210h40M112 112l28 28M280 280l28 28M308 112l-28 28M140 280l-28 28" stroke="currentColor" strokeWidth="8" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    wrench: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
    tire: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    parts: <path d="M5 8h14v8H5zM8 8V6h8v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.toms-page { color-scheme: light; }
.toms-grid {
  background-image:
    linear-gradient(rgba(196,132,29,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,132,29,0.08) 1px, transparent 1px);
  background-size: 36px 36px;
}
`
