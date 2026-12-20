"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "stonelakes-page"

const THEME: ConsultTheme = {
  ink: "#16343A",
  paper: "#F3F6F4",
  accent: "#2F6F78",
  muted: "#3A4A4C",
  surface: "#FBFdfc",
  field: "#F3F6F4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All plans" },
  { id: "health", label: "Health" },
  { id: "group", label: "Group" },
  { id: "medicare", label: "Medicare" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Individual and family health insurance": { category: "health", icon: "family" },
  "Covered California plans": { category: "health", icon: "plan" },
  "Group medical, dental and vision": { category: "group", icon: "group" },
  "Group benefits administration": { category: "group", icon: "admin" },
  "COBRA administration": { category: "group", icon: "cobra" },
  "Medicare Supplement and Medicare Advantage": { category: "medicare", icon: "medicare" },
}

type IconName = "family" | "plan" | "group" | "admin" | "cobra" | "medicare"

export function StoneLakesInsurancePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "health" as const, icon: "family" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3F6F4] text-[#16343A] selection:bg-[#2F6F78]/20 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#2F6F78]" style={{ transform: `scaleX(${reduced ? 0 : progress})` }} aria-hidden />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#16343A" foreground="#F3F6F4" accent="#8FBFB8" />

      <header className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${scrolled ? "border-[#16343A]/10 bg-[#F3F6F4]/94 backdrop-blur-md" : "border-[#16343A]/10 bg-[#F3F6F4]"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em]`}>Stone Lakes</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#2F6F78] uppercase">Insurance · Elk Grove</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#16343A]/75 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#2F6F78]">Plans</a>
            <a href="#hours" className="hover:text-[#2F6F78]">Hours</a>
            <a href="#contact" className="hover:text-[#2F6F78]">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-11 items-center border border-[#16343A]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase">Inquire</button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#16343A] px-3.5 text-[13px] font-semibold text-[#F3F6F4] sm:inline-flex">{lead.phone}</a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="stonelakes-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <LakeMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#2F6F78] uppercase">Elk Grove, California · Independent agents</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 max-w-3xl text-[clamp(3rem,8vw,5.8rem)] leading-[0.9] tracking-[-0.04em]`}>Health and benefits guidance for Elk Grove.</h1>
            <p className={`${display} pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-2xl leading-snug italic`}>{lead.tagline}</p>
            {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#3A4A4C]">{lead.established}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#16343A] px-6 text-base font-semibold text-[#F3F6F4]">Call {lead.phone}</a>
              <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-14 items-center justify-center border border-[#16343A]/20 px-6 text-base font-semibold">Prepare an inquiry</button>
            </div>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="bg-[#16343A] text-[#F3F6F4]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8FBFB8] uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="stonelakes-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6F78] uppercase">Plans and administration</p>
              <h2 id="stonelakes-services" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>Health, group benefits, and Medicare.</h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Plan categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button key={tab.id} type="button" role="tab" aria-selected={selected} id={`stonelakes-tab-${tab.id}`} aria-controls="stonelakes-panel" onClick={() => setCategory(tab.id)} className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${selected ? "bg-[#16343A] text-[#F3F6F4]" : "border border-[#16343A]/15 bg-white"}`}>
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="stonelakes-panel" role="tabpanel" aria-labelledby={`stonelakes-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal key={`${category}-${service.name}`} delay={reduced ? 0 : index * 60} as="article" className="flex gap-4 border border-[#16343A]/10 bg-white p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#2F6F78]/30 bg-[#F3F6F4] text-[#2F6F78]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.25rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#16343A]/10 bg-white p-5 text-sm leading-relaxed">{point}</Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="stonelakes-consult" className="bg-[#E4EEEC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F6F78] uppercase">Inquiry</p>
              <h2 id="stonelakes-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>Call the agency, or prepare a note.</h2>
              <p className="mt-4 text-base leading-relaxed text-[#3A4A4C]">This preview form does not send a request to a server. Use it to prepare a call or email, or tap the office number to speak with Stone Lakes Insurance Associates, Inc. directly.</p>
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
              <p className="mt-4 text-base text-[#3A4A4C]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#16343A]/10 bg-[#F3F6F4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2F6F78] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">{lead.phone}</a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#16343A]/10 bg-[#16343A] p-6 text-[#F3F6F4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8FBFB8] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">{lead.email}</a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#16343A] text-[#F3F6F4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Stone Lakes Insurance Associates, Inc.</p>
            <p className="mt-2 text-sm text-[#F3F6F4]/65">Elk Grove, CA</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3F6F4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Benefits inquiry" />
    </div>
  )
}

function LakeMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#2F6F78]/28" fill="none" aria-hidden>
      <ellipse cx="120" cy="140" rx="80" ry="36" stroke="currentColor" strokeWidth="1.4" />
      <path d="M50 140c20-20 50 10 70-8s40-24 70-4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    family: <path d="M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 19c1-3 7-3 8 0m4 0c1-3 7-3 8 0" />,
    plan: <path d="M6 5h12v14H6zM9 9h6M9 13h6" />,
    group: <path d="M5 20V8h6v12M13 20V4h6v16" />,
    admin: <path d="M5 7h14v10H5zM8 11h8" />,
    cobra: <path d="M7 5h10v14H7zM10 9h4" />,
    medicare: <path d="M12 5v14M5 12h14" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.stonelakes-page { color-scheme: light; }
.stonelakes-wash {
  background:
    radial-gradient(circle at 85% 0%, rgba(47,111,120,0.14), transparent 34%),
    linear-gradient(180deg, #F3F6F4 0%, #E4EEEC 100%);
}
`
