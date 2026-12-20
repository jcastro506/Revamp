"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "wria-page"

const THEME: ConsultTheme = {
  ink: "#1B2E28",
  paper: "#F4F0E6",
  accent: "#3D6B58",
  muted: "#3E4A44",
  surface: "#FFFcf6",
  field: "#F4F0E6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All coverage" },
  { id: "personal", label: "Personal" },
  { id: "business", label: "Business" },
  { id: "financial", label: "Financial" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Auto insurance": { category: "personal", icon: "auto" },
  "Home insurance": { category: "personal", icon: "home" },
  "Life insurance": { category: "personal", icon: "life" },
  "Business/commercial insurance": { category: "business", icon: "biz" },
  "Health insurance and annuities (White River Financial Services)": { category: "financial", icon: "health" },
}

type IconName = "auto" | "home" | "life" | "biz" | "health"

export function WhiteRiverInsurancePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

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
        ...(SERVICE_META[name] ?? { category: "personal" as const, icon: "home" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F0E6] text-[#1B2E28] selection:bg-[#C9B48A]/40 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#3D6B58]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1B2E28" foreground="#F4F0E6" accent="#C9B48A" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-[#1B2E28]/10 bg-[#F4F0E6]/94 shadow-[0_10px_30px_rgba(27,46,40,0.08)] backdrop-blur-md" : "border-[#1B2E28]/10 bg-[#F4F0E6]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] sm:text-[1.35rem]`}>White River</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#3D6B58] uppercase">Insurance · Batesville</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1B2E28]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#3D6B58]">Coverage</a>
            <a href="#agency" className="hover:text-[#3D6B58]">The agency</a>
            <a href="#contact" className="hover:text-[#3D6B58]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#1B2E28]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1B2E28] px-3.5 text-[13px] font-semibold text-[#F4F0E6] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="wria-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <RiverMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#3D6B58] uppercase">Batesville, Arkansas · Independent agency</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(3.1rem,9vw,6.2rem)] leading-[0.88] tracking-[-0.04em]`}>White River Insurance Agency</h1>
            <div className="mt-6 h-px w-16 bg-[#3D6B58]" aria-hidden />
            <p className={`${display} pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-2xl leading-snug italic`}>{lead.tagline}</p>
            {lead.principal ? <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#3E4A44]">Present owners: {lead.principal}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#1B2E28] px-6 text-base font-semibold text-[#F4F0E6]">Call {lead.phone}</a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#1B2E28]/20 px-6 text-base font-semibold">Prepare an inquiry</button>
            </div>
          </div>
        </section>

        <section id="agency" className="bg-[#1B2E28] text-[#F4F0E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9B48A] uppercase">Since 1953</p>
              <h2 className={`${display} mt-3 max-w-3xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Personal and commercial insurance across Arkansas and Missouri.</h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-white/10 px-5 py-4 text-sm leading-relaxed text-[#F4F0E6]/84">{point}</Reveal>
              ))}
            </ul>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#F4F0E6]/75">Partnered offices are listed for Calico Rock, Cherokee Village, Melbourne, and Benton. The Batesville office is at {lead.address}.</p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="wria-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D6B58] uppercase">Coverage</p>
              <h2 id="wria-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Auto, home, life, business, and financial products.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Coverage categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`wria-tab-${tab.id}`} aria-controls="wria-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#1B2E28] text-[#F4F0E6]" : "border border-[#1B2E28]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="wria-panel" role="tabpanel" aria-labelledby={`wria-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 60} as="article" className="flex gap-4 border border-[#1B2E28]/10 bg-white p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C9B48A]/50 bg-[#F4F0E6] text-[#3D6B58]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="wria-consult" className="bg-[#E8E2D4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D6B58] uppercase">Inquiry</p>
              <h2 id="wria-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the agency, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A44]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the office number to speak with White River Insurance Agency directly.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 className={`${display} text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-4 text-base text-[#3E4A44]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#1B2E28]/10 bg-[#F4F0E6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#3D6B58] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#1B2E28]/10 bg-[#1B2E28] p-6 text-[#F4F0E6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9B48A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1B2E28] text-[#F4F0E6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>White River Insurance Agency</p>
            <p className="mt-2 text-sm text-[#F4F0E6]/65">Batesville, AR · Founded 1953</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F0E6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Agency inquiry" />
    </div>
  )
}

function RiverMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#3D6B58]/28" fill="none" aria-hidden>
      <path d="M20 150c40-40 70 20 110-10s50-50 90-20" stroke="currentColor" strokeWidth="1.6" />
      <path d="M20 180c40-30 70 16 110-8s50-40 90-16" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="120" cy="70" r="28" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    auto: <path d="M4 14h16l-2-6H6l-2 6Zm2 0v3m12-3v3" />,
    home: <path d="M4 11 12 4l8 7v9H4z" />,
    life: <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10Z" />,
    biz: <path d="M5 20V8h6v12M13 20V4h6v16" />,
    health: <path d="M12 5v14M5 12h14" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.wria-page { color-scheme: light; }
.wria-wash {
  background:
    radial-gradient(circle at 80% 10%, rgba(61,107,88,0.12), transparent 32%),
    linear-gradient(180deg, #F4F0E6 0%, #E8E2D4 100%);
}
`
