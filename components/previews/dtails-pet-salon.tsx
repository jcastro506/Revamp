"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "dtails-page"

const THEME: ConsultTheme = {
  ink: "#243028",
  paper: "#F4F6F1",
  accent: "#4F6B4A",
  muted: "#3C4A40",
  surface: "#FFFcf8",
  field: "#F4F6F1",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All care" },
  { id: "groom", label: "Grooming" },
  { id: "space", label: "The salon" },
  { id: "book", label: "Scheduling" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "All-breed dog grooming and bathing": { category: "groom", icon: "groom" },
  "Kennel-free pack socialization environment (with private kennel/room option on request)": { category: "space", icon: "pack" },
  "All-natural, environmentally friendly grooming products": { category: "groom", icon: "leaf" },
  "Text-message appointment scheduling": { category: "book", icon: "text" },
}

type IconName = "groom" | "pack" | "leaf" | "text"

export function DtailsPetSalonPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)
  const kennel = lead.differentiators.find((point) => point.toLowerCase().includes("kennel-free"))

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
        ...(SERVICE_META[name] ?? { category: "groom" as const, icon: "groom" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F6F1] text-[#243028] selection:bg-[#D5E0D4] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#4F6B4A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#243028" foreground="#F4F6F1" accent="#4F6B4A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#243028]/10 bg-[#F4F6F1]/94 shadow-[0_10px_30px_rgba(36,48,40,0.08)] backdrop-blur-md" : "border-[#243028]/12 bg-[#F4F6F1]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.25rem] italic leading-none tracking-[-0.03em]`}>D&apos;tails</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#4F6B4A] uppercase">Pet Salon · Cheney</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#243028]/75 lg:flex" aria-label="Preview sections">
            <a href="#care" className="hover:text-[#4F6B4A]">
              Care
            </a>
            <a href="#salon" className="hover:text-[#4F6B4A]">
              The salon
            </a>
            <a href="#contact" className="hover:text-[#4F6B4A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#243028]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Inquire
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#4F6B4A] px-3.5 text-[13px] font-semibold text-[#F4F6F1] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="dtails-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-4 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <PawMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-12 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#4F6B4A] uppercase">Cheney, Washington</p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.8rem,10vw,5.4rem)] leading-[0.92] tracking-[-0.035em]`}>
                D&apos;tails Pet Salon
              </h1>
              <p className={`${display} pv-hero-in pv-hero-in-3 mt-5 max-w-xl text-2xl leading-snug text-[#3C4A40] italic`}>{lead.tagline}</p>
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-base leading-relaxed text-[#3C4A40]">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#4F6B4A] px-6 text-base font-semibold text-[#F4F6F1]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#243028]/20 px-6 text-base font-semibold"
                >
                  Prepare an appointment note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 border border-[#4F6B4A]/30 bg-white/80 p-6">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#4F6B4A] uppercase">Salon</p>
              <p className={`${display} mt-3 text-2xl leading-snug`}>{lead.address}</p>
              <a href={tel} className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold hover:text-[#4F6B4A]">
                {lead.phone}
              </a>
            </aside>
          </div>
        </section>

        {kennel ? (
          <section className="bg-[#243028] text-[#F4F6F1]" aria-label="Kennel-free care">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className={`${display} max-w-3xl text-2xl leading-snug italic md:text-3xl`}>{kennel}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="care" aria-labelledby="dtails-care">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F6B4A] uppercase">Salon care</p>
              <h2 id="dtails-care" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Grooming, products, and scheduling.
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
                    id={`dtails-tab-${tab.id}`}
                    aria-controls="dtails-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#243028] text-[#F4F6F1]" : "border border-[#243028]/15 bg-white hover:border-[#4F6B4A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="dtails-panel" role="tabpanel" aria-labelledby={`dtails-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#243028]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#4F6B4A]/30 bg-[#F4F6F1] text-[#4F6B4A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} text-[1.25rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="salon" aria-label="The salon" className="bg-[#E7EFE6]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <ul className="grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#243028]/10 bg-[#F4F6F1] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="dtails-consult" className="bg-[#F4F6F1]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#4F6B4A] uppercase">Inquiry</p>
              <h2 id="dtails-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the salon, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3C4A40]">
                This preview form does not send a request to a server. Use it to prepare a call or email. The salon also
                lists text-message appointment scheduling.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="dtails-contact" className="border-t border-[#243028]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <Reveal>
              <h2 id="dtails-contact" className={`${display} text-3xl tracking-[-0.03em]`}>
                {lead.serviceArea.join(" · ")}
              </h2>
              <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#243028] text-[#F4F6F1]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl italic tracking-[-0.03em]`}>D&apos;tails Pet Salon</p>
            <p className="mt-2 text-sm text-[#F4F6F1]/65">Cheney, WA</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F6F1]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Salon inquiry" />
    </div>
  )
}

function PawMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#4F6B4A]/25" fill="none" aria-hidden>
      <ellipse cx="120" cy="150" rx="36" ry="28" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="78" cy="100" r="14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="108" cy="82" r="14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="142" cy="82" r="14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="168" cy="104" r="14" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    groom: <path d="M8 14c0-4 8-4 8 0v4H8v-4ZM10 8h4v4h-4z" />,
    pack: <path d="M5 16c2-6 5-6 7 0 2-6 5-6 7 0" />,
    leaf: (
      <>
        <path d="M12 20V10" />
        <path d="M12 12c-4-1-6-4-6-7 4 0 6 2 6 7Z" />
        <path d="M12 11c4-1 6-4 6-7-4 0-6 2-6 7Z" />
      </>
    ),
    text: <path d="M5 6h14v10H9l-4 3V6Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.dtails-page { color-scheme: light; }
.dtails-wash {
  background:
    radial-gradient(circle at 88% 10%, rgba(79,107,74,0.14), transparent 32%),
    linear-gradient(180deg, #F4F6F1 0%, #E7EFE6 100%);
}
`
