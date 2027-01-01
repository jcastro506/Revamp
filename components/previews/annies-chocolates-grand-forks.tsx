"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "annies-page"
const TEL = "tel:+12182800853"

const THEME: ConsultTheme = {
  ink: "#3A1F18",
  paper: "#F6E8D8",
  accent: "#B85A4A",
  muted: "#5C4036",
  surface: "#FBF4EA",
  field: "#F6E8D8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "chocolate", label: "Chocolate & candy" },
  { id: "coffee", label: "Coffee" },
  { id: "gifts", label: "Gifts" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Handcrafted truffles": {
    category: "chocolate",
    icon: "truffle",
    note: "Handcrafted truffles from Annie's Chocolates.",
  },
  "Seasonal chocolates and candy": {
    category: "chocolate",
    icon: "seasonal",
    note: "Seasonal chocolates and candy from the Grand Forks shop.",
  },
  "Candied nuts": {
    category: "chocolate",
    icon: "nuts",
    note: "Candied nuts at Annie's Chocolates.",
  },
  Coffee: {
    category: "coffee",
    icon: "coffee",
    note: "Coffee alongside handmade chocolates.",
  },
  Gifts: {
    category: "gifts",
    icon: "gift",
    note: "Gifts from Annie's Chocolates inside Midtown District Mall.",
  },
}

type IconName = "truffle" | "seasonal" | "nuts" | "coffee" | "gift"

const HOURS_ROWS = [
  { day: "Tuesday–Friday", time: "9 a.m.–6 p.m." },
  { day: "Saturday", time: "9 a.m.–3 p.m." },
  { day: "Sunday–Monday", time: "Closed" },
] as const

export function AnniesChocolatesGrandForksPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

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
        ...(SERVICE_META[name] ?? { category: "chocolate" as const, icon: "truffle" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6E8D8] text-[#3A1F18] selection:bg-[#B85A4A]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B85A4A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3A1F18" foreground="#F6E8D8" accent="#B85A4A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#B85A4A]/25 bg-[#3A1F18]/94 shadow-[0_12px_40px_rgba(40,18,12,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#3A1F18]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F6E8D8] sm:text-[1.4rem]`}>
              Annie&apos;s Chocolates
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E2B39A] uppercase">Grand Forks · Midtown</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6E8D8]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#E2B39A]">
              The shop
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E2B39A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E2B39A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E2B39A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6E8D8] uppercase transition hover:border-[#E2B39A] hover:bg-[#E2B39A]/10 sm:px-3.5 sm:text-[12px]"
            >
              Shop note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B85A4A] px-3.5 text-[13px] font-semibold tracking-tight text-[#F6E8D8] transition hover:bg-[#C86A58] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#3A1F18] text-[#F6E8D8]">
          <div className="annies-cocoa pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-4 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <TruffleMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-24 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#E2B39A] uppercase">
                Chocolate & candy · Grand Forks, ND
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,9vw,5.9rem)] leading-[0.9] tracking-[-0.045em]`}>
                Handmade chocolates
                <span className="mt-2 block italic text-[#E2B39A]">and fresh-brewed coffee.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F6E8D8]/78">
                Annie&apos;s Chocolates is a handmade chocolate shop that opened in May 2026 inside Midtown District Mall,
                Grand Forks. Owner Annie Larson grew a home-based business with encouragement from customers.
              </p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#F6E8D8]/68">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#B85A4A] px-6 text-base font-semibold tracking-tight text-[#F6E8D8] transition hover:-translate-y-0.5 hover:bg-[#C86A58]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6E8D8]/30 px-6 text-base font-semibold tracking-tight text-[#F6E8D8] transition hover:-translate-y-0.5 hover:border-[#E2B39A] hover:text-[#E2B39A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#E2B39A]/35 bg-[#4A2A20]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B85A4A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E2B39A] uppercase">Opened May 2026</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Inside Midtown District Mall</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E8D8]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E8D8]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#E2B39A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.principal ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F6E8D8]/55 uppercase">Owner</dt>
                    <dd className="mt-1">{lead.principal}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#3A1F18] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F6E8D8]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#B85A4A] text-[#F6E8D8]">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F6E8D8]/75 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
              <ul className="mt-8 grid gap-4 sm:grid-cols-3">
                {HOURS_ROWS.map((row, index) => (
                  <Reveal key={row.day} delay={reduced ? 0 : index * 60} as="li" className="border border-[#F6E8D8]/20 bg-[#3A1F18]/25 px-5 py-4">
                    <p className="text-[11px] font-semibold tracking-[0.14em] uppercase">{row.day}</p>
                    <p className={`${display} mt-2 text-2xl leading-snug`}>{row.time}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section className="bg-[#4A2A20] text-[#F6E8D8]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-12 sm:px-8 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E2B39A] uppercase">From a home kitchen</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>
                Annie Larson grew a home-based business with encouragement from customers.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 70}>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E2B39A] uppercase">Small-batch</p>
              <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>
                Small-batch handmade chocolates, with coffee in the same shop.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="services" aria-labelledby="annies-services" className="relative scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4034] uppercase">The shop</p>
              <h2 id="annies-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Truffles, seasonal candy, candied nuts, coffee, and gifts.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4036]">
                Filter the published offerings from Annie&apos;s Chocolates in Grand Forks.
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
                    id={`annies-tab-${tab.id}`}
                    aria-controls="annies-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#3A1F18] text-[#F6E8D8]"
                        : "border border-[#3A1F18]/15 bg-[#FBF4EA] text-[#3A1F18] hover:border-[#B85A4A] hover:text-[#8A4034]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="annies-panel" role="tabpanel" aria-labelledby={`annies-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#3A1F18]/10 bg-[#FBF4EA] p-5 shadow-[0_10px_30px_rgba(58,31,24,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B85A4A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B85A4A]/40 bg-[#F6E8D8] text-[#8A4034] transition group-hover:bg-[#3A1F18] group-hover:text-[#E2B39A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C4036]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="annies-consult" className="bg-[#F6E8D8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4034] uppercase">Call the shop</p>
              <h2 id="annies-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Annie&apos;s Chocolates, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C4036]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Annie&apos;s Chocolates
                in Grand Forks.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#3A1F18]/10 bg-[#FBF4EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4034] uppercase">Grand Forks, ND</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5C4036]">Inside Midtown District Mall · {lead.serviceArea.join(" · ")}</p>
              {lead.hours ? <p className="mt-3 text-sm leading-relaxed text-[#5C4036]">{lead.hours}</p> : null}
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#3A1F18] text-[#F6E8D8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Annie&apos;s Chocolates</p>
            <p className="mt-2 text-sm text-[#F6E8D8]/65">Grand Forks, ND · Opened May 2026</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6E8D8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-36 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop note" />
    </div>
  )
}

function TruffleMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <circle cx="118" cy="108" r="62" stroke="#E2B39A" strokeWidth="1.5" opacity="0.45" />
      <circle cx="118" cy="108" r="38" stroke="#B85A4A" strokeWidth="1.2" opacity="0.4" />
      <path d="M86 150c18 22 46 22 64 0" stroke="#E2B39A" strokeWidth="1.3" opacity="0.4" />
      <path d="M70 188c28-12 52-12 80 0s52 12 80 0" stroke="#E2B39A" strokeWidth="1.2" opacity="0.28" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    truffle: (
      <>
        <circle cx="12" cy="12" r="6.5" />
        <path d="M9 12h6" />
      </>
    ),
    seasonal: <path d="M12 4v3M12 17v3M4 12h3M17 12h3M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2" />,
    nuts: <path d="M8 16c0-5 8-5 8 0-2 3-6 3-8 0ZM10 9c1-3 3-3 4 0" />,
    coffee: <path d="M7 8h8v7a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V8ZM15 10h2a2 2 0 0 1 0 4h-2M9 5c0 1 .8 1 .8 2M12 5c0 1 .8 1 .8 2" />,
    gift: <path d="M5 11h14v8H5zM5 11V8h14v3M12 8v11M9 8c0-2 3-2 3 0M15 8c0-2-3-2-3 0" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.annies-page { color-scheme: light; }
.annies-cocoa {
  background:
    radial-gradient(circle at 16% 18%, rgba(184,90,74,0.22), transparent 34%),
    radial-gradient(circle at 88% 8%, rgba(226,179,154,0.12), transparent 28%),
    repeating-linear-gradient(135deg, rgba(226,179,154,0.05) 0 1px, transparent 1px 26px),
    linear-gradient(180deg, #3A1F18 0%, #4A2A20 100%);
}
`
