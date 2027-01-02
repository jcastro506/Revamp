"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "s222-page"
const TEL = "tel:+12187730009"

const THEME: ConsultTheme = {
  ink: "#1A1416",
  paper: "#F7F1EA",
  accent: "#8B3A4A",
  muted: "#5A4A4C",
  surface: "#FFF9F4",
  field: "#F7F1EA",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All services" },
  { id: "hair", label: "Hair" },
  { id: "lash", label: "Lashes" },
  { id: "skin", label: "Waxing & facials" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  Haircuts: {
    category: "hair",
    icon: "cut",
    note: "Haircuts at Salon 222 in East Grand Forks.",
  },
  "Hair color": {
    category: "hair",
    icon: "color",
    note: "Hair color at the owner-operated salon on 4th St NW.",
  },
  "Eyelash extensions": {
    category: "lash",
    icon: "lash",
    note: "Eyelash extensions at Salon 222.",
  },
  "Facial and body waxing": {
    category: "skin",
    icon: "wax",
    note: "Facial and body waxing at Salon 222.",
  },
  Facials: {
    category: "skin",
    icon: "facial",
    note: "Facials at the East Grand Forks salon.",
  },
}

type IconName = "cut" | "color" | "lash" | "wax" | "facial"

export function Salon222EastGrandForksPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 10)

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
        ...(SERVICE_META[name] ?? { category: "hair" as const, icon: "cut" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F1EA] text-[#1A1416] selection:bg-[#C4787A]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8B3A4A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1416" foreground="#F7F1EA" accent="#C4787A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#1A1416]/10 bg-[#F7F1EA]/94 shadow-[0_12px_40px_rgba(26,20,22,0.08)] backdrop-blur-md" : "border-[#1A1416]/8 bg-[#F7F1EA]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] sm:text-[1.4rem]`}>Salon 222</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.22em] text-[#8B3A4A] uppercase">East Grand Forks · Owner-operated</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1A1416]/75 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="transition-colors hover:text-[#8B3A4A]">
              Services
            </a>
            <a href="#salon" className="transition-colors hover:text-[#8B3A4A]">
              The salon
            </a>
            <a href="#book" className="transition-colors hover:text-[#8B3A4A]">
              Book
            </a>
            <a href="#contact" className="transition-colors hover:text-[#8B3A4A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#1A1416]/18 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#8B3A4A]"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#1A1416] px-3.5 text-[13px] font-semibold tracking-tight text-[#F7F1EA] transition hover:bg-[#2C2226] sm:inline-flex"
            >
              Call to book
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1416] text-[#F7F1EA]">
          <div className="s222-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="s222-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-6 right-0 hidden will-change-transform md:block"
            aria-hidden
          >
            <p className={`${display} pr-6 text-[14rem] leading-none tracking-[-0.08em] text-white/[0.06]`}>222</p>
          </div>

          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-24 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4787A] uppercase">
                Hair salon · East Grand Forks, MN
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.9rem,8.4vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Hair, lashes,
                <span className="mt-2 block italic text-[#E8C4C6]">waxing and facials.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F7F1EA]/78">
                Salon 222 is a full-service salon owned and operated by Marquita Pokrzywinski at 222 4th St NW. Haircuts,
                color, eyelash extensions, waxing and facials are offered in one salon.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4787A] px-6 text-base font-semibold tracking-tight text-[#1A1416] transition hover:-translate-y-0.5 hover:bg-[#D48A8C]"
                >
                  Call to book
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F7F1EA]/30 px-6 text-base font-semibold tracking-tight text-[#F7F1EA] transition hover:-translate-y-0.5 hover:border-[#C4787A] hover:text-[#C4787A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>

            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4787A]/35 bg-[#2C2226]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4787A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4787A] uppercase">4th St NW</p>
              <p className={`${display} mt-3 text-[4.4rem] leading-none tracking-[-0.06em]`}>222</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7F1EA]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7F1EA]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4787A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7F1EA]/55 uppercase">Booking</dt>
                  <dd className="mt-1 leading-relaxed">Call to book. Online booking through Vagaro.</dd>
                </div>
              </dl>
            </aside>
          </div>

          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1416] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F7F1EA]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="menu" aria-labelledby="s222-menu" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B3A4A] uppercase">Salon services</p>
              <h2 id="s222-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Hair, eyelash, waxing and facial services in one salon.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4A4C]">
                Filter the verified list. Call to book a visit at Salon 222 in East Grand Forks.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Salon service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`s222-tab-${tab.id}`}
                    aria-controls="s222-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1A1416] text-[#F7F1EA]" : "border border-[#1A1416]/15 bg-[#FFF9F4] hover:border-[#8B3A4A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="s222-panel" role="tabpanel" aria-labelledby={`s222-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A1416]/10 bg-[#FFF9F4] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4787A]/60"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4787A]/35 bg-[#F7F1EA] text-[#8B3A4A] transition group-hover:bg-[#1A1416] group-hover:text-[#C4787A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4A4C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="salon" aria-labelledby="s222-salon" className="scroll-mt-24 bg-[#1A1416] text-[#F7F1EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4787A] uppercase">Owner-operated</p>
              <h2 id="s222-salon" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Marquita Pokrzywinski owns and operates Salon 222.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F7F1EA]/78">
                The salon serves East Grand Forks with haircuts, hair color, eyelash extensions, facial and body waxing,
                and facials. Online booking is available through Vagaro. Call to book.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/12 bg-[#2C2226] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4787A] uppercase">Owner</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Marquita Pokrzywinski</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F1EA]/78">Owner-operated salon in East Grand Forks.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#2C2226] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4787A] uppercase">How to book</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Call to book</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F1EA]/78">
                  Online booking through Vagaro. Call {lead.phone} to reach Salon 222.
                </p>
                <a href={TEL} className="mt-5 inline-flex min-h-12 items-center bg-[#C4787A] px-5 text-sm font-semibold text-[#1A1416]">
                  Call to book
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="book" aria-labelledby="s222-book" className="scroll-mt-24 bg-[#EBD9D4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B3A4A] uppercase">Visit</p>
              <h2 id="s222-book" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                222 4th St NW, East Grand Forks.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5A4A4C]">
                Call to book. Online booking through Vagaro. Salon 222 serves East Grand Forks, MN.
              </p>
            </Reveal>
            <Reveal className="mt-8">
              <a
                href={TEL}
                className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#1A1416] px-6 text-base font-semibold text-[#F7F1EA] transition hover:bg-[#2C2226]"
              >
                Call to book · {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="s222-consult" className="bg-[#F7F1EA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B3A4A] uppercase">Call the salon</p>
              <h2 id="s222-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call to book, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4A4C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Salon 222 directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1A1416] px-5 text-sm font-semibold text-[#F7F1EA]">
                Call to book
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="s222-contact" className="scroll-mt-24 border-t border-[#1A1416]/10 bg-[#FFF9F4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B3A4A] uppercase">East Grand Forks, MN</p>
              <h2 id="s222-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                222 4th St NW.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A1416]/10 bg-[#F7F1EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B3A4A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5A4A4C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1416]/10 bg-[#1A1416] p-6 text-[#F7F1EA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4787A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4787A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm leading-relaxed text-[#F7F1EA]/70">Call to book. Online booking through Vagaro.</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1416] text-[#F7F1EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Salon 222</p>
            <p className="mt-2 text-sm text-[#F7F1EA]/65">East Grand Forks, MN · Owner-operated</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F1EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Salon preview note" />
    </div>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cut: (
      <>
        <circle cx="7" cy="7" r="2.4" />
        <circle cx="7" cy="17" r="2.4" />
        <path d="M9 8.5 20 18M9 15.5 20 6" />
      </>
    ),
    color: (
      <>
        <path d="M12 4c3.4 4.6 6 7.2 6 10.2A6 6 0 1 1 6 14.2C6 11.2 8.6 8.6 12 4Z" />
      </>
    ),
    lash: (
      <>
        <path d="M4 14c2.4-4 5.2-6 8-6s5.6 2 8 6" />
        <path d="M7 13.2 6 9M12 12V8M17 13.2 18 9" />
      </>
    ),
    wax: (
      <>
        <rect x="7" y="4" width="10" height="16" rx="2" />
        <path d="M10 8h4M10 12h4" />
      </>
    ),
    facial: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M9 11.5c.4.8 1.2 1.3 3 1.3s2.6-.5 3-1.3" />
        <path d="M9.2 9.2h.01M14.8 9.2h.01" />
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
.s222-page { color-scheme: light; }
.s222-wash {
  background:
    radial-gradient(circle at 80% 16%, rgba(196,120,122,0.28), transparent 30%),
    radial-gradient(circle at 18% 84%, rgba(232,196,198,0.12), transparent 32%),
    linear-gradient(180deg, #1A1416 0%, #140F11 100%);
}
.s222-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
