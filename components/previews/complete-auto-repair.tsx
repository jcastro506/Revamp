"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "complete-auto-page"

const THEME: ConsultTheme = {
  ink: "#16181A",
  paper: "#F3F0EA",
  accent: "#9B2C2C",
  muted: "#3E4246",
  surface: "#FBFAF7",
  field: "#F3F0EA",
  displayClass: display,
}

const MODES = [
  { id: "repair", label: "Everyday repair" },
  { id: "classic", label: "Classic restoration" },
] as const

type ModeId = (typeof MODES)[number]["id"]

const CATEGORIES = [
  { id: "all", label: "All shop work" },
  { id: "repair", label: "Everyday repair" },
  { id: "classic", label: "Classic restoration" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Routine maintenance and oil changes": { category: "repair", icon: "oil" },
  "Brake service and repair": { category: "repair", icon: "brake" },
  "Diagnostics and testing": { category: "repair", icon: "diag" },
  "Advanced mechanical repairs": { category: "repair", icon: "wrench" },
  "Engine rebuilds": { category: "classic", icon: "engine" },
  "Custom and classic car restoration": { category: "classic", icon: "classic" },
}

type IconName = "oil" | "brake" | "diag" | "wrench" | "engine" | "classic"

export function CompleteAutoRepairPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [mode, setMode] = useState<ModeId>("repair")
  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)
  const extra = lead.extraPhones?.[0]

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
  const modeCopy =
    mode === "repair"
      ? {
          kicker: "The bay",
          title: "Routine maintenance, brakes, diagnostics, and mechanical repair.",
          body: "Complete Auto Repair handles everyday shop work for Mesquite and East Dallas, from oil changes to advanced mechanical repairs.",
        }
      : {
          kicker: "The restoration floor",
          title: "Engine rebuilds and custom classic car restoration.",
          body: "The shop is known for classic car restoration alongside everyday repair. Engine rebuilds sit with that specialty work.",
        }

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3F0EA] text-[#16181A] selection:bg-[#9B2C2C]/20 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#9B2C2C]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#16181A" foreground="#F3F0EA" accent="#C4A46A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A46A]/30 bg-[#16181A]/94 shadow-[0_12px_40px_rgba(12,12,14,0.3)] backdrop-blur-md" : "border-white/10 bg-[#16181A]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3F0EA] sm:text-[1.35rem]`}>Complete Auto</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Repair · Mesquite · Since {lead.foundedYear}</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3F0EA]/78 lg:flex" aria-label="Preview sections">
            <a href="#shop" className="transition-colors hover:text-[#C4A46A]">
              The shop
            </a>
            <a href="#services" className="transition-colors hover:text-[#C4A46A]">
              Services
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A46A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A46A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3F0EA] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#9B2C2C] px-3.5 text-[13px] font-semibold text-[#F3F0EA] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#16181A] text-[#F3F0EA]">
          <div className="complete-steel pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-y-0 left-0 w-1.5 bg-[#9B2C2C]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <WheelMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-8 md:pt-16">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A46A] uppercase">
              Auto repair & classic car restoration · Mesquite, TX
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(3rem,10vw,6.2rem)] leading-[0.88] tracking-[-0.045em]`}>
              Family-owned since {lead.foundedYear}.
              <span className="mt-2 block italic text-[#E8D7B0]">Repair today. Restore the classics.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F3F0EA]/78">
              Complete Auto Repair is family owned and operated
              {lead.principal ? ` by ${lead.principal}` : ""} at {lead.address}. The shop serves Mesquite and East Dallas.
            </p>
            {lead.hours ? (
              <p className="pv-hero-in pv-hero-in-4 mt-5 inline-block border border-[#C4A46A]/45 px-4 py-3 text-sm leading-relaxed">{lead.hours}</p>
            ) : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#9B2C2C] px-6 text-base font-semibold text-[#F3F0EA]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#F3F0EA]/30 px-6 text-base font-semibold"
              >
                Prepare a shop note
              </button>
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="complete-shop" className="bg-[#F3F0EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9B2C2C] uppercase">Two kinds of work</p>
              <h2 id="complete-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Everyday repair, and classic restoration.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop focus">
              {MODES.map((tab) => {
                const selected = mode === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`complete-mode-${tab.id}`}
                    aria-controls="complete-mode-panel"
                    onClick={() => {
                      setMode(tab.id)
                      setCategory(tab.id)
                    }}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#16181A] text-[#F3F0EA]" : "border border-[#16181A]/15 bg-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <Reveal className="mt-8">
              <div
                id="complete-mode-panel"
                role="tabpanel"
                aria-labelledby={`complete-mode-${mode}`}
                className={`grid overflow-hidden border md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] ${
                  mode === "classic" ? "border-[#C4A46A]/40 bg-[#16181A] text-[#F3F0EA]" : "border-[#16181A]/10 bg-white"
                }`}
              >
                <div className={`flex flex-col justify-center p-7 md:p-10 ${mode === "classic" ? "bg-[#9B2C2C]" : "bg-[#16181A] text-[#F3F0EA]"}`}>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8D7B0] uppercase">{modeCopy.kicker}</p>
                  <p className={`${display} mt-4 text-[clamp(2rem,4vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{modeCopy.title}</p>
                </div>
                <div className="p-7 md:p-10">
                  <p className={`text-base leading-relaxed ${mode === "classic" ? "text-[#F3F0EA]/78" : "text-[#3E4246]"}`}>{modeCopy.body}</p>
                  <a href="#services" className={`mt-6 inline-flex min-h-11 items-center text-sm font-semibold underline-offset-4 hover:underline ${mode === "classic" ? "text-[#E8D7B0]" : "text-[#9B2C2C]"}`}>
                    See the matching services
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="complete-services" className="border-t border-[#16181A]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9B2C2C] uppercase">Shop work</p>
              <h2 id="complete-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Maintenance, repair, rebuilds, and restoration.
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
                    id={`complete-tab-${tab.id}`}
                    aria-controls="complete-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#9B2C2C] text-[#F3F0EA]" : "border border-[#16181A]/15 bg-[#F3F0EA]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="complete-panel" role="tabpanel" aria-labelledby={`complete-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#16181A]/10 bg-[#F3F0EA] p-5 transition hover:-translate-y-1 hover:border-[#C4A46A]"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#9B2C2C]/30 bg-white text-[#9B2C2C]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.35rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 60} as="li" className="border border-[#16181A]/10 bg-white p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="complete-consult" className="bg-[#F3F0EA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9B2C2C] uppercase">Request</p>
              <h2 id="complete-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4246]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with Complete Auto Repair directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="complete-contact" className="border-t border-[#16181A]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9B2C2C] uppercase">Mesquite, TX</p>
              <h2 id="complete-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Shop, phone, and email.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#16181A]/10 bg-[#F3F0EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9B2C2C] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4246]">{lead.serviceArea.join(" · ")}</p>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#3E4246]">{lead.hours}</p> : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full bg-[#16181A] p-6 text-[#F3F0EA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A46A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold hover:text-[#C4A46A]">
                    {lead.phone}
                  </a>
                  {extra ? (
                    <>
                      <a href={toTelHref(extra.phone)} className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold hover:text-[#C4A46A]">
                        {extra.phone}
                      </a>
                      <p className="mt-1 text-sm text-[#F3F0EA]/65">{extra.label}</p>
                    </>
                  ) : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#16181A]/10 bg-[#F3F0EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9B2C2C] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#16181A] text-[#F3F0EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Complete Auto Repair</p>
            <p className="mt-2 text-sm text-[#F3F0EA]/65">Mesquite, TX · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3F0EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop request" />
    </div>
  )
}

function WheelMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A46A]/28" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="150" stroke="currentColor" strokeWidth="2" />
      <circle cx="210" cy="210" r="92" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="210" cy="210" r="28" stroke="currentColor" strokeWidth="1.6" />
      <path d="M210 60v56M210 304v56M60 210h56M304 210h56" stroke="currentColor" strokeWidth="8" />
      <path d="M104 104l40 40M276 276l40 40M316 104l-40 40M144 276l-40 40" stroke="currentColor" strokeWidth="6" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    oil: (
      <>
        <path d="M8 8h8v10H8z" />
        <path d="M10 8V6h4v2" />
      </>
    ),
    brake: (
      <>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    diag: <path d="M4 12h4l2-5 3 10 2-5h5" />,
    wrench: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
    engine: (
      <>
        <rect x="5" y="8" width="14" height="9" rx="1.5" />
        <path d="M8 8V6h8v2M9 17v2M15 17v2" />
      </>
    ),
    classic: (
      <>
        <path d="M4 14h16l-2-5H8L4 14Z" />
        <circle cx="8" cy="16" r="1.6" />
        <circle cx="16" cy="16" r="1.6" />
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
.complete-auto-page { color-scheme: light; }
.complete-steel {
  background:
    linear-gradient(135deg, rgba(196,164,106,0.08), transparent 42%),
    repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 18px),
    #16181A;
}
`
