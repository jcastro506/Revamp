"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "katy-page"

const THEME: ConsultTheme = {
  ink: "#1A2330",
  paper: "#F4F6F8",
  accent: "#1B4F8A",
  muted: "#3E4A58",
  surface: "#FFFFFF",
  field: "#F4F6F8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All repair" },
  { id: "foreign", label: "Foreign" },
  { id: "domestic", label: "Domestic" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Foreign automobile repair": { category: "foreign", icon: "foreign" },
  "Domestic automobile repair": { category: "domestic", icon: "domestic" },
}

type IconName = "foreign" | "domestic"

export function KatyCertifiedAutoRepairPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "foreign" as const, icon: "foreign" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4F6F8] text-[#1A2330] selection:bg-[#1B4F8A]/20 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#1B4F8A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A2330" foreground="#F4F6F8" accent="#7BA3C9" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C5CDD6] bg-[#F4F6F8]/94 shadow-[0_12px_40px_rgba(26,35,48,0.08)] backdrop-blur-md" : "border-[#C5CDD6] bg-[#F4F6F8]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em]`}>Katy Certified</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#1B4F8A] uppercase">Auto Repair · Katy, TX</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1A2330]/75 lg:flex" aria-label="Preview sections">
            <a href="#shop" className="hover:text-[#1B4F8A]">
              The shop
            </a>
            <a href="#services" className="hover:text-[#1B4F8A]">
              Repair
            </a>
            <a href="#contact" className="hover:text-[#1B4F8A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1A2330]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1B4F8A] px-3.5 text-[13px] font-semibold text-white sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2330] text-[#F4F6F8]">
          <div className="katy-grid pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <DiagMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#7BA3C9] uppercase">
              Auto repair · Katy, TX · Since {lead.foundedYear}
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
              Foreign and domestic
              <span className="mt-2 block italic text-[#C5CDD6]">repair in Katy.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F4F6F8]/78">
              Katy Certified Auto Repair is family owned
              {lead.principal ? ` by ${lead.principal}` : ""}
              {lead.foundedYear ? ` and opened in ${lead.foundedYear}` : ""}. Call the shop to confirm hours.
            </p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#1B4F8A] px-6 text-base font-semibold text-white">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#F4F6F8]/30 px-6 text-base font-semibold"
              >
                Prepare a shop note
              </button>
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="katy-shop" className="bg-[#F4F6F8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1B4F8A] uppercase">The shop</p>
              <h2 id="katy-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Family-owned repair on Greenbusch Road.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="article" className="border border-[#1A2330]/10 bg-white p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1B4F8A] uppercase">0{index + 1}</p>
                  <p className="mt-3 text-sm leading-relaxed">{point}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8">
              <div className="grid overflow-hidden border border-[#1A2330]/10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
                <div className="bg-[#1B4F8A] p-7 text-white md:p-10">
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C5CDD6] uppercase">Hours</p>
                  <p className={`${display} mt-4 text-[clamp(1.8rem,4vw,2.6rem)] leading-[0.95] tracking-[-0.04em]`}>Call to confirm hours.</p>
                </div>
                <div className="bg-white p-7 md:p-10">
                  <p className="text-base leading-relaxed text-[#3E4A58]">
                    The shop is at {lead.address}. Phone {lead.phone} or email {lead.email} for the current schedule.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="katy-services" className="border-t border-[#1A2330]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1B4F8A] uppercase">Repair</p>
              <h2 id="katy-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Foreign automobile repair and domestic automobile repair.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Repair categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`katy-tab-${tab.id}`}
                    aria-controls="katy-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#1B4F8A] text-white" : "border border-[#1A2330]/15 bg-[#F4F6F8]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="katy-panel" role="tabpanel" aria-labelledby={`katy-tab-${category}`} className="mt-8 grid gap-4 md:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="flex gap-4 border border-[#1A2330]/10 bg-[#F4F6F8] p-6"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#1B4F8A]/30 bg-white text-[#1B4F8A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1B4F8A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </p>
                    <h3 className={`${display} mt-2 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="katy-consult" className="bg-[#F4F6F8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1B4F8A] uppercase">Request</p>
              <h2 id="katy-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A58]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the shop
                number to speak with Katy Certified Auto Repair directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="katy-contact" className="border-t border-[#1A2330]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1B4F8A] uppercase">Katy, TX</p>
              <h2 id="katy-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Shop, phone, and email.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1A2330]/10 bg-[#F4F6F8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1B4F8A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4A58]">{lead.serviceArea.join(" · ")}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#3E4A58]">Call to confirm hours.</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full bg-[#1A2330] p-6 text-[#F4F6F8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7BA3C9] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold hover:text-[#7BA3C9]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1A2330]/10 bg-[#F4F6F8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1B4F8A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2330] text-[#F4F6F8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Katy Certified Auto Repair</p>
            <p className="mt-2 text-sm text-[#F4F6F8]/65">Katy, TX · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4F6F8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop request" />
    </div>
  )
}

function DiagMark() {
  return (
    <svg viewBox="0 0 280 280" className="h-full w-full text-[#7BA3C9]/35" fill="none" aria-hidden>
      <rect x="36" y="36" width="208" height="208" stroke="currentColor" strokeWidth="1.4" />
      <path d="M56 150h28l16-42 22 84 18-52 16 28h68" stroke="currentColor" strokeWidth="1.8" />
      <path d="M56 88h168M56 196h168" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    foreign: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M5 12h14M12 5c2 3 2 11 0 14M12 5c-2 3-2 11 0 14" />
      </>
    ),
    domestic: (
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
.katy-page { color-scheme: light; }
.katy-grid {
  background-image:
    linear-gradient(rgba(123,163,201,0.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(123,163,201,0.12) 1px, transparent 1px);
  background-size: 36px 36px;
  background-color: #1A2330;
}
`
