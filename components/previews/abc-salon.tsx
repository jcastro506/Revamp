"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "abcsalon-page"
const TEL = "tel:+19184852880"

const THEME: ConsultTheme = {
  ink: "#24302C",
  paper: "#F4F0E8",
  accent: "#6E7F72",
  muted: "#4A554E",
  surface: "#FBFAF6",
  field: "#F4F0E8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "cuts", label: "Haircuts" },
  { id: "salon", label: "Salon services" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  Haircuts: {
    category: "cuts",
    icon: "cut",
    note: "Haircuts are a published salon service. Call ABC Salon to book.",
  },
  "Hair salon services": {
    category: "salon",
    icon: "salon",
    note: "Hair salon services are listed for ABC Salon in Wagoner. Call to book.",
  },
}

type IconName = "cut" | "salon"

export function AbcSalonPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

  const [category, setCategory] = useState<CategoryId>("cuts")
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
        ...(SERVICE_META[name] ?? { category: "salon" as const, icon: "salon" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F0E8] text-[#24302C] selection:bg-[#C9B79A]/40 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#6E7F72]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#24302C" foreground="#F4F0E8" accent="#C9B79A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#24302C]/10 bg-[#F4F0E8]/94 backdrop-blur-md" : "border-[#24302C]/8 bg-[#F4F0E8]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.25rem] leading-none tracking-[-0.03em]`}>ABC Salon</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.24em] text-[#6E7F72] uppercase">West Cherokee · Wagoner</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#24302C]/72 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#6E7F72]">
              Services
            </a>
            <a href="#street" className="hover:text-[#6E7F72]">
              The street
            </a>
            <a href="#contact" className="hover:text-[#6E7F72]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#24302C]/18 px-3 text-[11px] font-semibold tracking-[0.14em] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#24302C] px-3.5 text-[13px] font-semibold text-[#F4F0E8] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="abcsalon-linen pointer-events-none absolute inset-0" aria-hidden />
          <div className="abcsalon-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-8 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <CombMark />
          </div>
          <div className="relative mx-auto max-w-4xl px-5 pt-16 pb-16 text-center sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.3em] text-[#6E7F72] uppercase">Hair salon · Wagoner, OK</p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 text-[clamp(3.2rem,12vw,6.2rem)] leading-[0.88] tracking-[-0.03em]`}>
              ABC Salon
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-3 text-[15px] font-medium tracking-[0.22em] uppercase">West Cherokee Street, Suite B</p>
            <div className="mx-auto mt-6 h-px w-16 bg-[#6E7F72]" aria-hidden />
            <p className={`${display} pv-hero-in pv-hero-in-4 mx-auto mt-6 max-w-lg text-xl leading-snug text-[#4A554E] italic md:text-2xl`}>
              {lead.tagline}
            </p>
            <p className="pv-hero-in pv-hero-in-4 mx-auto mt-4 max-w-md text-sm text-[#4A554E]">
              Multiple stylists. Call to book.
            </p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a href={TEL} className="inline-flex min-h-14 w-full items-center justify-center bg-[#24302C] px-6 text-base font-semibold text-[#F4F0E8] sm:w-auto">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 w-full items-center justify-center border border-[#24302C]/18 px-6 text-base font-semibold sm:w-auto"
              >
                Prepare a booking note
              </button>
            </div>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-[#24302C]/10 bg-[#24302C]/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#F4F0E8] px-5 py-4 text-center text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#24302C]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="abcsalon-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6E7F72] uppercase">Published services</p>
              <h2 id="abcsalon-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Haircuts and hair salon services.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A554E]">
                The published list is short. Call the salon to book with one of the stylists.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Salon categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`abcsalon-tab-${tab.id}`}
                    aria-controls="abcsalon-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#24302C] text-[#F4F0E8]"
                        : "border border-[#24302C]/15 bg-[#FBFAF6] text-[#24302C] hover:border-[#6E7F72] hover:text-[#6E7F72]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="abcsalon-panel" role="tabpanel" aria-labelledby={`abcsalon-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-1">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group border border-[#24302C]/10 bg-[#FBFAF6] p-6 shadow-[0_10px_30px_rgba(36,48,44,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#6E7F72]/70 md:p-8"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#6E7F72]/40 bg-[#F4F0E8] text-[#6E7F72] transition group-hover:bg-[#24302C] group-hover:text-[#C9B79A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#6E7F72] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.7rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4A554E]">{service.note}</p>
                  <a href={TEL} className="mt-6 inline-flex min-h-12 items-center bg-[#24302C] px-5 text-sm font-semibold text-[#F4F0E8]">
                    Call {lead.phone} to book
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="street" aria-labelledby="abcsalon-street" className="scroll-mt-24 bg-[#24302C] text-[#F4F0E8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9B79A] uppercase">Wagoner, OK</p>
              <h2 id="abcsalon-street" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                On West Cherokee Street, Suite B.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#2E3C37] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>West Cherokee</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4F0E8]/72">
                  ABC Salon is located on West Cherokee Street in Wagoner.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#2E3C37] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Multiple stylists</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4F0E8]/72">The salon has multiple stylists. Call to book.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#2E3C37] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Chamber member</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4F0E8]/72">Wagoner Chamber of Commerce member.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="abcsalon-consult" className="bg-[#E7E0D2]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6E7F72] uppercase">Book by phone</p>
              <h2 id="abcsalon-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the salon, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A554E]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the salon number to
                speak with ABC Salon directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#24302C] px-5 text-sm font-semibold text-[#F4F0E8]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-[#24302C]/20 px-5 text-sm font-semibold">
                  Open booking drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="abcsalon-contact" className="scroll-mt-24 border-t border-[#24302C]/10 bg-[#FBFAF6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#6E7F72] uppercase">Wagoner, OK</p>
              <h2 id="abcsalon-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Call to book at Suite B.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#24302C]/10 bg-[#F4F0E8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6E7F72] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A554E]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#24302C]/10 bg-[#24302C] p-6 text-[#F4F0E8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9B79A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C9B79A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F4F0E8]/70">Call to book.</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#24302C] text-[#F4F0E8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>ABC Salon</p>
            <p className="mt-2 text-sm text-[#F4F0E8]/65">404 W Cherokee, Suite B · Wagoner, OK</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F0E8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Booking note" />
    </div>
  )
}

function CombMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#6E7F72]/35" fill="none" aria-hidden>
      <rect x="48" y="70" width="144" height="28" rx="4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M64 98v62M84 98v62M104 98v62M124 98v62M144 98v62M164 98v62" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cut: <path d="M7 7l10 10M17 7 7 17M8 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm8 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
    salon: <path d="M8 5h8v4H8zM7 9h10v10H7z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.abcsalon-page { color-scheme: light; }
.abcsalon-linen {
  background:
    radial-gradient(circle at 18% 12%, rgba(110,127,114,0.12), transparent 34%),
    linear-gradient(180deg, #F4F0E8 0%, #EBE4D6 100%);
}
.abcsalon-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
