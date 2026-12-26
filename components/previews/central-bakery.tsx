"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "central-bakery-page"

const THEME: ConsultTheme = {
  ink: "#3A2418",
  paper: "#F7F0E4",
  accent: "#C4786A",
  muted: "#5A4338",
  surface: "#FFF9F1",
  field: "#F7F0E4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "case", label: "Bakery case" },
  { id: "cake", label: "Custom cakes" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName }> = {
  "Scratch-made cakes": { category: "case", icon: "cake" },
  Cookies: { category: "case", icon: "cookie" },
  Pies: { category: "case", icon: "pie" },
  Pastries: { category: "case", icon: "pastry" },
  Brownies: { category: "case", icon: "brownie" },
  "In-store pickup": { category: "case", icon: "bag" },
  "Birthday and custom celebration cakes": { category: "cake", icon: "custom" },
}

type IconName = "cake" | "cookie" | "pie" | "pastry" | "brownie" | "bag" | "custom"

export function CentralBakeryPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

  const [category, setCategory] = useState<CategoryId>("case")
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
        ...(SERVICE_META[name] ?? { category: "case" as const, icon: "cake" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F0E4] text-[#3A2418] selection:bg-[#C4A46A]/30 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A46A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3A2418" foreground="#F7F0E4" accent="#C4A46A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color] duration-300 ${
          scrolled ? "border-[#3A2418]/10 bg-[#F7F0E4]/94 backdrop-blur-md" : "border-[#C4A46A]/35 bg-[#F7F0E4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.25rem] leading-none tracking-[-0.03em]`}>Central Bakery</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.24em] text-[#C4786A] uppercase">Asheboro · Since {lead.foundedYear}</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#3A2418]/72 lg:flex" aria-label="Preview sections">
            <a href="#case" className="hover:text-[#C4786A]">
              The case
            </a>
            <a href="#hours" className="hover:text-[#C4786A]">
              Hours
            </a>
            <a href="#contact" className="hover:text-[#C4786A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#3A2418]/18 px-3 text-[11px] font-semibold tracking-[0.14em] uppercase"
            >
              Order note
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#3A2418] px-3.5 text-[13px] font-semibold text-[#F7F0E4] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="central-butter pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-8 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <CakeMark />
          </div>
          <div className="relative mx-auto max-w-4xl px-5 pt-16 pb-16 text-center sm:px-8 md:pt-24">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.3em] text-[#C4786A] uppercase">
              Downtown Asheboro, North Carolina
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-5 text-[clamp(3.1rem,11vw,6rem)] leading-[0.88] tracking-[-0.03em]`}>
              Central Bakery
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-3 text-[15px] font-medium tracking-[0.22em] uppercase">Scratch bakery since {lead.foundedYear}</p>
            <div className="mx-auto mt-6 h-px w-16 bg-[#C4A46A]" aria-hidden />
            <p className={`${display} pv-hero-in pv-hero-in-4 mx-auto mt-6 max-w-lg text-xl leading-snug text-[#5A4338] italic md:text-2xl`}>
              {lead.tagline}
            </p>
            {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#5A4338]">{lead.hours}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <a href={tel} className="inline-flex min-h-14 w-full items-center justify-center bg-[#3A2418] px-6 text-base font-semibold text-[#F7F0E4] sm:w-auto">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 w-full items-center justify-center border border-[#3A2418]/18 px-6 text-base font-semibold sm:w-auto"
              >
                Prepare an order note
              </button>
            </div>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#3A2418] text-[#F7F0E4]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section className="bg-[#C4786A] text-[#F7F0E4]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F7F0E4]/80 uppercase">Church Street</p>
              <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug md:text-3xl`}>
                {lead.established ?? `Scratch-made baked goods in Asheboro since ${lead.foundedYear}.`}
              </p>
            </Reveal>
          </div>
        </section>

        <section id="case" aria-labelledby="central-case" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-center text-[11px] font-semibold tracking-[0.22em] text-[#C4786A] uppercase">From the bakery</p>
              <h2 id="central-case" className={`${display} mt-3 text-center text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                The case, then the celebration cakes.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Bakery case and custom cakes">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`central-tab-${tab.id}`}
                    aria-controls="central-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#3A2418] text-[#F7F0E4]" : "border border-[#3A2418]/12 bg-[#FFF9F1]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="central-panel"
              role="tabpanel"
              aria-labelledby={`central-tab-${category}`}
              className={`mt-8 grid gap-4 ${category === "cake" ? "md:grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className={`h-full border p-6 ${category === "cake" ? "border-[#C4A46A]/40 bg-[#FFF9F1] text-center md:p-10" : "border-[#3A2418]/10 bg-[#FFF9F1] text-center"}`}
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center border border-[#C4786A]/30 text-[#C4786A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  {category === "cake" ? (
                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5A4338]">
                      Call the bakery to talk through a birthday or custom celebration cake, then pick it up in store.
                    </p>
                  ) : null}
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal
                  key={point}
                  delay={reduced ? 0 : index * 70}
                  as="li"
                  className="border border-[#3A2418]/10 bg-[#F7F0E4] p-5 text-center text-sm leading-relaxed"
                >
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="central-consult" className="bg-[#EFE2CC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4786A] uppercase">Order</p>
              <h2 id="central-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the bakery, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4338]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the bakery
                number to speak with Central Bakery directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#3A2418]/10 bg-[#FFF9F1]">
          <div className="mx-auto max-w-6xl px-5 py-16 text-center sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4786A] uppercase">Asheboro, NC</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A4338]">{lead.serviceArea.join(" · ")}</p>
              {lead.hours ? <p className="mt-3 text-sm text-[#5A4338]">{lead.hours}</p> : null}
              <div className="mt-6 flex flex-col items-center">
                <a href={tel} className="inline-flex min-h-11 items-center text-xl font-semibold">
                  {lead.phone}
                </a>
                <a href={`mailto:${lead.email}`} className="inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                  {lead.email}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#3A2418] text-[#F7F0E4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Central Bakery</p>
            <p className="mt-2 text-sm text-[#F7F0E4]/65">Asheboro, NC · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F0E4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Order note" />
    </div>
  )
}

function CakeMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C4A46A]/40" fill="none" aria-hidden>
      <path d="M70 150h100v40H70z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M82 150V118h76v32" stroke="currentColor" strokeWidth="1.4" />
      <path d="M120 118V86" stroke="currentColor" strokeWidth="1.3" />
      <path d="M112 86c8-14 16-14 16 0" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cake: <path d="M6 16h12v4H6zM8 16V11h8v5M12 11V8" />,
    cookie: <path d="M12 6a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm-2 4h.1M14 13h.1" />,
    pie: <path d="M5 16h14l-2-8H7l-2 8Zm4-4h6" />,
    pastry: <path d="M6 15c2-7 10-7 12 0H6Zm3-2h6" />,
    brownie: <path d="M6 8h12v10H6zM6 13h12" />,
    bag: <path d="M8 9h8l1 10H7L8 9Zm2 0V7h4v2" />,
    custom: <path d="M7 17h10v3H7zM9 17V12h6v5M12 12V8m-2 0h4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.central-bakery-page { color-scheme: light; }
.central-butter {
  background:
    radial-gradient(circle at 50% 0%, rgba(196,164,106,0.28), transparent 42%),
    radial-gradient(circle at 12% 80%, rgba(196,120,106,0.12), transparent 30%),
    linear-gradient(180deg, #F7F0E4 0%, #F3E6D2 100%);
}
`
