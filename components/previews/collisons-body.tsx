"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const SCOPE = "collison-page"

const THEME: ConsultTheme = {
  ink: "#16181A",
  paper: "#E8E4DC",
  accent: "#B42318",
  muted: "#2A3138",
  surface: "#FFFcf8",
  field: "#E8E4DC",
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "collision", label: "Collision" },
  { id: "paint", label: "Custom paint" },
  { id: "support", label: "Claims & help" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Full collision repair for all makes and models": { category: "collision", icon: "body" },
  "Custom paint work for cars, trucks, motorcycles, personal watercraft, and small boats": { category: "paint", icon: "paint" },
  "Insurance claim estimates and direct adjuster coordination": { category: "support", icon: "claim" },
  "Towing and rental car assistance": { category: "support", icon: "tow" },
  "On-site mechanical services by appointment": { category: "collision", icon: "mech" },
}

type IconName = "body" | "paint" | "claim" | "tow" | "mech"

export function CollisonsBodyPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("all")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)
  const afterHours = lead.extraPhones?.find((line) => line.label === "After-hours")
  const paint = lead.services.find((service) => service.toLowerCase().includes("custom paint"))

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
        ...(SERVICE_META[name] ?? { category: "collision" as const, icon: "body" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8E4DC] text-[#16181A] selection:bg-[#D8CFC4] ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B42318]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#16181A" foreground="#E8E4DC" accent="#B42318" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#B42318]/30 bg-[#16181A]/94 shadow-[0_12px_40px_rgba(16,16,18,0.28)] backdrop-blur-md" : "border-white/10 bg-[#16181A]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className="truncate text-[1.05rem] font-semibold tracking-[0.08em] text-[#E8E4DC] uppercase">Collison&apos;s</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#B42318] uppercase">Body Shop · Essex</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8E4DC]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="hover:text-[#B42318]">
              Work
            </a>
            <a href="#shop" className="hover:text-[#B42318]">
              The shop
            </a>
            <a href="#contact" className="hover:text-[#B42318]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#B42318]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8E4DC] uppercase"
            >
              Estimate
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#B42318] px-3.5 text-[13px] font-semibold text-[#E8E4DC] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#16181A] text-[#E8E4DC]">
          <div className="collison-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 -right-6 hidden h-[28rem] w-[28rem] will-change-transform md:block" aria-hidden>
            <SprayMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-8 md:pt-16">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#B42318] uppercase">Essex, Maryland</p>
            <h1 className="pv-hero-in pv-hero-in-2 mt-4 max-w-4xl text-[clamp(2.8rem,12vw,6.2rem)] leading-[0.86] font-semibold tracking-[-0.045em] uppercase">
              Collison&apos;s
              <span className="mt-1 block text-[0.42em] font-medium tracking-[0.12em] text-[#E8E4DC]/70">Body Shop</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#E8E4DC]/78">{lead.tagline}</p>
            {lead.established ? <p className="pv-hero-in pv-hero-in-3 mt-3 max-w-xl text-sm text-[#E8E4DC]/65">{lead.established}</p> : null}
            {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-5 text-sm leading-relaxed">{lead.hours}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#B42318] px-6 text-base font-semibold text-[#E8E4DC]">
                Call {lead.phone}
              </a>
              {afterHours ? (
                <a
                  href={toTelHref(afterHours.phone)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E8E4DC]/30 px-6 text-base font-semibold"
                >
                  After-hours {afterHours.phone}
                </a>
              ) : null}
            </div>
          </div>
        </section>

        {paint ? (
          <section className="bg-[#B42318] text-[#E8E4DC]" aria-label="Custom paint">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8E4DC]/75 uppercase">Custom paint</p>
                <p className="mt-3 max-w-3xl text-2xl leading-snug tracking-[-0.03em] md:text-3xl">{paint}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="collison-services">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="collison-services" className="text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] font-semibold tracking-[-0.04em] uppercase">
                Collision, paint, and claims.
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
                    id={`collison-tab-${tab.id}`}
                    aria-controls="collison-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#16181A] text-[#E8E4DC]" : "border border-[#16181A]/15 bg-white hover:border-[#B42318]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="collison-panel" role="tabpanel" aria-labelledby={`collison-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="flex gap-4 border border-[#16181A]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#B42318]/35 bg-[#E8E4DC] text-[#B42318]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className="text-[1.2rem] leading-snug font-semibold tracking-[-0.03em]">{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="collison-shop" className="bg-[#16181A] text-[#E8E4DC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="collison-shop" className="text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] font-semibold tracking-[-0.04em] uppercase">
                Family owned in Essex.
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-white/10 p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="collison-consult" className="bg-[#E8E4DC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B42318] uppercase">Estimate</p>
              <h2 id="collison-consult" className="mt-3 text-[clamp(2rem,4.5vw,3.1rem)] leading-[0.96] font-semibold tracking-[-0.04em]">
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#2A3138]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with Collison&apos;s Body Shop directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="collison-contact" className="border-t border-[#16181A]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <h2 id="collison-contact" className="text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.95] font-semibold tracking-[-0.04em] uppercase">
                Shop, phone, fax, and email.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#16181A]/10 bg-[#E8E4DC] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">Address</p>
                  <p className="mt-3 text-xl leading-snug">{lead.address}</p>
                  <p className="mt-4 text-sm text-[#2A3138]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full bg-[#16181A] p-6 text-[#E8E4DC]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B42318] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold hover:text-[#B42318]">
                    {lead.phone}
                  </a>
                  {afterHours ? (
                    <>
                      <a href={toTelHref(afterHours.phone)} className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold hover:text-[#B42318]">
                        {afterHours.phone}
                      </a>
                      <p className="text-sm text-[#E8E4DC]/65">After-hours</p>
                    </>
                  ) : null}
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#16181A]/10 bg-[#E8E4DC] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">Fax and email</p>
                  {lead.fax ? (
                    <>
                      <p className="mt-3 text-2xl font-semibold tracking-tight">{lead.fax}</p>
                      <p className="mt-1 text-sm text-[#2A3138]">Fax</p>
                    </>
                  ) : null}
                  <a href={`mailto:${lead.email}`} className="mt-5 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#16181A] text-[#E8E4DC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-2xl font-semibold tracking-[-0.03em] uppercase">Collison&apos;s Body Shop</p>
            <p className="mt-2 text-sm text-[#E8E4DC]/65">Essex, MD</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8E4DC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Estimate request" />
    </div>
  )
}

function SprayMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#B42318]/28" fill="none" aria-hidden>
      <path d="M80 280c40-90 90-40 140-110s90-20 130 40" stroke="currentColor" strokeWidth="2" />
      <circle cx="150" cy="150" r="8" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="230" cy="120" r="5" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="290" cy="170" r="10" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    body: <path d="M4 14h16l-2-5H8L4 14Zm2 0v3h3v-3m8 0v3h3v-3" />,
    paint: <path d="M8 4h8v6H8zM10 10v8h4v-8" />,
    claim: <path d="M6 5h12v14H6zM9 9h6M9 13h4" />,
    tow: <path d="M4 16h10l4-6h2v6M7 16v2M16 16v2" />,
    mech: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.collison-page { color-scheme: light; }
.collison-grid {
  background-image:
    linear-gradient(rgba(180,35,24,0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(180,35,24,0.08) 1px, transparent 1px);
  background-size: 34px 34px;
}
`
