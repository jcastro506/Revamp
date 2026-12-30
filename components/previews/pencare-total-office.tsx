"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "pencare-page"
const TEL = "tel:+13369900774"

const THEME: ConsultTheme = {
  ink: "#2A2118",
  paper: "#F3EEE4",
  accent: "#2F5A45",
  muted: "#5A4E42",
  surface: "#FBF7F0",
  field: "#F3EEE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the showroom" },
  { id: "supplies", label: "Supplies" },
  { id: "furniture", label: "Furniture" },
  { id: "move", label: "Moving" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Office supplies": {
    category: "supplies",
    icon: "supplies",
    note: "Office supplies from Pencare Total Office in North Wilkesboro.",
  },
  "North Carolina State Contract supplies": {
    category: "supplies",
    icon: "contract",
    note: "North Carolina State Contract supplies. Pencare is an approved NC State Contract vendor.",
  },
  "Office furniture": {
    category: "furniture",
    icon: "desk",
    note: "Office furniture from the North Wilkesboro showroom. Pencare carries furniture made in North Carolina.",
  },
  "Office furniture design": {
    category: "furniture",
    icon: "plan",
    note: "Office furniture design from Pencare Total Office.",
  },
  "Commercial moving and relocation": {
    category: "move",
    icon: "move",
    note: "Commercial moving and relocation.",
  },
}

type IconName = "supplies" | "contract" | "desk" | "plan" | "move"

export function PencareTotalOfficePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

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
        ...(SERVICE_META[name] ?? { category: "supplies" as const, icon: "supplies" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EEE4] text-[#2A2118] selection:bg-[#C4A46A]/35 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A46A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A2118" foreground="#F3EEE4" accent="#C4A46A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A46A]/25 bg-[#2A2118]/94 shadow-[0_12px_40px_rgba(42,33,24,0.28)] backdrop-blur-md" : "border-white/10 bg-[#2A2118]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3EEE4] sm:text-[1.35rem]`}>Pencare</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Total Office · North Wilkesboro</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EEE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4A46A]">
              Showroom
            </a>
            <a href="#family" className="transition-colors hover:text-[#C4A46A]">
              Pennell family
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A46A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A46A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EEE4] uppercase transition hover:border-[#C4A46A] hover:bg-[#C4A46A]/10"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A46A] px-3.5 text-[13px] font-semibold text-[#2A2118] transition hover:bg-[#D4B67A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A2118] text-[#F3EEE4]">
          <div className="pencare-paper pointer-events-none absolute inset-0" aria-hidden />
          <div className="pencare-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <ShowroomMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.22em] text-[#C4A46A] uppercase">
                Office supplies & furniture · North Wilkesboro, NC
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8.4vw,5.7rem)] leading-[0.9] tracking-[-0.045em]`}>
                A Pennell-family showroom
                <span className="mt-1 block italic text-[#E4D2A8]">on Wilkesboro Avenue.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EEE4]/78">{lead.tagline}</p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-lg text-sm leading-relaxed text-[#F3EEE4]/68">
                Locally owned by the Pennell family. Owned by David A. and Linda W. Pennell.
              </p>
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-3 text-sm text-[#C4A46A]">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A46A] px-6 text-base font-semibold text-[#2A2118] transition hover:-translate-y-0.5 hover:bg-[#D4B67A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EEE4]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#C4A46A] hover:text-[#C4A46A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#C4A46A]/35 bg-[#35281C]/85 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A46A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Showroom</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>312 Wilkesboro Avenue</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F3EEE4]/75">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A46A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Serving</dt>
                  <dd className="mt-1">{lead.serviceArea.join(" · ")}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2A2118] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EEE4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="pencare-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F5A45] uppercase">The showroom</p>
              <h2 id="pencare-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Supplies, furniture, design, and commercial moving.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4E42]">
                Filter the published work. Every line here is a verified Pencare service.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Showroom categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`pencare-tab-${tab.id}`}
                    aria-controls="pencare-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected ? "bg-[#2A2118] text-[#F3EEE4]" : "border border-[#2A2118]/15 bg-[#FBF7F0] hover:border-[#C4A46A] hover:text-[#2F5A45]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="pencare-panel"
              role="tabpanel"
              aria-labelledby={`pencare-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#2A2118]/10 bg-[#FBF7F0] p-6 shadow-[0_10px_30px_rgba(42,33,24,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A46A]/70 hover:shadow-[0_18px_40px_rgba(42,33,24,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4A46A]/40 bg-[#F3EEE4] text-[#2F5A45] transition group-hover:bg-[#2A2118] group-hover:text-[#C4A46A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#2F5A45] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4E42]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="family" aria-labelledby="pencare-family" className="scroll-mt-24 bg-[#2F5A45] text-[#F3EEE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E4D2A8] uppercase">Pennell family</p>
              <h2 id="pencare-family" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                David A. and Linda W. Pennell.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3EEE4]/78">
                Pencare Total Office is locally owned by the Pennell family and keeps a showroom in North Wilkesboro.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/15 bg-[#274C3A] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>60+ years</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EEE4]/75">Over 60 years of combined team experience.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/15 bg-[#274C3A] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>NC State Contract</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EEE4]/75">Approved NC State Contract vendor.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} className="border border-white/15 bg-[#274C3A] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Made in NC</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EEE4]/75">Carries furniture made in North Carolina.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="pencare-consult" className="bg-[#E7DCC8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F5A45] uppercase">Call the showroom</p>
              <h2 id="pencare-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Pencare, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4E42]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Pencare Total Office directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#2A2118] px-5 text-sm font-semibold text-[#F3EEE4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="pencare-contact" className="scroll-mt-24 border-t border-[#2A2118]/10 bg-[#FBF7F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F5A45] uppercase">North Wilkesboro, NC</p>
              <h2 id="pencare-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Visit the showroom, or call.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#5A4E42]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#2A2118]/10 bg-[#F3EEE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2F5A45] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5A4E42]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2A2118]/10 bg-[#2A2118] p-6 text-[#F3EEE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A46A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A46A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F3EEE4]/65">Pencare Total Office</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2118] text-[#F3EEE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Pencare Total Office</p>
            <p className="mt-2 text-sm text-[#F3EEE4]/65">North Wilkesboro, NC · Pennell family</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EEE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Showroom preview note" />
    </div>
  )
}

function ShowroomMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A46A]/30" fill="none" aria-hidden>
      <rect x="78" y="168" width="264" height="18" stroke="currentColor" strokeWidth="1.6" />
      <path d="M108 186v92M312 186v92" stroke="currentColor" strokeWidth="1.6" />
      <rect x="148" y="92" width="124" height="76" rx="4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M168 168v-28h84v28" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="210" cy="250" r="54" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    supplies: (
      <>
        <path d="M7 6h10v14H7z" />
        <path d="M9 10h6M9 13h6" />
      </>
    ),
    contract: (
      <>
        <path d="M6 5h9l3 3v11H6z" />
        <path d="M15 5v3h3" />
      </>
    ),
    desk: (
      <>
        <path d="M4 10h16v3H4z" />
        <path d="M6 13v6M18 13v6" />
      </>
    ),
    plan: (
      <>
        <rect x="5" y="5" width="14" height="14" />
        <path d="M5 10h14M10 5v14" />
      </>
    ),
    move: (
      <>
        <path d="M4 16h10V8H4z" />
        <path d="M14 11h4l2 3v2h-6" />
        <circle cx="8" cy="17.5" r="1.4" />
        <circle cx="17" cy="17.5" r="1.4" />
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
.pencare-page { color-scheme: light; }
.pencare-paper {
  background:
    radial-gradient(circle at 84% 8%, rgba(196,164,106,0.18), transparent 30%),
    radial-gradient(circle at 12% 88%, rgba(47,90,69,0.22), transparent 34%),
    linear-gradient(180deg, #2A2118 0%, #221910 100%);
}
.pencare-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
