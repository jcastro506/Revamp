"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "modcomm-page"
const TEL = "tel:+16363430800"

const THEME: ConsultTheme = {
  ink: "#101820",
  paper: "#E7EEF2",
  accent: "#1F7A8C",
  muted: "#3D4C58",
  surface: "#F4F8FA",
  field: "#E7EEF2",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All systems" },
  { id: "venues", label: "Venues" },
  { id: "rooms", label: "Rooms & broadcast" },
  { id: "care", label: "Service" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Audio-visual integration": {
    category: "rooms",
    icon: "av",
    note: "Audio-visual integration for customers in Missouri and Illinois.",
  },
  "Broadcast technology": {
    category: "rooms",
    icon: "broadcast",
    note: "Broadcast technology from Modern Communications.",
  },
  "Church audio-visual systems": {
    category: "venues",
    icon: "church",
    note: "Church audio-visual systems.",
  },
  "Conference room technology": {
    category: "rooms",
    icon: "room",
    note: "Conference room technology.",
  },
  "Stadium audio-visual systems": {
    category: "venues",
    icon: "stadium",
    note: "Stadium audio-visual systems.",
  },
  "Maintenance and service": {
    category: "care",
    icon: "care",
    note: "Maintenance and service. The company lists service within a day and a one-year warranty.",
  },
}

type IconName = "av" | "broadcast" | "church" | "room" | "stadium" | "care"

const WEEK = [
  { day: "Mon", open: true },
  { day: "Tue", open: true },
  { day: "Wed", open: true },
  { day: "Thu", open: true },
  { day: "Fri", open: true },
  { day: "Sat", open: false },
  { day: "Sun", open: false },
] as const

export function ModernCommunicationsFentonPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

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
        ...(SERVICE_META[name] ?? { category: "rooms" as const, icon: "av" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E7EEF2] text-[#101820] selection:bg-[#1F7A8C]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#1F7A8C]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#101820" foreground="#E7EEF2" accent="#1F7A8C" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#1F7A8C]/30 bg-[#101820]/95 shadow-[0_12px_40px_rgba(8,14,20,0.4)] backdrop-blur-md" : "border-white/10 bg-[#101820]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="inline-flex min-h-11 min-w-0 flex-col justify-center">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E7EEF2] sm:text-[1.35rem]`}>
              Modern Communications
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#7EC8D4] uppercase">Fenton · Missouri & Illinois</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E7EEF2]/78 lg:flex" aria-label="Preview sections">
            <a href="#systems" className="transition-colors hover:text-[#7EC8D4]">
              Systems
            </a>
            <a href="#hours" className="transition-colors hover:text-[#7EC8D4]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#7EC8D4]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#7EC8D4]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E7EEF2] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#1F7A8C] px-3.5 text-[13px] font-semibold text-[#F4F8FA] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#101820] text-[#E7EEF2]">
          <div className="modcomm-scan pointer-events-none absolute inset-0" aria-hidden />
          <div className="modcomm-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 -right-10 hidden h-[26rem] w-[26rem] will-change-transform md:block"
            aria-hidden
          >
            <SignalMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#7EC8D4] uppercase">
                Audio-visual integration · Fenton, MO
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.6rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Family owned
                <span className="mt-1 block italic text-[#7EC8D4]">since 1978.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#E7EEF2]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#E7EEF2]/72">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#1F7A8C] px-6 text-base font-semibold tracking-tight text-[#F4F8FA] transition hover:-translate-y-0.5 hover:bg-[#268A9E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E7EEF2]/30 px-6 text-base font-semibold tracking-tight text-[#E7EEF2] transition hover:-translate-y-0.5 hover:border-[#7EC8D4] hover:text-[#7EC8D4]"
                >
                  Prepare a project note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#1F7A8C]/40 bg-[#17232E]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#1F7A8C]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#7EC8D4] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Missouri and Illinois</p>
              <p className="mt-2 text-sm leading-relaxed text-[#E7EEF2]/72">
                Founded in August 1978 by Don Johnson. Tom Johnson became president in 2021 and took an ownership stake in
                2023.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E7EEF2]/55 uppercase">Based in</dt>
                  <dd className="mt-1 leading-relaxed">Fenton, MO · no street address listed</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#E7EEF2]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#7EC8D4]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#101820] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E7EEF2]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#1F7A8C] text-[#F4F8FA]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4F8FA]/80 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
                <ul className="mt-6 grid grid-cols-7 gap-1.5 sm:gap-2">
                  {WEEK.map((item) => (
                    <li
                      key={item.day}
                      className={`min-h-16 border px-1 py-2 text-center text-[11px] font-semibold tracking-[0.08em] uppercase sm:text-[12px] ${
                        item.open ? "border-[#F4F8FA]/40 bg-[#101820]/25" : "border-[#F4F8FA]/15 bg-[#101820]/10 text-[#F4F8FA]/55"
                      }`}
                    >
                      <span className="block">{item.day}</span>
                      <span className="mt-1 block font-medium tracking-normal normal-case">{item.open ? "8–5" : "Closed"}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="systems" aria-labelledby="modcomm-systems" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F7A8C] uppercase">Published systems</p>
              <h2 id="modcomm-systems" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Churches, conference rooms, stadiums, broadcast, and service.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3D4C58]">
                Filter the published list. These are the audio-visual services named for Modern Communications.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="System categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`modcomm-tab-${tab.id}`}
                    aria-controls="modcomm-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#101820] text-[#E7EEF2]"
                        : "border border-[#101820]/15 bg-[#F4F8FA] text-[#101820] hover:border-[#1F7A8C] hover:text-[#1F7A8C]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="modcomm-panel" role="tabpanel" aria-labelledby={`modcomm-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#101820]/10 bg-[#F4F8FA] p-5 shadow-[0_10px_30px_rgba(16,24,32,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#1F7A8C]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#1F7A8C]/40 bg-[#E7EEF2] text-[#1F7A8C] transition group-hover:bg-[#101820] group-hover:text-[#7EC8D4]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#1F7A8C] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3D4C58]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="modcomm-area" className="bg-[#101820] text-[#E7EEF2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#7EC8D4] uppercase">Where the work goes</p>
              <h2 id="modcomm-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Serving cities across Missouri and Illinois.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E7EEF2]/72">
                There is no street address on this preview. Call the Fenton number for project questions.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {lead.serviceArea.map((city, index) => (
                <Reveal
                  key={city}
                  delay={reduced ? 0 : index * 50}
                  as="li"
                  className="border border-white/10 bg-[#17232E] px-5 py-4 text-sm font-semibold tracking-[0.04em]"
                >
                  {city}
                </Reveal>
              ))}
            </ul>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#17232E] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>1978</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E7EEF2]/72">Founded in August by Don Johnson. Family owned since 1978.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#17232E] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>2021</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E7EEF2]/72">Tom Johnson became president.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#17232E] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>2023</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E7EEF2]/72">Tom Johnson took an ownership stake.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="modcomm-consult" className="bg-[#D3E0E6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F7A8C] uppercase">Call the office</p>
              <h2 id="modcomm-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Modern Communications, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3D4C58]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap (636) 343-0800.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#101820] px-5 text-sm font-semibold text-[#E7EEF2]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#101820]/20 px-5 text-sm font-semibold"
                >
                  Open project drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="modcomm-contact" className="scroll-mt-24 border-t border-[#101820]/10 bg-[#F4F8FA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F7A8C] uppercase">Fenton, MO</p>
              <h2 id="modcomm-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Call for Missouri and Illinois work.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#101820]/10 bg-[#E7EEF2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1F7A8C] uppercase">Service area</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
                  <p className="mt-4 text-sm text-[#3D4C58]">No street address is listed for this preview.</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#101820]/10 bg-[#101820] p-6 text-[#E7EEF2]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7EC8D4] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#7EC8D4]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm text-[#E7EEF2]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#101820] text-[#E7EEF2]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Modern Communications</p>
            <p className="mt-2 text-sm text-[#E7EEF2]/65">Fenton, MO · Family owned since 1978</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E7EEF2]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Project note" />
    </div>
  )
}

function SignalMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#7EC8D4]/28" fill="none" aria-hidden>
      <rect x="96" y="118" width="228" height="148" rx="8" stroke="currentColor" strokeWidth="1.6" />
      <path d="M128 250h164" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="210" cy="192" r="28" stroke="currentColor" strokeWidth="1.4" />
      <path d="M210 164v-28M182 192h-28M238 192h28" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    av: (
      <>
        <rect x="4" y="6" width="16" height="10" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
    broadcast: (
      <>
        <circle cx="12" cy="12" r="2" />
        <path d="M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8" />
      </>
    ),
    church: (
      <>
        <path d="M12 3v4M10 5h4" />
        <path d="M5 20V11l7-4 7 4v9" />
      </>
    ),
    room: <path d="M4 18V8h16v10H4Zm4-6h8" />,
    stadium: (
      <>
        <ellipse cx="12" cy="12" rx="8" ry="5" />
        <path d="M4 12v3c0 2.8 3.6 5 8 5s8-2.2 8-5v-3" />
      </>
    ),
    care: <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.modcomm-page { color-scheme: light; }
.modcomm-scan {
  background:
    radial-gradient(circle at 80% 12%, rgba(31,122,140,0.28), transparent 32%),
    linear-gradient(180deg, #101820 0%, #17232E 100%);
}
.modcomm-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
