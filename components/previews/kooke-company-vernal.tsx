"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "kooke-page"
const TEL = "tel:+14357811987"

const THEME: ConsultTheme = {
  ink: "#3B2416",
  paper: "#F7EBD6",
  accent: "#C9922A",
  muted: "#5A4334",
  surface: "#FFF8EC",
  field: "#F7EBD6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "cookies", label: "Cookies" },
  { id: "orders", label: "Delivery & catering" },
  { id: "honey", label: "Local honey" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Fresh cookies": {
    category: "cookies",
    icon: "cookie",
    note: "Fresh cookies from Kookē Company in Vernal.",
  },
  "Hot cookie delivery": {
    category: "orders",
    icon: "hot",
    note: "Hot cookie delivery in Vernal and Roosevelt.",
  },
  "Cookie preorders": {
    category: "orders",
    icon: "preorder",
    note: "Cookie preorders from the Vernal shop.",
  },
  Catering: {
    category: "orders",
    icon: "cater",
    note: "Catering from Kookē Company.",
  },
  "Local honey": {
    category: "honey",
    icon: "honey",
    note: "Local honey at Kookē Company.",
  },
}

type IconName = "cookie" | "hot" | "preorder" | "cater" | "honey"

const HOURS_ROWS = [
  { day: "Monday–Saturday", time: "11 AM–8 PM" },
  { day: "Sunday", time: "Closed" },
] as const

export function KookeCompanyVernalPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "cookies" as const, icon: "cookie" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7EBD6] text-[#3B2416] selection:bg-[#C9922A]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C9922A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3B2416" foreground="#F7EBD6" accent="#C9922A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#C9922A]/25 bg-[#3B2416]/94 shadow-[0_12px_40px_rgba(40,22,12,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#3B2416]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F7EBD6] sm:text-[1.4rem]`}>
              <KookeMark />
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C9922A] uppercase">Company · Vernal</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F7EBD6]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C9922A]">
              The shop
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C9922A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C9922A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C9922A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F7EBD6] uppercase transition hover:border-[#C9922A] hover:bg-[#C9922A]/10 sm:px-3.5 sm:text-[12px]"
            >
              Order note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C9922A] px-3.5 text-[13px] font-semibold tracking-tight text-[#3B2416] transition hover:bg-[#D9A43A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#3B2416] text-[#F7EBD6]">
          <div className="kooke-sugar pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-6 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <CookieMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-28 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#C9922A] uppercase">
                Cookie shop & delivery · Vernal, UT
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,9vw,6rem)] leading-[0.88] tracking-[-0.045em]`}>
                <KookeMark /> Company
                <span className="mt-2 block italic text-[#F0D39A]">Hot cookies, delivered.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F7EBD6]/78">{lead.tagline}</p>
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#F7EBD6]/68">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C9922A] px-6 text-base font-semibold tracking-tight text-[#3B2416] transition hover:-translate-y-0.5 hover:bg-[#D9A43A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F7EBD6]/30 px-6 text-base font-semibold tracking-tight text-[#F7EBD6] transition hover:-translate-y-0.5 hover:border-[#C9922A] hover:text-[#C9922A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C9922A]/35 bg-[#4A2E1C]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C9922A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9922A] uppercase">Vernal Area Chamber</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Vernal Area Chamber member</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7EBD6]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7EBD6]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#C9922A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F7EBD6]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#3B2416] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F7EBD6]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#C9922A] text-[#3B2416]">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#3B2416]/70 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                {HOURS_ROWS.map((row, index) => (
                  <Reveal key={row.day} delay={reduced ? 0 : index * 60} as="li" className="border border-[#3B2416]/15 bg-[#F7EBD6]/40 px-5 py-4">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase">{row.day}</p>
                    <p className={`${display} mt-2 text-2xl leading-snug`}>{row.time}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="bg-[#4A2E1C] text-[#F7EBD6]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9922A] uppercase">Hot cookie delivery</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>Hot cookie delivery in Vernal and Roosevelt.</p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9922A] uppercase">Local honey</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>Local honey alongside fresh cookies.</p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="kooke-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C5A22] uppercase">The shop</p>
              <h2 id="kooke-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Fresh cookies, preorders, catering, and local honey.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4334]">
                Filter the published offerings from <KookeMark /> Company in Vernal.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop offerings">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`kooke-tab-${tab.id}`}
                    aria-controls="kooke-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#3B2416] text-[#F7EBD6]"
                        : "border border-[#3B2416]/15 bg-[#FFF8EC] text-[#3B2416] hover:border-[#C9922A] hover:text-[#8C5A22]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="kooke-panel" role="tabpanel" aria-labelledby={`kooke-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#3B2416]/10 bg-[#FFF8EC] p-5 shadow-[0_10px_30px_rgba(59,36,22,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C9922A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C9922A]/40 bg-[#F7EBD6] text-[#8C5A22] transition group-hover:bg-[#3B2416] group-hover:text-[#C9922A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4334]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="kooke-area" className="bg-[#EFE0C4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C5A22] uppercase">Service area</p>
              <h2 id="kooke-area" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Vernal and Roosevelt.
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {lead.serviceArea.map((area, index) => (
                <Reveal key={area} delay={reduced ? 0 : index * 70} as="li" className="border border-[#3B2416]/10 bg-[#FFF8EC] p-6">
                  <p className={`${display} text-3xl tracking-[-0.03em]`}>{area}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="kooke-consult" className="bg-[#F7EBD6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C5A22] uppercase">Call the shop</p>
              <h2 id="kooke-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call <KookeMark /> Company, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4334]">
                This preview form does not send a request to a server. Call {lead.phone} to reach <KookeMark /> Company in Vernal.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#3B2416]/10 bg-[#FFF8EC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C5A22] uppercase">Vernal, UT</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A4334]">{lead.serviceArea.join(" · ")}</p>
              {lead.hours ? <p className="mt-3 text-sm leading-relaxed text-[#5A4334]">{lead.hours}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#3B2416] text-[#F7EBD6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>
              <KookeMark /> Company
            </p>
            <p className="mt-2 text-sm text-[#F7EBD6]/65">Vernal, UT · Vernal Area Chamber member</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7EBD6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Cookie shop note" />
    </div>
  )
}

function KookeMark() {
  return (
    <span className="kooke-word">
      <span className="sr-only">Kookē</span>
      <span aria-hidden="true">
        Kook<span className="kooke-e">e</span>
      </span>
    </span>
  )
}

function CookieMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="118" cy="112" r="70" stroke="#C9922A" strokeWidth="1.6" opacity="0.45" />
      <circle cx="118" cy="112" r="46" stroke="#F0D39A" strokeWidth="1.2" opacity="0.28" />
      <circle cx="96" cy="96" r="5" fill="#C9922A" opacity="0.4" />
      <circle cx="132" cy="104" r="4" fill="#C9922A" opacity="0.35" />
      <circle cx="110" cy="132" r="4.5" fill="#C9922A" opacity="0.38" />
      <circle cx="140" cy="128" r="3.5" fill="#C9922A" opacity="0.3" />
      <path d="M48 196c28-14 52-14 80 0s52 14 80 0" stroke="#C9922A" strokeWidth="1.3" opacity="0.35" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cookie: (
      <>
        <circle cx="12" cy="12" r="7" />
        <circle cx="10" cy="10" r="0.8" fill="currentColor" />
        <circle cx="14" cy="11" r="0.8" fill="currentColor" />
        <circle cx="12" cy="14.5" r="0.8" fill="currentColor" />
      </>
    ),
    hot: <path d="M8 14c0 3 8 3 8 0V9H8v5ZM10 6c0 1.5 1 1.5 1 3M13 6c0 1.5 1 1.5 1 3" />,
    preorder: <path d="M7 5h10v14H7zM9 9h6M9 12h4" />,
    cater: <path d="M5 16h14M7 16V9h10v7M9 9V7h6v2" />,
    honey: <path d="M9 5h6l2 4v9H7V9l2-4ZM9 12h6" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.kooke-page { color-scheme: light; }
.kooke-word { white-space: nowrap; }
.kooke-e {
  position: relative;
  display: inline-block;
}
.kooke-e::after {
  content: "";
  position: absolute;
  left: 0.1em;
  right: 0.08em;
  top: 0.06em;
  height: 0.065em;
  background: currentColor;
  border-radius: 1px;
}
.kooke-sugar {
  background:
    radial-gradient(circle at 18% 16%, rgba(201,146,42,0.2), transparent 32%),
    radial-gradient(circle at 86% 10%, rgba(247,235,214,0.08), transparent 28%),
    repeating-linear-gradient(90deg, rgba(201,146,42,0.05) 0 1px, transparent 1px 28px),
    linear-gradient(180deg, #3B2416 0%, #4A2E1C 100%);
}
`
