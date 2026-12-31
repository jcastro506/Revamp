"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "chesapeake-tree-page"
const TEL = "tel:+18044809191"

const THEME: ConsultTheme = {
  ink: "#102018",
  paper: "#F3EDE0",
  accent: "#C4A15A",
  muted: "#3D5346",
  surface: "#FBF7EE",
  field: "#F3EDE0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "trees", label: "Tree work" },
  { id: "crane", label: "Crane rental" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Large tree removal": {
    category: "trees",
    icon: "remove",
    note: "Large tree removal from Chesapeake Tree Services in Weems.",
  },
  "Tree trimming and pruning": {
    category: "trees",
    icon: "trim",
    note: "Tree trimming and pruning across the published service area.",
  },
  "Stump grinding": {
    category: "trees",
    icon: "stump",
    note: "Stump grinding listed among the Weems shop’s tree services.",
  },
  "Crane rentals": {
    category: "crane",
    icon: "crane",
    note: "Crane rentals, with 75-ton and 100-ton cranes owned by the company.",
  },
}

type IconName = "remove" | "trim" | "stump" | "crane"

export function ChesapeakeTreeServicesWeemsPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 20)

  const [category, setCategory] = useState<CategoryId>("all")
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
        ...(SERVICE_META[name] ?? { category: "trees" as const, icon: "remove" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EDE0] text-[#102018] selection:bg-[#C4A15A]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A15A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#102018" foreground="#F3EDE0" accent="#C4A15A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C4A15A]/25 bg-[#102018]/94 shadow-[0_12px_40px_rgba(8,16,12,0.3)] backdrop-blur-md"
            : "border-white/10 bg-[#102018]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3EDE0] sm:text-[1.35rem]`}>
              Chesapeake Tree
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Services · Weems, VA</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EDE0]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4A15A]">
              Services
            </a>
            <a href="#cranes" className="transition-colors hover:text-[#C4A15A]">
              Cranes
            </a>
            <a href="#area" className="transition-colors hover:text-[#C4A15A]">
              Area
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EDE0] uppercase transition hover:border-[#C4A15A] hover:bg-[#C4A15A]/10 sm:px-3.5 sm:text-[12px]"
            >
              Consult
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A15A] px-3.5 text-[13px] font-semibold tracking-tight text-[#102018] transition hover:bg-[#D4B36E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#102018] text-[#F3EDE0]">
          <div className="chesapeake-canopy pointer-events-none absolute inset-0" aria-hidden />
          <div className="chesapeake-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-10 hidden h-[32rem] w-[32rem] will-change-transform md:block"
            aria-hidden
          >
            <CraneTreeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-24 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A15A] uppercase">
                Tree service & crane rental · Weems, VA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.4vw,5.7rem)] leading-[0.9] tracking-[-0.045em]`}>
                Large trees,
                <span className="mt-1 block italic text-[#E4D2A4]">and the cranes to move them.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EDE0]/78">
                {lead.tagline}
                {lead.principal ? ` Founder and president: ${lead.principal}.` : ""}
              </p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#F3EDE0]/68">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A15A] px-6 text-base font-semibold tracking-tight text-[#102018] transition hover:-translate-y-0.5 hover:bg-[#D4B36E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EDE0]/30 px-6 text-base font-semibold tracking-tight text-[#F3EDE0] transition hover:-translate-y-0.5 hover:border-[#C4A15A] hover:text-[#C4A15A]"
                >
                  Prepare an estimate note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A15A]/35 bg-[#173024]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A15A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Weems shop</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Since {lead.foundedYear}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE0]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE0]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C4A15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE0]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#102018] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EDE0]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="cranes" className="scroll-mt-24 bg-[#1B3326] text-[#F3EDE0]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A15A] uppercase">Owned equipment</p>
              <h2 className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                75-ton and 100-ton cranes.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F3EDE0]/72">
                Chesapeake Tree Services owns 75-ton and 100-ton cranes and lists crane rentals among its services.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-[#C4A15A]/30 bg-[#102018] p-7">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A15A] uppercase">Crane</p>
                <p className={`${display} mt-3 text-[clamp(3.4rem,10vw,5.4rem)] leading-none tracking-[-0.05em]`}>75</p>
                <p className="mt-2 text-lg text-[#E4D2A4]">ton</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-[#C4A15A]/30 bg-[#102018] p-7">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A15A] uppercase">Crane</p>
                <p className={`${display} mt-3 text-[clamp(3.4rem,10vw,5.4rem)] leading-none tracking-[-0.05em]`}>100</p>
                <p className="mt-2 text-lg text-[#E4D2A4]">ton</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="services" aria-labelledby="chesapeake-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A28] uppercase">The work</p>
              <h2 id="chesapeake-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Tree removal, trimming, stump grinding, and crane rentals.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3D5346]">
                Filter the published work. Every service listed here is taken from Chesapeake Tree Services.
              </p>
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
                    id={`chesapeake-tab-${tab.id}`}
                    aria-controls="chesapeake-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#102018] text-[#F3EDE0]"
                        : "border border-[#102018]/15 bg-white text-[#102018] hover:border-[#C4A15A] hover:text-[#8A6A28]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="chesapeake-panel" role="tabpanel" aria-labelledby={`chesapeake-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#102018]/10 bg-white p-5 shadow-[0_10px_30px_rgba(16,32,24,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A15A]/70 hover:shadow-[0_18px_40px_rgba(16,32,24,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4A15A]/40 bg-[#F3EDE0] text-[#8A6A28] transition group-hover:bg-[#102018] group-hover:text-[#C4A15A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A28] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3D5346]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#E7DCC4]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A28] uppercase">Company</p>
              <h2 className={`${display} mt-3 max-w-3xl text-[clamp(2.1rem,5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Launched in summer 2015 from a family landscaping company.
              </h2>
              {lead.established ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3D5346]">{lead.established}</p> : null}
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal
                  key={point}
                  delay={reduced ? 0 : index * 60}
                  as="li"
                  className="border border-[#102018]/10 bg-[#FBF7EE] px-5 py-4 text-sm leading-relaxed"
                >
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="area" aria-labelledby="chesapeake-area" className="scroll-mt-24 bg-[#102018] text-[#F3EDE0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A15A] uppercase">Service area</p>
              <h2 id="chesapeake-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Northern Neck, Middle Peninsula, and nearby towns.
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lead.serviceArea.map((area, index) => (
                <Reveal
                  key={area}
                  delay={reduced ? 0 : index * 60}
                  as="li"
                  className="border border-white/10 bg-[#173024] px-5 py-5"
                >
                  <p className={`${display} text-2xl tracking-[-0.03em]`}>{area}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="chesapeake-consult" className="bg-[#F3EDE0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A28] uppercase">Free estimates</p>
              <h2 id="chesapeake-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Chesapeake Tree Services, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3D5346]">
                This preview form does not send a request to a server. Free estimates and financing are listed. Call{" "}
                {lead.phone} to reach the Weems shop.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#102018] px-5 text-sm font-semibold text-[#F3EDE0]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#102018]/20 px-5 text-sm font-semibold"
                >
                  Open request drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="chesapeake-contact" className="scroll-mt-24 border-t border-[#102018]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6A28] uppercase">Weems, VA</p>
              <h2 id="chesapeake-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Visit or call the shop.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#102018]/10 bg-[#F3EDE0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A28] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3D5346]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#102018]/10 bg-[#102018] p-6 text-[#F3EDE0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4A15A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#102018]/10 bg-[#F3EDE0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6A28] uppercase">Hours</p>
                  {lead.hours ? <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.hours}</p> : null}
                  {lead.foundedYear ? <p className="mt-4 text-sm text-[#3D5346]">Established {lead.foundedYear}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#102018] text-[#F3EDE0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Chesapeake Tree Services</p>
            <p className="mt-2 text-sm text-[#F3EDE0]/65">Weems, VA · Tree service and crane rental</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EDE0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        lead={lead}
        theme={THEME}
        title="Tree service preview note"
      />
    </div>
  )
}

function CraneTreeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full" fill="none" aria-hidden>
      <path d="M210 70 168 168h84L210 70Z" stroke="#C4A15A" strokeWidth="1.4" opacity="0.45" />
      <path d="M186 168h48v28h-48z" stroke="#C4A15A" strokeWidth="1.2" opacity="0.35" />
      <path d="M210 196v92" stroke="#C4A15A" strokeWidth="1.4" opacity="0.4" />
      <path d="M210 210h92l-18 22" stroke="#E4D2A4" strokeWidth="1.5" opacity="0.4" />
      <path d="M302 232v46" stroke="#E4D2A4" strokeWidth="1.3" opacity="0.35" />
      <circle cx="302" cy="286" r="8" stroke="#E4D2A4" strokeWidth="1.2" opacity="0.4" />
      <path d="M92 318c28-78 88-78 116 0" stroke="#7FA37A" strokeWidth="1.4" opacity="0.35" />
      <path d="M118 318c18-48 62-48 80 0" stroke="#7FA37A" strokeWidth="1.2" opacity="0.28" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    remove: (
      <>
        <path d="M12 4 7 14h10L12 4Z" />
        <path d="M12 14v6" />
      </>
    ),
    trim: (
      <>
        <path d="M5 16c4-8 10-8 14 0" />
        <path d="M8 16c2-4 6-4 8 0" />
        <path d="M12 16v4" />
      </>
    ),
    stump: (
      <>
        <ellipse cx="12" cy="10" rx="6" ry="3" />
        <path d="M6 10v6c0 1.7 2.7 3 6 3s6-1.3 6-3v-6" />
      </>
    ),
    crane: (
      <>
        <path d="M6 20V8h3" />
        <path d="M9 8h10l-3 4" />
        <path d="M16 12v6" />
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
.chesapeake-tree-page { color-scheme: light; }
.chesapeake-canopy {
  background:
    radial-gradient(circle at 80% 16%, rgba(196,161,90,0.18), transparent 30%),
    radial-gradient(circle at 12% 82%, rgba(127,163,122,0.14), transparent 28%),
    linear-gradient(rgba(196,161,90,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(196,161,90,0.07) 1px, transparent 1px);
  background-size: auto, auto, 44px 44px, 44px 44px;
}
.chesapeake-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
