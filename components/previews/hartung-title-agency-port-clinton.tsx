"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "hartung-page"
const TEL = "tel:+14197344928"

const THEME: ConsultTheme = {
  ink: "#12262C",
  paper: "#F3EEE4",
  accent: "#8C6A32",
  muted: "#3E5258",
  surface: "#FBFAF5",
  field: "#F3EEE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "title", label: "Title" },
  { id: "close", label: "Closing & escrow" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Real estate closings": {
    category: "close",
    icon: "keys",
    note: "Real estate closings for buyers, sellers, developers, realtors and banks.",
  },
  "Real estate title searches": {
    category: "title",
    icon: "search",
    note: "Real estate title searches from Hartung Title Agency.",
  },
  "Title insurance": {
    category: "title",
    icon: "seal",
    note: "Title insurance from the Port Clinton title agency.",
  },
  "Escrow and settlement services": {
    category: "close",
    icon: "ledger",
    note: "Escrow and settlement services for residential, condominium and commercial projects.",
  },
}

type IconName = "keys" | "search" | "seal" | "ledger"

const AUDIENCES = ["Buyers", "Sellers", "Developers", "Realtors", "Banks"] as const
const PROJECTS = ["Residential", "Condominium", "Commercial"] as const

export function HartungTitleAgencyPortClintonPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "title" as const, icon: "seal" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EEE4] text-[#12262C] selection:bg-[#8C6A32]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8C6A32]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#12262C" foreground="#F3EEE4" accent="#8C6A32" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#8C6A32]/25 bg-[#12262C]/94 shadow-[0_12px_40px_rgba(10,22,28,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#12262C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3EEE4] sm:text-[1.35rem]`}>
              Hartung Title
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Port Clinton · Sandusky</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EEE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4A46A]">
              Services
            </a>
            <a href="#offices" className="transition-colors hover:text-[#C4A46A]">
              Offices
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
              className="hidden min-h-11 items-center bg-[#C4A46A] px-3.5 text-[13px] font-semibold text-[#12262C] transition hover:bg-[#D4B67A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#12262C] text-[#F3EEE4]">
          <div className="hartung-lake pointer-events-none absolute inset-0" aria-hidden />
          <div className="hartung-rules pointer-events-none absolute inset-0 opacity-50" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-6 hidden h-[22rem] w-[22rem] will-change-transform md:block"
            aria-hidden
          >
            <DeedSealMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.22em] text-[#C4A46A] uppercase">
                Real estate title & escrow · Port Clinton, OH
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8.6vw,5.7rem)] leading-[0.9] tracking-[-0.045em]`}>
                Local title work, owned here for over forty years.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EEE4]/78">
                Hartung Title Agency is a locally owned title agency. Its website says it has been owned for over forty
                years by founder and president Edward E. Hartung.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-lg text-sm leading-relaxed text-[#C4A46A]">
                Call to schedule a closing.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A46A] px-6 text-base font-semibold text-[#12262C] transition hover:-translate-y-0.5 hover:bg-[#D4B67A]"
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
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#C4A46A]/35 bg-[#18343C]/80 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A46A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Main office</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>217 Madison Street</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F3EEE4]/72">{lead.address}</p>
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
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Second office</dt>
                  <dd className="mt-1">Sandusky, OH</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EEE4]/55 uppercase">Hours</dt>
                  <dd className="mt-1">Call to schedule a closing</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#12262C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EEE4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="hartung-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C6A32] uppercase">The work</p>
              <h2 id="hartung-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Closings, title searches, title insurance, escrow and settlement.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E5258]">
                Title, escrow and closing work for buyers, sellers, developers, realtors and banks.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Title agency services">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`hartung-tab-${tab.id}`}
                    aria-controls="hartung-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#12262C] text-[#F3EEE4]"
                        : "border border-[#12262C]/15 bg-[#FBFAF5] text-[#12262C] hover:border-[#8C6A32]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="hartung-panel"
              role="tabpanel"
              aria-labelledby={`hartung-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#12262C]/10 bg-[#FBFAF5] p-6 shadow-[0_12px_32px_rgba(18,38,44,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#8C6A32]/55"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#8C6A32]/40 bg-[#F3EEE4] text-[#8C6A32] transition group-hover:bg-[#12262C] group-hover:text-[#C4A46A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8C6A32] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.5rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E5258]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="hartung-who" className="bg-[#E7EFEA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F6A72] uppercase">Who the work is for</p>
              <h2 id="hartung-who" className={`${display} mt-3 max-w-2xl text-[clamp(2.1rem,4.8vw,3.4rem)] leading-[0.96] tracking-[-0.04em]`}>
                Residential, condominium and commercial projects.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <Reveal className="border border-[#12262C]/10 bg-[#FBFAF5] p-6 sm:p-8">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1F6A72] uppercase">Who the agency works with</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {AUDIENCES.map((item) => (
                    <li key={item} className="border border-[#12262C]/12 bg-[#F3EEE4] px-3 py-2 text-sm font-semibold">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-[#12262C]/10 bg-[#12262C] p-6 text-[#F3EEE4] sm:p-8">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A46A] uppercase">Project types</p>
                <ul className="mt-5 space-y-3">
                  {PROJECTS.map((item) => (
                    <li key={item} className={`${display} border-b border-white/10 pb-3 text-2xl tracking-[-0.03em]`}>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="offices" aria-labelledby="hartung-offices" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C6A32] uppercase">Two offices</p>
              <h2 id="hartung-offices" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Port Clinton and Sandusky, serving Erie and Ottawa counties.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="relative h-full overflow-hidden border border-[#8C6A32]/35 bg-[#FBFAF5] p-7">
                  <div className="absolute inset-y-0 left-0 w-1.5 bg-[#8C6A32]" aria-hidden />
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8C6A32] uppercase">Main office</p>
                  <h3 className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Port Clinton</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#3E5258]">{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80}>
                <article className="h-full border border-[#12262C]/10 bg-[#12262C] p-7 text-[#F3EEE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A46A] uppercase">Second office</p>
                  <h3 className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Sandusky</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#F3EEE4]/72">Sandusky, OH</p>
                </article>
              </Reveal>
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#3E5258]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="hartung-consult" className="bg-[#E8E0D0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C6A32] uppercase">Schedule a closing</p>
              <h2 id="hartung-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Hartung Title, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E5258]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Hartung Title Agency.
                Call to schedule a closing.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#12262C] px-5 text-sm font-semibold text-[#F3EEE4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="hartung-contact" className="scroll-mt-24 border-t border-[#12262C]/10 bg-[#FBFAF5]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1F6A72] uppercase">Port Clinton, OH</p>
              <h2 id="hartung-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#3E5258]">Founder and president Edward E. Hartung.</p>
              <p className="mt-2 text-sm leading-relaxed text-[#3E5258]">Call to schedule a closing.</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold hover:text-[#8C6A32]">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#12262C] text-[#F3EEE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Hartung Title Agency</p>
            <p className="mt-2 text-sm text-[#F3EEE4]/65">Port Clinton · Sandusky · Locally owned</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EEE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Title office preview note" />
    </div>
  )
}

function DeedSealMark() {
  return (
    <svg viewBox="0 0 280 280" className="h-full w-full" fill="none" aria-hidden>
      <rect x="58" y="36" width="132" height="176" stroke="#F3EEE4" strokeWidth="1.3" opacity="0.28" />
      <path d="M78 72h92M78 96h92M78 120h64" stroke="#C4A46A" strokeWidth="1.2" opacity="0.55" />
      <circle cx="168" cy="176" r="34" stroke="#C4A46A" strokeWidth="1.4" opacity="0.7" />
      <circle cx="168" cy="176" r="22" stroke="#F3EEE4" strokeWidth="1" opacity="0.28" />
      <path d="M18 228c46-16 86-6 128 4s90 8 154-10" stroke="#1F6A72" strokeWidth="1.4" opacity="0.45" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    keys: (
      <>
        <circle cx="9" cy="12" r="3.5" />
        <path d="M12.5 12H20v3M17 12v3" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="5.5" />
        <path d="M15.5 15.5 20 20" />
      </>
    ),
    seal: (
      <>
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="3.5" />
      </>
    ),
    ledger: (
      <>
        <rect x="5" y="4" width="14" height="16" />
        <path d="M8 8h8M8 12h8M8 16h5" />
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
.hartung-page { color-scheme: light; }
.hartung-lake {
  background:
    radial-gradient(circle at 88% 8%, rgba(196,164,106,0.18), transparent 28%),
    radial-gradient(circle at 6% 88%, rgba(31,106,114,0.28), transparent 36%),
    linear-gradient(180deg, #12262C 0%, #18343C 100%);
}
.hartung-rules {
  background-image: linear-gradient(rgba(243,238,228,0.05) 1px, transparent 1px);
  background-size: 100% 28px;
}
`
