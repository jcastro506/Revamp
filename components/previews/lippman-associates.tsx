"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "lippman-page"

const THEME: ConsultTheme = {
  ink: "#1A2433",
  paper: "#F5F2EB",
  accent: "#8A6A32",
  muted: "#3E4654",
  surface: "#FFFcf7",
  field: "#F5F2EB",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "tax", label: "Tax returns" },
  { id: "accounting", label: "Accounting" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Individual tax returns": { category: "tax", icon: "person" },
  "Corporate tax returns": { category: "tax", icon: "corp" },
  "Partnership returns": { category: "tax", icon: "partner" },
  "Trust returns": { category: "tax", icon: "trust" },
  "Accounting and financial services": { category: "accounting", icon: "ledger" },
}

type IconName = "person" | "corp" | "partner" | "trust" | "ledger"

export function LippmanAssociatesPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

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
        ...(SERVICE_META[name] ?? { category: "tax" as const, icon: "person" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F5F2EB] text-[#1A2433] selection:bg-[#C9B48A]/40 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C9B48A]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A2433" foreground="#F5F2EB" accent="#C9B48A" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-white/10 bg-[#1A2433]/94 backdrop-blur-md" : "border-white/10 bg-[#1A2433]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F5F2EB]`}>Lippman & Associates</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#C9B48A] uppercase">CPA’s · Walnut Creek</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F5F2EB]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C9B48A]">Services</a>
            <a href="#firm" className="hover:text-[#C9B48A]">The firm</a>
            <a href="#contact" className="hover:text-[#C9B48A]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#C9B48A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F5F2EB] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C9B48A] px-3.5 text-[13px] font-semibold text-[#1A2433] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2433] text-[#F5F2EB]">
          <div className="lippman-rules pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <SealMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-16 sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#C9B48A] uppercase">Walnut Creek, California</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.04em]`}>CPA services for individuals, companies, and trusts.</h1>
            <p className={`${display} pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-2xl leading-snug italic`}>{lead.tagline}</p>
            {lead.principal ? <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#F5F2EB]/75">President: {lead.principal}</p> : null}
            {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-2 max-w-xl text-sm leading-relaxed text-[#F5F2EB]/75">{lead.established}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C9B48A] px-6 text-base font-semibold text-[#1A2433]">Call {lead.phone}</a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#F5F2EB]/30 px-6 text-base font-semibold">Prepare an inquiry</button>
            </div>
          </div>
        </section>

        <section id="firm" className="border-b border-[#1A2433]/10">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <ul className="grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#1A2433]/10 bg-white p-5 text-sm leading-relaxed">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" aria-labelledby="lippman-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A32] uppercase">Client work</p>
              <h2 id="lippman-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Returns and accounting services.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`lippman-tab-${tab.id}`} aria-controls="lippman-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#1A2433] text-[#F5F2EB]" : "border border-[#1A2433]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="lippman-panel" role="tabpanel" aria-labelledby={`lippman-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 60} as="article" className="flex gap-4 border border-[#1A2433]/10 bg-white p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C9B48A]/50 bg-[#F5F2EB] text-[#8A6A32]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="lippman-consult" className="bg-[#EBE6DA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A32] uppercase">Inquiry</p>
              <h2 id="lippman-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the office, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4654]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the office number to speak with Lippman & Associates, CPA’s, Inc. directly.</p>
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
              <p className="mt-4 text-base text-[#3E4654]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#1A2433]/10 bg-[#F5F2EB] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A32] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#1A2433]/10 bg-[#1A2433] p-6 text-[#F5F2EB]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9B48A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2433] text-[#F5F2EB]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Lippman & Associates, CPA’s, Inc.</p>
            <p className="mt-2 text-sm text-[#F5F2EB]/65">Walnut Creek, CA</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F5F2EB]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Office inquiry" />
    </div>
  )
}

function SealMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C9B48A]/30" fill="none" aria-hidden>
      <circle cx="120" cy="120" r="88" stroke="currentColor" strokeWidth="1" />
      <circle cx="120" cy="120" r="68" stroke="currentColor" strokeWidth="1" />
      <path d="M120 62v116M62 120h116" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    person: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c1-4 13-4 14 0" />,
    corp: <path d="M5 20V8h6v12M13 20V4h6v16" />,
    partner: <path d="M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 19c1-3 7-3 8 0m4 0c1-3 7-3 8 0" />,
    trust: <path d="M6 6h12v12H6zM9 10h6" />,
    ledger: <path d="M6 5h12v14H6zM9 9h6M9 13h6" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.lippman-page { color-scheme: light; }
.lippman-rules {
  background-image: linear-gradient(rgba(201,180,138,0.08) 1px, transparent 1px);
  background-size: 100% 32px;
}
`
