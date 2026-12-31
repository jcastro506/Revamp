"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "tbd-page"
const TEL = "tel:+15743580074"

const THEME: ConsultTheme = {
  ink: "#2C2118",
  paper: "#F4EBDD",
  accent: "#8B4E3A",
  muted: "#5A4A3C",
  surface: "#FBF6EE",
  field: "#F4EBDD",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "finds", label: "Antiques & vintage" },
  { id: "home", label: "Furnishings & decor" },
  { id: "shop", label: "Gifts & consignments" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  Antiques: {
    category: "finds",
    icon: "antique",
    note: "Antiques at The Barn Door in Middlebury.",
  },
  "Vintage items": {
    category: "finds",
    icon: "vintage",
    note: "Vintage items in the rustic boutique setting.",
  },
  "Repurposed furnishings": {
    category: "home",
    icon: "repurpose",
    note: "Repurposed furnishings. The shop mixes antique, repurposed and new pieces.",
  },
  "New furnishings": {
    category: "home",
    icon: "new",
    note: "New furnishings at The Barn Door.",
  },
  "Home decor": {
    category: "home",
    icon: "decor",
    note: "Home decor at the Middlebury shop.",
  },
  Gifts: {
    category: "shop",
    icon: "gift",
    note: "Gifts at The Barn Door.",
  },
  Consignments: {
    category: "shop",
    icon: "consign",
    note: "Consignments. The Barn Door accepts consignments.",
  },
}

type IconName = "antique" | "vintage" | "repurpose" | "new" | "decor" | "gift" | "consign"

const HOURS_ROWS = [
  { day: "Monday, Jan–Feb 16", time: "Closed" },
  { day: "Monday, Feb 17–Dec 31", time: "12pm–6pm" },
  { day: "Tuesday–Thursday", time: "10am–6pm" },
  { day: "Friday", time: "10am–5pm" },
  { day: "Saturday", time: "10am–3pm" },
] as const

export function TheBarnDoorPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "finds" as const, icon: "antique" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EBDD] text-[#2C2118] selection:bg-[#8B4E3A]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A574]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2C2118" foreground="#F4EBDD" accent="#C4A574" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A574]/25 bg-[#2C2118]/94 shadow-[0_12px_40px_rgba(28,20,12,0.28)] backdrop-blur-md" : "border-white/10 bg-[#2C2118]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F4EBDD] sm:text-[1.35rem]`}>The Barn Door</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">Middlebury, IN · Antiques</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4EBDD]/78 lg:flex" aria-label="Preview sections">
            <a href="#shop" className="transition-colors hover:text-[#C4A574]">
              Shop
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C4A574]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A574]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A574]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4EBDD] uppercase transition hover:border-[#C4A574] hover:bg-[#C4A574]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A574] px-3.5 text-[13px] font-semibold tracking-tight text-[#2C2118] transition hover:bg-[#D4B584] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2C2118] text-[#F4EBDD]">
          <div className="tbd-barn pointer-events-none absolute inset-0" aria-hidden />
          <div className="tbd-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-4 -right-4 hidden h-[30rem] w-[28rem] will-change-transform md:block" aria-hidden>
            <BarnDoorMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A574] uppercase">
                Antiques & home decor · Middlebury, IN
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8.4vw,5.7rem)] leading-[0.9] tracking-[-0.045em]`}>
                Antique, repurposed,
                <span className="mt-2 block italic text-[#E4D2B0]">and new pieces.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4EBDD]/78">
                The Barn Door is a rustic boutique in Middlebury, locally owned by Janet Martin. The shop carries
                antiques, vintage items, furnishings, home decor, and gifts, and accepts consignments.
              </p>
              {lead.principal ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#F4EBDD]/70">Owner: {lead.principal}.</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A574] px-6 text-base font-semibold tracking-tight text-[#2C2118] transition hover:-translate-y-0.5 hover:bg-[#D4B584]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4EBDD]/30 px-6 text-base font-semibold tracking-tight text-[#F4EBDD] transition hover:-translate-y-0.5 hover:border-[#C4A574] hover:text-[#C4A574]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A574]/35 bg-[#3A2C20]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A574]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">State Road 13</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>52886 State Road 13</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EBDD]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EBDD]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A574]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F4EBDD]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2C2118] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F4EBDD]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="shop" aria-labelledby="tbd-shop" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4E3A] uppercase">The shop</p>
              <h2 id="tbd-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Antiques, vintage, furnishings, and gifts.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4A3C]">
                Filter the published floor. The Barn Door mixes antique, repurposed and new pieces.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`tbd-tab-${tab.id}`}
                    aria-controls="tbd-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#2C2118] text-[#F4EBDD]" : "border border-[#2C2118]/15 bg-[#FBF6EE] hover:border-[#8B4E3A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="tbd-panel" role="tabpanel" aria-labelledby={`tbd-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#2C2118]/10 bg-[#FBF6EE] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B4E3A]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#8B4E3A]/35 bg-[#F4EBDD] text-[#8B4E3A] transition group-hover:bg-[#2C2118] group-hover:text-[#C4A574]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4A3C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="hours" aria-labelledby="tbd-hours" className="scroll-mt-24 bg-[#3A2C20] text-[#F4EBDD]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A574] uppercase">Seasonal hours</p>
              <h2 id="tbd-hours" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Hours as published.
              </h2>
              {lead.hours ? <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#F4EBDD]/80">{lead.hours}</p> : null}
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {HOURS_ROWS.map((row, index) => (
                <Reveal key={row.day} delay={reduced ? 0 : index * 60} as="li" className="border border-white/12 bg-[#2C2118] p-5">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">{row.day}</p>
                  <p className={`${display} mt-2 text-2xl tracking-[-0.03em]`}>{row.time}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-10">
              <p className="text-sm leading-relaxed text-[#F4EBDD]/72">
                Locally owned by Janet Martin. LaGrange County Chamber member since 2017. Featured by Towne Post Network
                — named here in text only.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="tbd-consult" className="bg-[#E8D8C4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4E3A] uppercase">Call the shop</p>
              <h2 id="tbd-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call The Barn Door, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4A3C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach The Barn Door directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#2C2118] px-5 text-sm font-semibold text-[#F4EBDD]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="tbd-contact" className="scroll-mt-24 border-t border-[#2C2118]/10 bg-[#FBF6EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4E3A] uppercase">Middlebury, IN</p>
              <h2 id="tbd-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                52886 State Road 13.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#2C2118]/10 bg-[#F4EBDD] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B4E3A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5A4A3C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2C2118]/10 bg-[#2C2118] p-6 text-[#F4EBDD]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A574]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#F4EBDD]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2C2118] text-[#F4EBDD]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>The Barn Door</p>
            <p className="mt-2 text-sm text-[#F4EBDD]/65">Middlebury, IN · Locally owned by Janet Martin</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EBDD]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop preview note" />
    </div>
  )
}

function BarnDoorMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A574]/28" fill="none" aria-hidden>
      <path d="M90 330V150l120-70 120 70v180" stroke="currentColor" strokeWidth="1.6" />
      <path d="M150 330V190h120v140" stroke="currentColor" strokeWidth="1.5" />
      <path d="M210 190v140M150 250h120" stroke="currentColor" strokeWidth="1.2" />
      <path d="M168 214h18M234 214h18" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    antique: (
      <>
        <path d="M7 20V10l5-5 5 5v10" />
        <path d="M5 20h14" />
      </>
    ),
    vintage: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    repurpose: (
      <>
        <path d="M4 12a8 8 0 0 1 13.5-5.8" />
        <path d="M20 12a8 8 0 0 1-13.5 5.8" />
        <path d="M17 4v4h-4M7 20v-4h4" />
      </>
    ),
    new: (
      <>
        <rect x="5" y="8" width="14" height="11" />
        <path d="M8 8V6h8v2" />
      </>
    ),
    decor: (
      <>
        <path d="M12 4v4" />
        <path d="M8 10h8l-1 10H9L8 10Z" />
      </>
    ),
    gift: (
      <>
        <rect x="4" y="10" width="16" height="10" />
        <path d="M12 10v10M4 14h16" />
        <path d="M12 10c-2-4-6-3-6 0 3 0 6 0 6 0Zm0 0c2-4 6-3 6 0-3 0-6 0-6 0Z" />
      </>
    ),
    consign: (
      <>
        <path d="M5 7h14v12H5z" />
        <path d="M9 7V5h6v2" />
        <path d="M9 12h6" />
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
.tbd-page { color-scheme: light; }
.tbd-barn {
  background:
    radial-gradient(circle at 78% 12%, rgba(196,165,116,0.18), transparent 28%),
    repeating-linear-gradient(90deg, rgba(196,165,116,0.05) 0 3px, transparent 3px 20px),
    linear-gradient(180deg, #2C2118 0%, #221910 100%);
}
.tbd-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
