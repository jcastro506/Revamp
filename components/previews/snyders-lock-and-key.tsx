"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "snyders-page"
const TEL = "tel:+12603475774"
const HOURS_LINE = "Call (260) 347-5774 for current hours."

const THEME: ConsultTheme = {
  ink: "#141618",
  paper: "#F1EBE0",
  accent: "#B0893E",
  muted: "#4A463C",
  surface: "#F8F3EA",
  field: "#F1EBE0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "keys", label: "Keys & doors" },
  { id: "security", label: "Security systems" },
  { id: "field", label: "Auto, safes & lockouts" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Key cutting": {
    category: "keys",
    icon: "key",
    note: "Key cutting is a published locksmith service at Snyder's Lock & Key Co.",
  },
  "Door installation and repair": {
    category: "keys",
    icon: "door",
    note: "Door installation and repair is listed with the shop's locksmith work.",
  },
  "Keyless entry systems": {
    category: "security",
    icon: "keyless",
    note: "Keyless entry systems are part of the published security list.",
  },
  "Alarm systems": {
    category: "security",
    icon: "alarm",
    note: "Alarm systems are offered alongside the locksmith services.",
  },
  "Surveillance cameras": {
    category: "security",
    icon: "camera",
    note: "Surveillance cameras are a named security service.",
  },
  "Access control": {
    category: "security",
    icon: "access",
    note: "Access control is listed with the shop's security systems.",
  },
  "Safe work": {
    category: "field",
    icon: "safe",
    note: "Safe work is a published service. The company lists membership in the Safe and Vault Technicians Association.",
  },
  "Automotive locksmith": {
    category: "field",
    icon: "car",
    note: "Automotive locksmith work is offered for automotive customers.",
  },
  "Emergency lockout": {
    category: "field",
    icon: "lockout",
    note: "Emergency lockout is listed, and 24-hour emergency service is available.",
  },
}

type IconName = "key" | "door" | "keyless" | "alarm" | "camera" | "access" | "safe" | "car" | "lockout"

export function SnydersLockAndKeyPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("keys")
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
        ...(SERVICE_META[name] ?? { category: "keys" as const, icon: "key" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)
  const hoursLine = lead.hours ?? HOURS_LINE

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F1EBE0] text-[#141618] selection:bg-[#B0893E]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B0893E]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#141618" foreground="#F1EBE0" accent="#B0893E" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#B0893E]/25 bg-[#141618]/94 shadow-[0_12px_40px_rgba(10,10,12,0.34)] backdrop-blur-md" : "border-white/10 bg-[#141618]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F1EBE0] sm:text-[1.35rem]`}>
              Snyder&apos;s Lock & Key
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#B0893E] uppercase">Kendallville · Northeast Indiana</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F1EBE0]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#B0893E]">
              Services
            </a>
            <a href="#hours" className="transition-colors hover:text-[#B0893E]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#B0893E]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#B0893E]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F1EBE0] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#B0893E] px-3.5 text-[13px] font-semibold text-[#141618] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#141618] text-[#F1EBE0]">
          <div className="snyders-iron pointer-events-none absolute inset-0" aria-hidden />
          <div className="snyders-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <KeyholeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#B0893E] uppercase">
                Locksmith & security systems · Kendallville, IN
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,9.2vw,6rem)] leading-[0.88] tracking-[-0.045em]`}>
                Keys, doors,
                <span className="mt-1 block italic text-[#D4B36A]">and security systems.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F1EBE0]/78">{lead.tagline}</p>
              <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#F1EBE0]/72">{hoursLine}</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#B0893E] px-6 text-base font-semibold tracking-tight text-[#141618] transition hover:-translate-y-0.5 hover:bg-[#D4B36A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F1EBE0]/30 px-6 text-base font-semibold tracking-tight text-[#F1EBE0] transition hover:-translate-y-0.5 hover:border-[#B0893E] hover:text-[#B0893E]"
                >
                  Prepare a service note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#B0893E]/35 bg-[#1C1E22]/84 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B0893E]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B0893E] uppercase">Family owned</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Over 35 years</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F1EBE0]/72">Family owned and operated, serving Northeast Indiana.</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F1EBE0]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F1EBE0]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#B0893E]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#141618] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F1EBE0]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="hours" className="scroll-mt-24 bg-[#B0893E] text-[#141618]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Hours</p>
              <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{hoursLine}</p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="snyders-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6828] uppercase">The shop list</p>
              <h2 id="snyders-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Locksmith work and security systems for Northeast Indiana.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A463C]">
                Filter by keys and doors, security systems, or automotive, safe, and lockout work. The shop serves automotive,
                commercial, industrial, and residential customers.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Locksmith categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`snyders-tab-${tab.id}`}
                    aria-controls="snyders-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#141618] text-[#F1EBE0]"
                        : "border border-[#141618]/15 bg-[#F8F3EA] text-[#141618] hover:border-[#B0893E] hover:text-[#8A6828]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="snyders-panel" role="tabpanel" aria-labelledby={`snyders-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#141618]/10 bg-[#F8F3EA] p-5 shadow-[0_10px_30px_rgba(20,22,24,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#B0893E]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#B0893E]/40 bg-[#F1EBE0] text-[#8A6828] transition group-hover:bg-[#141618] group-hover:text-[#B0893E]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6828] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A463C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="snyders-members" className="bg-[#141618] text-[#F1EBE0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B0893E] uppercase">Listed memberships</p>
              <h2 id="snyders-members" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Trade memberships and BBB accreditation, in text.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F1EBE0]/72">
                Snyder&apos;s Lock & Key Co. lists membership in the Associated Locksmiths of America and the Safe and Vault
                Technicians Association, and BBB accreditation.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#1C1E22] p-6">
                <p className={`${display} text-2xl tracking-[-0.03em]`}>Associated Locksmiths of America</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F1EBE0]/72">Listed membership, shown here as text only.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#1C1E22] p-6">
                <p className={`${display} text-2xl tracking-[-0.03em]`}>Safe and Vault Technicians Association</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F1EBE0]/72">Listed membership, shown here as text only.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#1C1E22] p-6">
                <p className={`${display} text-2xl tracking-[-0.03em]`}>BBB accreditation</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F1EBE0]/72">Listed accreditation, shown here as text only.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="snyders-consult" className="bg-[#E4D8C4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6828] uppercase">Call the shop</p>
              <h2 id="snyders-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call for current hours, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A463C]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the shop number to
                speak with Snyder&apos;s Lock & Key Co. directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#141618] px-5 text-sm font-semibold text-[#F1EBE0]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-[#141618]/20 px-5 text-sm font-semibold">
                  Open service drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="snyders-contact" className="scroll-mt-24 border-t border-[#141618]/10 bg-[#F8F3EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6828] uppercase">Kendallville, IN</p>
              <h2 id="snyders-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Find the shop on North Lima Road.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#141618]/10 bg-[#F1EBE0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6828] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A463C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#141618]/10 bg-[#141618] p-6 text-[#F1EBE0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B0893E] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#B0893E]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F1EBE0]/70">{hoursLine}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#141618] text-[#F1EBE0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Snyder&apos;s Lock & Key Co.</p>
            <p className="mt-2 text-sm text-[#F1EBE0]/65">Kendallville, IN · Family owned and operated</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F1EBE0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Service note" />
    </div>
  )
}

function KeyholeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#B0893E]/30" fill="none" aria-hidden>
      <circle cx="210" cy="168" r="54" stroke="currentColor" strokeWidth="1.6" />
      <path d="M210 222v92" stroke="currentColor" strokeWidth="1.8" />
      <path d="M186 268h48" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="210" cy="168" r="16" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    key: <path d="M8 14a4 4 0 1 1 3.5-6L20 16v3h-3v-2h-2v-2h-2" />,
    door: <path d="M7 4h10v16H7zM14 12h1.5" />,
    keyless: <path d="M8 11h8v8H8zM10 11V8a2 2 0 0 1 4 0" />,
    alarm: <path d="M12 5v2M7 10a5 5 0 0 1 10 0v5H7v-5Zm-1 8h12" />,
    camera: <path d="M5 9h10v8H5zM15 12l4-2v8l-4-2" />,
    access: <path d="M6 7h12v10H6zM9 12h6" />,
    safe: <path d="M5 6h14v12H5zM12 12h.01M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />,
    car: <path d="M5 14h14l-1.5-5h-11L5 14Zm2 0v3M17 14v3M8 17h8" />,
    lockout: <path d="M8 11h8v8H8zM10 11V8a2 2 0 1 1 4 0" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.snyders-page { color-scheme: light; }
.snyders-iron {
  background:
    radial-gradient(circle at 18% 16%, rgba(176,137,62,0.2), transparent 32%),
    linear-gradient(180deg, #141618 0%, #1C1E22 100%);
}
.snyders-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
