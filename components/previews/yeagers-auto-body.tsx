"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "yeager-page"

const THEME: ConsultTheme = {
  ink: "#12161A",
  paper: "#EDE6DC",
  accent: "#C4783A",
  muted: "#3A4148",
  surface: "#F6F1E8",
  field: "#EDE6DC",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All shop work" },
  { id: "body", label: "Body" },
  { id: "collision", label: "Collision" },
  { id: "insurance", label: "Insurance" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Auto body repair": { category: "body", icon: "body" },
  "Collision repair": { category: "collision", icon: "collision" },
  "Insurance-plan repair work (authorized provider for most major insurance plans)": {
    category: "insurance",
    icon: "claim",
  },
}

type IconName = "body" | "collision" | "claim"

export function YeagersAutoBodyPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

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
        ...(SERVICE_META[name] ?? { category: "body" as const, icon: "body" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EDE6DC] text-[#12161A] selection:bg-[#C4783A]/30 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4783A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#12161A" foreground="#EDE6DC" accent="#C4783A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4783A]/30 bg-[#12161A]/94 shadow-[0_12px_40px_rgba(8,10,12,0.32)] backdrop-blur-md" : "border-white/10 bg-[#12161A]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#EDE6DC]`}>Yeager&apos;s</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4783A] uppercase">Auto Body · Green River</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EDE6DC]/78 lg:flex" aria-label="Preview sections">
            <a href="#shop" className="transition-colors hover:text-[#C4783A]">
              The shop
            </a>
            <a href="#services" className="transition-colors hover:text-[#C4783A]">
              Work
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4783A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4783A]/55 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EDE6DC] uppercase"
            >
              Estimate
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#C4783A] px-3.5 text-[13px] font-semibold text-[#12161A] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#12161A] text-[#EDE6DC]">
          <div className="yeager-metal pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-y-0 left-0 w-1.5 bg-[#C4783A]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-10 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <MesaMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4783A] uppercase">
                Auto body & collision repair · Green River, WY
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.9rem,9vw,5.8rem)] leading-[0.88] tracking-[-0.045em]`}>
                Collision and refinish
                <span className="mt-2 block italic text-[#E2B07A]">on the high plains.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#EDE6DC]/78">
                Yeager&apos;s Auto Body has served Green River and Rock Springs since {lead.foundedYear}
                {lead.principal ? `, owned by ${lead.principal}` : ""}.
              </p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 inline-block border border-[#C4783A]/45 px-4 py-3 text-sm leading-relaxed">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#C4783A] px-6 text-base font-semibold text-[#12161A]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#EDE6DC]/30 px-6 text-base font-semibold"
                >
                  Prepare an estimate note
                </button>
              </div>
            </div>
            <div className="pv-hero-in pv-hero-in-6 border border-[#C4783A]/35 bg-[#1C2228]/80 p-6 md:mt-8">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4783A] uppercase">Shop</p>
              <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#EDE6DC]/70">{lead.serviceArea.join(" · ")}</p>
              <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all text-sm underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="yeager-shop" className="bg-[#EDE6DC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A24B2A] uppercase">Since {lead.foundedYear}</p>
              <h2 id="yeager-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                A Green River shop for body, collision, and insurance repair.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#12161A]/10 bg-[#F6F1E8] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-8">
              <div className="grid overflow-hidden border border-[#12161A]/10 md:grid-cols-2">
                <div className="bg-[#12161A] p-7 text-[#EDE6DC] md:p-10">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4783A] uppercase">Insurance questions</p>
                  <p className={`${display} mt-4 text-[clamp(1.8rem,4vw,2.8rem)] leading-[0.95] tracking-[-0.04em]`}>
                    Authorized provider for most major insurance plans.
                  </p>
                </div>
                <div className="bg-[#F6F1E8] p-7 md:p-10">
                  <p className="text-base leading-relaxed text-[#3A4148]">
                    Call the shop with insurance questions, or email {lead.email}. Hours follow the shop website: Monday through Friday,
                    9:00 AM to 6:00 PM, closed 12–1 PM for lunch.
                  </p>
                  <a href={tel} className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-[#A24B2A] underline-offset-4 hover:underline">
                    Call {lead.phone}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="yeager-services" className="border-t border-[#12161A]/10 bg-[#F6F1E8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A24B2A] uppercase">Shop work</p>
              <h2 id="yeager-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Body repair, collision repair, and insurance-plan work.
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
                    id={`yeager-tab-${tab.id}`}
                    aria-controls="yeager-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#12161A] text-[#EDE6DC]" : "border border-[#12161A]/15 bg-[#EDE6DC]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="yeager-panel" role="tabpanel" aria-labelledby={`yeager-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#12161A]/10 bg-[#EDE6DC] p-5 transition hover:-translate-y-1 hover:border-[#C4783A]"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4783A]/40 bg-[#F6F1E8] text-[#A24B2A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="yeager-consult" className="bg-[#EDE6DC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A24B2A] uppercase">Estimate</p>
              <h2 id="yeager-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3A4148]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with Yeager&apos;s Auto Body directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="yeager-contact" className="border-t border-[#12161A]/10 bg-[#F6F1E8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A24B2A] uppercase">Green River, WY</p>
              <h2 id="yeager-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Shop, phone, and email.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#12161A]/10 bg-[#EDE6DC] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A24B2A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3A4148]">{lead.serviceArea.join(" · ")}</p>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#3A4148]">{lead.hours}</p> : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full bg-[#12161A] p-6 text-[#EDE6DC]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4783A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold hover:text-[#C4783A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#12161A]/10 bg-[#EDE6DC] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A24B2A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#12161A] text-[#EDE6DC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Yeager&apos;s Auto Body</p>
            <p className="mt-2 text-sm text-[#EDE6DC]/65">Green River, WY · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EDE6DC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Estimate request" />
    </div>
  )
}

function MesaMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4783A]/30" fill="none" aria-hidden>
      <path d="M40 300h340" stroke="currentColor" strokeWidth="1.6" />
      <path d="M70 300 130 170h70l40 70 50-90h70l50 150" stroke="currentColor" strokeWidth="1.8" />
      <path d="M150 210h50M250 190h40" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="310" cy="92" r="28" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    body: <path d="M4 14h16l-2-5H8L4 14Zm2 0v3h3v-3m8 0v3h3v-3" />,
    collision: (
      <>
        <path d="M5 16h14" />
        <path d="M8 16 10 8h4l2 8" />
        <path d="M7 11h10" />
      </>
    ),
    claim: <path d="M6 5h12v14H6zM9 9h6M9 13h4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.yeager-page { color-scheme: light; }
.yeager-metal {
  background:
    linear-gradient(135deg, rgba(196,120,58,0.16), transparent 42%),
    repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 16px),
    radial-gradient(circle at 80% 20%, rgba(162,75,42,0.18), transparent 36%),
    #12161A;
}
`
