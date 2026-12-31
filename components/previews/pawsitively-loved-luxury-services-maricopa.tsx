"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "paws-page"
const TEL = "tel:+19074141185"

const THEME: ConsultTheme = {
  ink: "#3A2A24",
  paper: "#F6EFE6",
  accent: "#A85A42",
  muted: "#5A463E",
  surface: "#FBF6F0",
  field: "#F6EFE6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All care" },
  { id: "stay", label: "Daycare & boarding" },
  { id: "train", label: "Training & walks" },
  { id: "visit", label: "Visits & care" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Dog daycare": {
    category: "stay",
    icon: "day",
    note: "Dog daycare. Daycare and boarding are cage-free.",
  },
  "Cage-free dog boarding": {
    category: "stay",
    icon: "board",
    note: "Cage-free dog boarding in Maricopa.",
  },
  "Private dog training": {
    category: "train",
    icon: "train",
    note: "Private dog training. Training programs are individual.",
  },
  "Group walks": {
    category: "train",
    icon: "walk",
    note: "Group walks from Pawsitively Loved Luxury Services.",
  },
  "Pet and house visits": {
    category: "visit",
    icon: "visit",
    note: "Pet and house visits in Maricopa.",
  },
  "Potty breaks": {
    category: "visit",
    icon: "break",
    note: "Potty breaks.",
  },
  "Therapeutic animal massage": {
    category: "visit",
    icon: "massage",
    note: "Therapeutic animal massage.",
  },
}

type IconName = "day" | "board" | "train" | "walk" | "visit" | "break" | "massage"

export function PawsitivelyLovedLuxuryServicesMaricopaPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "stay" as const, icon: "day" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6EFE6] text-[#3A2A24] selection:bg-[#C4785A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4785A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3A2A24" foreground="#F6EFE6" accent="#C4785A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#3A2A24]/10 bg-[#F6EFE6]/94 shadow-[0_12px_40px_rgba(58,42,36,0.1)] backdrop-blur-md"
            : "border-[#3A2A24]/10 bg-[#F6EFE6]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] italic leading-none tracking-[-0.03em] sm:text-[1.35rem]`}>
              Pawsitively Loved
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#A85A42] uppercase">Luxury Services · Maricopa</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#3A2A24]/75 lg:flex" aria-label="Preview sections">
            <a href="#care" className="transition-colors hover:text-[#A85A42]">
              Care
            </a>
            <a href="#owner" className="transition-colors hover:text-[#A85A42]">
              Owner-operated
            </a>
            <a href="#contact" className="transition-colors hover:text-[#A85A42]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#3A2A24]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#C4785A]"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#3A2A24] px-3.5 text-[13px] font-semibold text-[#F6EFE6] transition hover:bg-[#4A3830] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="paws-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="paws-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <PawMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#A85A42] uppercase">
                Pet boarding, training & care · Maricopa, AZ
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.6rem,8vw,5.3rem)] leading-[0.9] tracking-[-0.045em]`}>
                Cage-free daycare
                <span className="mt-2 block italic text-[#A85A42]">and boarding.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#5A463E]">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#5A463E]">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#3A2A24] px-6 text-base font-semibold text-[#F6EFE6] transition hover:-translate-y-0.5 hover:bg-[#4A3830]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#3A2A24]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#C4785A] hover:text-[#A85A42]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#C4785A]/35 bg-[#FBF6F0]/92 p-6 shadow-[0_20px_50px_rgba(58,42,36,0.08)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4785A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#A85A42] uppercase">Miraflores Street</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>365 days</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed text-[#5A463E]">{lead.address}</p> : null}
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#5A463E] uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#A85A42]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#5A463E] uppercase">Owner</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#5A463E] uppercase">Serving</dt>
                  <dd className="mt-1">{lead.serviceArea.join(" · ")}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="bg-[#3A2A24] text-[#F6EFE6]" aria-label="Care notes">
          <ul className="mx-auto grid max-w-6xl gap-px bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#3A2A24] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F6EFE6]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="care" aria-labelledby="paws-care" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A85A42] uppercase">Care</p>
              <h2 id="paws-care" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Daycare, boarding, training, walks, and visits.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A463E]">
                Filter the published services. Pawsitively Loved Luxury Services is in Maricopa, AZ.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Care categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`paws-tab-${tab.id}`}
                    aria-controls="paws-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#3A2A24] text-[#F6EFE6]" : "border border-[#3A2A24]/15 bg-[#FBF6F0] hover:border-[#C4785A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="paws-panel"
              role="tabpanel"
              aria-labelledby={`paws-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#3A2A24]/10 bg-[#FBF6F0] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4785A]/60"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4785A]/35 bg-[#F6EFE6] text-[#A85A42]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A463E]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="owner" aria-labelledby="paws-owner" className="scroll-mt-24 bg-[#EFE0D2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A85A42] uppercase">Owner-operated</p>
              <h2 id="paws-owner" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Terry-Lynn McCoy-Parish.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5A463E]">
                Pawsitively Loved Luxury Services is owner-operated by Terry-Lynn McCoy-Parish. Services are available
                365 days a year. There are no fees for holiday bookings. Training programs are individual.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-[#3A2A24]/10 bg-[#F6EFE6] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Cage-free</p>
                <p className="mt-3 text-sm leading-relaxed text-[#5A463E]">Cage-free daycare and boarding.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-[#3A2A24]/10 bg-[#F6EFE6] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>365 days</p>
                <p className="mt-3 text-sm leading-relaxed text-[#5A463E]">Services available 365 days a year.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} className="border border-[#3A2A24]/10 bg-[#F6EFE6] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Holidays</p>
                <p className="mt-3 text-sm leading-relaxed text-[#5A463E]">No fees for holiday bookings.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="paws-consult" className="bg-[#F6EFE6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A85A42] uppercase">Call</p>
              <h2 id="paws-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Pawsitively Loved, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A463E]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Pawsitively Loved
                Luxury Services directly.
                {lead.hours ? ` Hours: ${lead.hours}.` : ""}
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#3A2A24] px-5 text-sm font-semibold text-[#F6EFE6]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="paws-contact" className="scroll-mt-24 border-t border-[#3A2A24]/10 bg-[#FBF6F0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A85A42] uppercase">Maricopa, AZ</p>
              <h2 id="paws-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                45025 W Miraflores St.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#3A2A24]/10 bg-[#F6EFE6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A85A42] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5A463E]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#3A2A24]/10 bg-[#3A2A24] p-6 text-[#F6EFE6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4785A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4785A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F6EFE6]/65">Pawsitively Loved Luxury Services</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#3A2A24]/10 bg-[#F6EFE6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A85A42] uppercase">Hours</p>
                  {lead.hours ? <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#3A2A24] text-[#F6EFE6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl italic tracking-[-0.03em]`}>Pawsitively Loved Luxury Services</p>
            <p className="mt-2 text-sm text-[#F6EFE6]/65">Maricopa, AZ · Cage-free daycare and boarding</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6EFE6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Pet care preview note" />
    </div>
  )
}

function PawMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#C4785A]/28" fill="none" aria-hidden>
      <ellipse cx="120" cy="150" rx="36" ry="28" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="78" cy="100" r="14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="108" cy="82" r="14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="142" cy="82" r="14" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="168" cy="104" r="14" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    day: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    board: (
      <>
        <path d="M5 18V9l7-4 7 4v9" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    train: <path d="M7 16c2-6 8-6 10 0M12 8v3" />,
    walk: (
      <>
        <circle cx="8" cy="8" r="2" />
        <path d="M8 11v4l3 4M11 15h5l2 4" />
      </>
    ),
    visit: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    break: <path d="M8 7h8v10H8zM10 11h4" />,
    massage: (
      <>
        <path d="M7 16c2-4 8-4 10 0" />
        <circle cx="12" cy="9" r="3" />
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
.paws-page { color-scheme: light; }
.paws-wash {
  background:
    radial-gradient(circle at 88% 8%, rgba(196,120,90,0.18), transparent 32%),
    radial-gradient(circle at 10% 80%, rgba(107,143,113,0.12), transparent 30%),
    linear-gradient(180deg, #F6EFE6 0%, #EFE0D2 100%);
}
.paws-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.07;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
