"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "mayberry-page"
const TEL = "tel:+14357893171"

const THEME: ConsultTheme = {
  ink: "#1A2A32",
  paper: "#F4EDE3",
  accent: "#1F5C66",
  muted: "#4A5558",
  surface: "#FBF7F1",
  field: "#F4EDE3",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All coverage" },
  { id: "individual", label: "Individual" },
  { id: "group", label: "Groups" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Employee benefits": {
    category: "group",
    icon: "benefits",
    note: "Employee benefits from Mayberry Insurance Service, Inc. in Vernal.",
  },
  "Individual health insurance": {
    category: "individual",
    icon: "person",
    note: "Individual health insurance. The agency serves individual, small and large groups.",
  },
  "Small group benefits": {
    category: "group",
    icon: "small",
    note: "Small group benefits for the Uintah Basin.",
  },
  "Large group benefits": {
    category: "group",
    icon: "large",
    note: "Large group benefits. The agency serves large multi-state groups.",
  },
}

type IconName = "benefits" | "person" | "small" | "large"

export function MayberryInsurancePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "individual" as const, icon: "person" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EDE3] text-[#1A2A32] selection:bg-[#C4784A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4784A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1A2A32" foreground="#F4EDE3" accent="#C4784A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#1A2A32]/10 bg-[#F4EDE3]/94 shadow-[0_12px_40px_rgba(26,42,50,0.1)] backdrop-blur-md" : "border-[#1A2A32]/10 bg-[#F4EDE3]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] sm:text-[1.35rem]`}>Mayberry</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#1F5C66] uppercase">Insurance · Vernal · Since 1985</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1A2A32]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#1F5C66]">
              Coverage
            </a>
            <a href="#family" className="transition-colors hover:text-[#1F5C66]">
              The agency
            </a>
            <a href="#contact" className="transition-colors hover:text-[#1F5C66]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1A2A32]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#C4784A]"
            >
              Preview form
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#1A2A32] px-3.5 text-[13px] font-semibold text-[#F4EDE3] transition hover:bg-[#243844] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="mayberry-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="mayberry-dunes pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <BasinMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.2em] text-[#1F5C66] uppercase">
                Insurance agency · Vernal, UT · Uintah Basin
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Benefits for the Basin,
                <span className="mt-1 block italic text-[#1F5C66]">since 1985.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#4A5558]">{lead.tagline}</p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#4A5558]">
                Started by Shane Mayberry (President) in 1985, now working with Caden Mayberry. Spanish-language service.
              </p>
              {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm text-[#1F5C66]">{lead.established}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#1A2A32] px-6 text-base font-semibold text-[#F4EDE3] transition hover:-translate-y-0.5 hover:bg-[#243844]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#1A2A32]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#C4784A] hover:text-[#8A4A28]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#C4784A]/40 bg-[#FBF7F1]/92 p-6 shadow-[0_20px_50px_rgba(26,42,50,0.08)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4784A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#1F5C66] uppercase">East Main Street</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Suite 202</p>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5558]">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#4A5558] uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#1F5C66]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#4A5558] uppercase">Serving</dt>
                  <dd className="mt-1">{lead.serviceArea.join(" · ")}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="services" aria-labelledby="mayberry-services" className="scroll-mt-24 bg-[#1A2A32] text-[#F4EDE3]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4784A] uppercase">Coverage</p>
              <h2 id="mayberry-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Individual, small group, and large group benefits.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Coverage categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`mayberry-tab-${tab.id}`}
                    aria-controls="mayberry-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#C4784A] text-[#1A2A32]" : "border border-[#F4EDE3]/25 text-[#F4EDE3] hover:border-[#C4784A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="mayberry-panel"
              role="tabpanel"
              aria-labelledby={`mayberry-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "md:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 80}
                  as="article"
                  className="h-full border border-[#F4EDE3]/12 bg-[#22343C] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C4784A]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4784A]/40 text-[#C4784A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.7rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F4EDE3]/75">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="family" aria-labelledby="mayberry-family" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F5C66] uppercase">Mayberry family</p>
              <h2 id="mayberry-family" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Two agents from the Mayberry family.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A5558]">
                The agency says Shane was one of the first agents in the Uintah Basin to offer employee benefits.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {lead.differentiators.map((item, index) => (
                <Reveal
                  key={item}
                  delay={reduced ? 0 : index * 70}
                  className="h-full border border-[#1A2A32]/10 bg-[#FBF7F1] p-6"
                >
                  <p className="text-sm leading-relaxed text-[#4A5558]">{item}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8 border border-[#1F5C66]/25 bg-[#E7F0EE] p-6">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#1F5C66] uppercase">Spanish-language service</p>
              <p className="mt-3 text-base leading-relaxed text-[#1A2A32]">
                Mayberry Insurance Service, Inc. offers Spanish-language service in Vernal and the Uintah Basin.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="mayberry-consult" className="bg-[#E7DCCB]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F5C66] uppercase">Call the agency</p>
              <h2 id="mayberry-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Mayberry Insurance, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5558]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Mayberry Insurance Service, Inc. directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1A2A32] px-5 text-sm font-semibold text-[#F4EDE3]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="mayberry-contact" className="scroll-mt-24 border-t border-[#1A2A32]/10 bg-[#FBF7F1]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F5C66] uppercase">Vernal, UT</p>
              <h2 id="mayberry-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                363 East Main Street, Suite 202.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A2A32]/10 bg-[#F4EDE3] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1F5C66] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A5558]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A2A32]/10 bg-[#1A2A32] p-6 text-[#F4EDE3]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4784A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4784A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F4EDE3]/65">Mayberry Insurance Service, Inc.</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2A32] text-[#F4EDE3]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Mayberry Insurance Service, Inc.</p>
            <p className="mt-2 text-sm text-[#F4EDE3]/65">Vernal, UT · Serving the Uintah Basin since 1985</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EDE3]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Agency preview note" />
    </div>
  )
}

function BasinMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#1F5C66]/28" fill="none" aria-hidden>
      <path d="M20 170c40-50 70-20 100-48s50-30 100-8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M20 190c46-28 78-8 110-30s52-18 90 4" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="176" cy="62" r="22" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    benefits: (
      <>
        <path d="M5 8h14v11H5z" />
        <path d="M9 8V6h6v2" />
      </>
    ),
    person: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1-4 11-4 12 0" />
      </>
    ),
    small: (
      <>
        <circle cx="8" cy="9" r="2.4" />
        <circle cx="16" cy="9" r="2.4" />
        <path d="M4 19c1-3 7-3 8 0m0 0c1-3 7-3 8 0" />
      </>
    ),
    large: (
      <>
        <path d="M4 19V9h6v10M14 19V5h6v14" />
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
.mayberry-page { color-scheme: light; }
.mayberry-wash {
  background:
    radial-gradient(circle at 88% 0%, rgba(196,120,74,0.16), transparent 32%),
    linear-gradient(180deg, #F4EDE3 0%, #E7DCCB 100%);
}
.mayberry-dunes {
  background-image: repeating-linear-gradient(115deg, rgba(31,92,102,0.05) 0 1px, transparent 1px 22px);
}
`
