"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "barber901-page"

const THEME: ConsultTheme = {
  ink: "#2A1C16",
  paper: "#F6F1E8",
  accent: "#8B2E2E",
  muted: "#4A3A30",
  surface: "#FFFCF7",
  field: "#F6F1E8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "walkin", label: "Walk-in" },
  { id: "appointment", label: "Appointment" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { categories: Exclude<CategoryId, "all">[]; icon: IconName }> = {
  "Classic men's and boys' haircuts": { categories: ["walkin", "appointment"], icon: "cut" },
  "Walk-in haircuts": { categories: ["walkin"], icon: "walk" },
  "Appointment haircuts": { categories: ["appointment"], icon: "book" },
  "Traditional shaves by appointment": { categories: ["appointment"], icon: "shave" },
}

type IconName = "cut" | "walk" | "book" | "shave"

export function RobAndNicolesBarberShopPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { categories: ["walkin"] as Exclude<CategoryId, "all">[], icon: "cut" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.categories.includes(category))

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6F1E8] text-[#2A1C16] selection:bg-[#C4A15A]/30 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8B2E2E]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A1C16" foreground="#F6F1E8" accent="#C4A15A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A15A]/25 bg-[#2A1C16]/94 shadow-[0_12px_40px_rgba(20,12,8,0.28)] backdrop-blur-md" : "border-white/10 bg-[#2A1C16]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F6F1E8] sm:text-[1.3rem]`}>Barber Shop 901</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Rob & Nicole · Wyoming</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6F1E8]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#C4A15A]">
              Services
            </a>
            <a href="#visit" className="hover:text-[#C4A15A]">
              Visit
            </a>
            <a href="#contact" className="hover:text-[#C4A15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6F1E8] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#8B2E2E] px-3.5 text-[13px] font-semibold text-[#F6F1E8] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A1C16] text-[#F6F1E8]">
          <div className="barber901-walnut pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-8 hidden h-72 w-28 will-change-transform md:block" aria-hidden>
            <PoleMark />
          </div>
          <div className="relative mx-auto max-w-4xl px-5 pt-16 pb-16 text-center sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.28em] text-[#C4A15A] uppercase">Wyoming, Pennsylvania · Greater Pittston</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 text-[clamp(3rem,11vw,6rem)] leading-[0.88] tracking-[-0.03em]`}>
              Rob & Nicole&apos;s
              <span className="mt-2 block">Barber Shop 901</span>
            </h1>
            <div className="mx-auto mt-6 h-px w-16 bg-[#8B2E2E]" aria-hidden />
            <p className={`${display} pv-hero-in pv-hero-in-3 mx-auto mt-6 max-w-lg text-xl leading-snug text-[#F6F1E8]/80 italic md:text-2xl`}>
              {lead.tagline}
            </p>
            {lead.principal ? <p className="pv-hero-in pv-hero-in-4 mx-auto mt-4 text-sm text-[#F6F1E8]/70">Owner-operated by {lead.principal}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#8B2E2E] px-6 text-base font-semibold text-[#F6F1E8]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#F6F1E8]/30 px-6 text-base font-semibold"
              >
                Prepare an appointment note
              </button>
            </div>
          </div>
        </section>

        <section id="visit" aria-labelledby="barber901-visit" className="bg-[#F6F1E8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B2E2E] uppercase">How to come in</p>
              <h2 id="barber901-visit" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Walk-ins and appointments, both welcome.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-[#2A1C16]/10 bg-white p-7">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B2E2E] uppercase">Walk-in</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Walk-in haircuts</p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A3A30]">Classic men&apos;s and boys&apos; haircuts are available as walk-ins.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-[#2A1C16]/10 bg-[#2A1C16] p-7 text-[#F6F1E8]">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15A] uppercase">Appointment</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Cuts and traditional shaves</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6F1E8]/75">Appointment haircuts and traditional shaves by appointment.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="services" aria-labelledby="barber901-services" className="bg-[#EFE6D8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-center text-[11px] font-semibold tracking-[0.22em] text-[#8B2E2E] uppercase">In the chair</p>
              <h2 id="barber901-services" className={`${display} mt-3 text-center text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Cuts, walk-ins, appointments, and shaves.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Visit type">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`barber901-tab-${tab.id}`}
                    aria-controls="barber901-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#2A1C16] text-[#F6F1E8]" : "border border-[#2A1C16]/15 bg-[#F6F1E8]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="barber901-panel" role="tabpanel" aria-labelledby={`barber901-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#2A1C16]/10 bg-[#F6F1E8] p-5 text-center"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center border border-[#8B2E2E]/30 text-[#8B2E2E]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#2A1C16]/10 bg-[#F6F1E8] p-5 text-center text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="barber901-consult" className="bg-[#F6F1E8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B2E2E] uppercase">Inquiry</p>
              <h2 id="barber901-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A3A30]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with Rob & Nicole&apos;s Barber Shop 901 directly. Walk-ins and appointments are both welcome.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="border-t border-[#2A1C16]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B2E2E] uppercase">Wyoming, PA</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-4 text-base text-[#4A3A30]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#2A1C16]/10 bg-[#F6F1E8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B2E2E] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#2A1C16]/10 bg-[#2A1C16] p-6 text-[#F6F1E8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A1C16] text-[#F6F1E8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Rob & Nicole&apos;s Barber Shop 901</p>
            <p className="mt-2 text-sm text-[#F6F1E8]/65">901 Wyoming Ave · Wyoming, PA</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6F1E8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop note" />
    </div>
  )
}

function PoleMark() {
  return (
    <svg viewBox="0 0 80 280" className="h-full w-full text-[#C4A15A]/45" fill="none" aria-hidden>
      <rect x="28" y="18" width="24" height="244" rx="12" stroke="currentColor" strokeWidth="1.6" />
      <path d="M32 40c8 10 8 20 0 30s-8 20 0 30 8 20 0 30 8 20 0 30 8 20 0 30 8 20 0 30" stroke="#8B2E2E" strokeWidth="3" />
      <path d="M48 40c-8 10-8 20 0 30s8 20 0 30-8 20 0 30 8 20 0 30-8 20 0 30-8 20 0 30" stroke="currentColor" strokeWidth="3" />
      <circle cx="40" cy="18" r="8" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="40" cy="262" r="8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cut: <path d="M6 7c4 0 6 3 6 5s-2 5-6 5M18 7c-4 0-6 3-6 5s2 5 6 5M12 12h.01" />,
    walk: (
      <>
        <circle cx="12" cy="6" r="2" />
        <path d="M10 21l2-7 2 7M8 12h8" />
      </>
    ),
    book: <path d="M7 5h10v14H7zM10 9h4M10 13h4" />,
    shave: (
      <>
        <path d="M8 6h8v4H8z" />
        <path d="M12 10v8" />
        <path d="M9 18h6" />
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
.barber901-page { color-scheme: light; }
.barber901-walnut {
  background:
    radial-gradient(circle at 18% 20%, rgba(196,161,90,0.14), transparent 30%),
    repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 14px),
    #2A1C16;
}
`
