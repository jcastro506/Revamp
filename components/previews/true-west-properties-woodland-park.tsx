"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "twp-page"
const TEL = "tel:+17196879200"

const THEME: ConsultTheme = {
  ink: "#1C2A22",
  paper: "#F3EBDD",
  accent: "#8A6230",
  muted: "#4A5348",
  surface: "#FBF6EC",
  field: "#F3EBDD",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "land", label: "Ranches & land" },
  { id: "homes", label: "Homes & cabins" },
  { id: "represent", label: "Listing & buyers" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Ranch sales": {
    category: "land",
    icon: "ranch",
    note: "Ranch sales for buyers and sellers of mountain property in central Colorado.",
  },
  "Land sales": {
    category: "land",
    icon: "land",
    note: "Land sales across Teller, Park, and Chaffee counties, and central Colorado.",
  },
  "Mountain home and cabin sales": {
    category: "homes",
    icon: "cabin",
    note: "Mountain home and cabin sales. Hours are by appointment.",
  },
  "Listing and marketing services": {
    category: "represent",
    icon: "listing",
    note: "Listing and marketing services from True West Properties in Woodland Park.",
  },
  "Buyer representation": {
    category: "represent",
    icon: "buyer",
    note: "Buyer representation for ranches, land, homes, and cabins.",
  },
}

type IconName = "ranch" | "land" | "cabin" | "listing" | "buyer"

const COUNTIES = ["Teller County, CO", "Park County, CO", "Chaffee County, CO", "Central Colorado"] as const

export function TrueWestPropertiesWoodlandParkPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "land" as const, icon: "ranch" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EBDD] text-[#1C2A22] selection:bg-[#C4A15A]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A15A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2A22" foreground="#F3EBDD" accent="#C4A15A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A15A]/25 bg-[#1C2A22]/94 shadow-[0_12px_40px_rgba(16,24,18,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1C2A22]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3EBDD] sm:text-[1.35rem]`}>
              True West Properties
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">Woodland Park, CO</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EBDD]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#C4A15A]">
              Work
            </a>
            <a href="#office" className="transition-colors hover:text-[#C4A15A]">
              Office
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
              className="inline-flex min-h-11 items-center border border-[#C4A15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EBDD] uppercase transition hover:border-[#C4A15A] hover:bg-[#C4A15A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A15A] px-3.5 text-[13px] font-semibold tracking-tight text-[#1C2A22] transition hover:bg-[#D4B36E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2A22] text-[#F3EBDD]">
          <div className="twp-ridge pointer-events-none absolute inset-0" aria-hidden />
          <div className="twp-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -right-8 top-6 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <CabinMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A15A] uppercase">
                Mountain real estate · Woodland Park, CO
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Ranches, land,
                <span className="mt-2 block italic text-[#E4D2A8]">and mountain homes.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EBDD]/78">
                True West Properties helps buyers and sellers of ranches, land, homes, and cabins in central Colorado.
                Founder and broker owner Vicki (Victoria) Garrisi has more than 22 years in that work.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#F3EBDD]/70">Hours are by appointment.</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A15A] px-6 text-base font-semibold tracking-tight text-[#1C2A22] transition hover:-translate-y-0.5 hover:bg-[#D4B36E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EBDD]/30 px-6 text-base font-semibold tracking-tight text-[#F3EBDD] transition hover:-translate-y-0.5 hover:border-[#C4A15A] hover:text-[#C4A15A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A15A]/35 bg-[#24352C]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A15A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A15A] uppercase">1948 log cabin office</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Suite 100</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EBDD]/55 uppercase">Office</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EBDD]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F3EBDD]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C2A22] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EBDD]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="twp-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">The work</p>
              <h2 id="twp-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Ranch, land, cabin, and representation.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5348]">
                Filter the published services. This preview does not list properties, prices, or sales figures.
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
                    id={`twp-tab-${tab.id}`}
                    aria-controls="twp-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1C2A22] text-[#F3EBDD]" : "border border-[#1C2A22]/15 bg-[#FBF6EC] hover:border-[#8A6230]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="twp-panel" role="tabpanel" aria-labelledby={`twp-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C2A22]/10 bg-[#FBF6EC] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8A6230]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#8A6230]/35 bg-[#F3EBDD] text-[#8A6230] transition group-hover:bg-[#1C2A22] group-hover:text-[#C4A15A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5348]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="office" aria-labelledby="twp-office" className="scroll-mt-24 bg-[#24352C] text-[#F3EBDD]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A15A] uppercase">The broker</p>
              <h2 id="twp-office" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Vicki (Victoria) Garrisi, from a 1948 log cabin.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal as="article" className="h-full border border-white/12 bg-[#1C2A22] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15A] uppercase">Founder</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Vicki (Victoria) Garrisi</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/72">Founder and broker owner of True West Properties.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70} as="article" className="h-full border border-white/12 bg-[#1C2A22] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15A] uppercase">Colorado Rockies</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Since 1995</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/72">Has lived in the Colorado Rockies since 1995. Chamber member since 2004.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140} as="article" className="h-full border border-white/12 bg-[#1C2A22] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15A] uppercase">Broker</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Sports Afield Trophy Properties</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/72">Sports Afield Trophy Properties broker. Named here in text only.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="area" aria-labelledby="twp-area" className="scroll-mt-24 bg-[#E7DCC8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Service area</p>
              <h2 id="twp-area" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Teller, Park, Chaffee, and central Colorado.
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {COUNTIES.map((county, index) => (
                <Reveal key={county} delay={reduced ? 0 : index * 60} as="li" className="border border-[#1C2A22]/12 bg-[#F3EBDD] p-5">
                  <p className={`${display} text-2xl tracking-[-0.03em]`}>{county}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="twp-consult" className="bg-[#F3EBDD]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">By appointment</p>
              <h2 id="twp-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call True West Properties, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5348]">
                This preview form does not send a request to a server. Call {lead.phone} to reach True West Properties
                directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1C2A22] px-5 text-sm font-semibold text-[#F3EBDD]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="twp-contact" className="scroll-mt-24 border-t border-[#1C2A22]/10 bg-[#FBF6EC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A6230] uppercase">Woodland Park, CO</p>
              <h2 id="twp-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                821 West Lafayette Avenue.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C2A22]/10 bg-[#F3EBDD] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6230] uppercase">Office</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A5348]">Works from a 1948 log cabin office. Hours are by appointment.</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C2A22]/10 bg-[#1C2A22] p-6 text-[#F3EBDD]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A15A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A15A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#F3EBDD]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2A22] text-[#F3EBDD]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>True West Properties</p>
            <p className="mt-2 text-sm text-[#F3EBDD]/65">Woodland Park, CO · By appointment</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EBDD]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-40 md:h-28" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Property preview note" />
    </div>
  )
}

function CabinMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A15A]/28" fill="none" aria-hidden>
      <path d="M40 300 140 210l70 50 80-90 90 130" stroke="currentColor" strokeWidth="1.4" />
      <path d="M70 330h280" stroke="currentColor" strokeWidth="1.2" />
      <path d="M150 330V230l60-46 60 46v100" stroke="currentColor" strokeWidth="1.6" />
      <path d="M186 330v-52h48v52" stroke="currentColor" strokeWidth="1.3" />
      <path d="M168 248h84" stroke="currentColor" strokeWidth="1.1" />
      <path d="M210 184v-28" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    ranch: (
      <>
        <path d="M4 18h16" />
        <path d="M6 18V10l6-5 6 5v8" />
        <path d="M10 18v-4h4v4" />
      </>
    ),
    land: (
      <>
        <path d="M3 17c3-6 6-8 9-8s6 2 9 8" />
        <path d="M4 20h16" />
      </>
    ),
    cabin: (
      <>
        <path d="M4 12 12 5l8 7" />
        <path d="M7 11v9h10v-9" />
      </>
    ),
    listing: (
      <>
        <rect x="6" y="4" width="12" height="16" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </>
    ),
    buyer: (
      <>
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c1.2-3 3.2-4.5 6-4.5S16.8 16 18 19" />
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
.twp-page { color-scheme: light; }
.twp-ridge {
  background:
    radial-gradient(circle at 82% 8%, rgba(196,161,90,0.18), transparent 30%),
    linear-gradient(180deg, #1C2A22 0%, #152019 100%);
}
.twp-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
