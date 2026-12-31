"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "katie-page"
const TEL = "tel:+12077710994"

const THEME: ConsultTheme = {
  ink: "#3A2218",
  paper: "#F7EFE4",
  accent: "#B24A4A",
  muted: "#5C463C",
  surface: "#FFF9F2",
  field: "#F7EFE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "bakery", label: "From the bakery" },
  { id: "cafe", label: "Café & takeout" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  Cakes: {
    category: "bakery",
    icon: "cake",
    note: "Cakes from Katie Made Bakery. Everything is baked from scratch.",
  },
  Pies: {
    category: "bakery",
    icon: "pie",
    note: "Pies, baked from scratch at the Munjoy Hill bakery.",
  },
  "Cookies and bars": {
    category: "bakery",
    icon: "cookie",
    note: "Cookies and bars.",
  },
  Pastries: {
    category: "bakery",
    icon: "pastry",
    note: "Pastries from the bakery case.",
  },
  Breakfast: {
    category: "cafe",
    icon: "breakfast",
    note: "Breakfast. House-roasted meats and homemade sauces are part of the kitchen.",
  },
  Lunch: {
    category: "cafe",
    icon: "lunch",
    note: "Lunch, with dine-in and takeout.",
  },
  "Coffee and tea": {
    category: "cafe",
    icon: "coffee",
    note: "Coffee and tea from the full-service coffee bar.",
  },
  Takeout: {
    category: "cafe",
    icon: "takeout",
    note: "Takeout is available alongside dine-in.",
  },
}

type IconName = "cake" | "pie" | "cookie" | "pastry" | "breakfast" | "lunch" | "coffee" | "takeout"

const WEEK = [
  { day: "Mon", open: false },
  { day: "Tue", open: false },
  { day: "Wed", open: true },
  { day: "Thu", open: true },
  { day: "Fri", open: true },
  { day: "Sat", open: true },
  { day: "Sun", open: true },
] as const

export function KatieMadeBakeryPortlandPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

  const [category, setCategory] = useState<CategoryId>("bakery")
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
        ...(SERVICE_META[name] ?? { category: "bakery" as const, icon: "cake" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7EFE4] text-[#3A2218] selection:bg-[#B24A4A]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B24A4A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3A2218" foreground="#F7EFE4" accent="#B24A4A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#B24A4A]/25 bg-[#3A2218]/94 shadow-[0_12px_40px_rgba(40,20,12,0.34)] backdrop-blur-md" : "border-white/10 bg-[#3A2218]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F7EFE4] sm:text-[1.35rem]`}>
              Katie Made Bakery
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E8B4A0] uppercase">Munjoy Hill · Portland</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F7EFE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="transition-colors hover:text-[#E8B4A0]">
              The café
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E8B4A0]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E8B4A0]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E8B4A0]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F7EFE4] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#B24A4A] px-3.5 text-[13px] font-semibold text-[#F7EFE4] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#3A2218] text-[#F7EFE4]">
          <div className="katie-oven pointer-events-none absolute inset-0" aria-hidden />
          <div className="katie-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-6 -right-8 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <CakeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E8B4A0] uppercase">
                Bakery & café · Portland, ME
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8.4vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Baked from scratch
                <span className="mt-1 block italic text-[#E8B4A0]">on Munjoy Hill.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F7EFE4]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#F7EFE4]/72">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#B24A4A] px-6 text-base font-semibold tracking-tight text-[#F7EFE4] transition hover:-translate-y-0.5 hover:bg-[#C45A5A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F7EFE4]/30 px-6 text-base font-semibold tracking-tight text-[#F7EFE4] transition hover:-translate-y-0.5 hover:border-[#E8B4A0] hover:text-[#E8B4A0]"
                >
                  Prepare a bakery note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#B24A4A]/40 bg-[#4A2E22]/86 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B24A4A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8B4A0] uppercase">Owners</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.principal}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F7EFE4]/72">
                Sisters Katie Capron, Owner/Baker, and Jennifer Capron, Owner/Chef. Family owned since 2000.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7EFE4]/55 uppercase">Bakery</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7EFE4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#E8B4A0]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#3A2218] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F7EFE4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#B24A4A] text-[#F7EFE4]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F7EFE4]/80 uppercase">Bakery hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
                <ul className="mt-6 grid grid-cols-7 gap-1.5 sm:gap-2">
                  {WEEK.map((item) => (
                    <li
                      key={item.day}
                      className={`min-h-16 border px-1 py-2 text-center text-[11px] font-semibold tracking-[0.08em] uppercase sm:text-[12px] ${
                        item.open ? "border-[#F7EFE4]/40 bg-[#3A2218]/25" : "border-[#F7EFE4]/15 bg-[#3A2218]/10 text-[#F7EFE4]/55"
                      }`}
                    >
                      <span className="block">{item.day}</span>
                      <span className="mt-1 block font-medium tracking-normal normal-case">{item.open ? "8–2" : "Closed"}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="menu" aria-labelledby="katie-menu" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B24A4A] uppercase">Published offerings</p>
              <h2 id="katie-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Cakes, pies, pastries, breakfast, lunch, coffee, and takeout.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C463C]">
                Filter the published list. These are the bakery and café offerings named for Katie Made Bakery.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Offering categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`katie-tab-${tab.id}`}
                    aria-controls="katie-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#3A2218] text-[#F7EFE4]"
                        : "border border-[#3A2218]/15 bg-[#FFF9F2] text-[#3A2218] hover:border-[#B24A4A] hover:text-[#B24A4A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="katie-panel" role="tabpanel" aria-labelledby={`katie-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#3A2218]/10 bg-[#FFF9F2] p-5 shadow-[0_10px_30px_rgba(58,34,24,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#B24A4A]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#B24A4A]/40 bg-[#F7EFE4] text-[#B24A4A] transition group-hover:bg-[#3A2218] group-hover:text-[#E8B4A0]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#B24A4A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C463C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="katie-sisters" className="bg-[#3A2218] text-[#F7EFE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8B4A0] uppercase">The bakery</p>
              <h2 id="katie-sisters" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Family owned since 2000, on Munjoy Hill.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#4A2E22] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Katie Capron</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7EFE4]/72">Owner/Baker.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#4A2E22] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Jennifer Capron</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7EFE4]/72">Owner/Chef.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#4A2E22] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Coffee bar</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7EFE4]/72">
                  Full-service coffee bar. House-roasted meats and homemade sauces. Dine-in and takeout.
                </p>
              </Reveal>
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#F7EFE4]/70">Everything baked from scratch. Serving {lead.serviceArea.join(" · ")}.</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="katie-consult" className="bg-[#EBDCC8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B24A4A] uppercase">Call the bakery</p>
              <h2 id="katie-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Katie Made Bakery, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C463C]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the bakery number to
                speak with Katie Made Bakery directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#3A2218] px-5 text-sm font-semibold text-[#F7EFE4]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#3A2218]/20 px-5 text-sm font-semibold"
                >
                  Open bakery drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="katie-contact" className="scroll-mt-24 border-t border-[#3A2218]/10 bg-[#FFF9F2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B24A4A] uppercase">Portland, ME</p>
              <h2 id="katie-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                181 Congress Street.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#3A2218]/10 bg-[#F7EFE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B24A4A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5C463C]">On Munjoy Hill in Portland</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#3A2218]/10 bg-[#3A2218] p-6 text-[#F7EFE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8B4A0] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E8B4A0]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm text-[#F7EFE4]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#3A2218] text-[#F7EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Katie Made Bakery</p>
            <p className="mt-2 text-sm text-[#F7EFE4]/65">Munjoy Hill, Portland, ME · Katie and Jennifer Capron</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7EFE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Bakery note" />
    </div>
  )
}

function CakeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E8B4A0]/28" fill="none" aria-hidden>
      <path d="M120 250h180v50H120z" stroke="currentColor" strokeWidth="2" />
      <path d="M140 210h140v40H140z" stroke="currentColor" strokeWidth="2" />
      <path d="M170 170h80v40h-80z" stroke="currentColor" strokeWidth="2" />
      <path d="M210 140v30" stroke="currentColor" strokeWidth="2" />
      <circle cx="210" cy="132" r="8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cake: <path d="M6 18h12v-6H6v6Zm2-6V9h8v3M12 6v3" />,
    pie: <path d="M4 14c2 5 14 5 16 0H4Zm8-8 8 8H4l8-8Z" />,
    cookie: <path d="M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm-2 4h.1M14 10h.1M11 14h.1" />,
    pastry: <path d="M5 16c2-8 12-8 14 0H5Zm3-6c1-3 7-3 8 0" />,
    breakfast: <path d="M6 16h12M8 16V9h8v7M10 9V7h4v2" />,
    lunch: <path d="M5 11h14v7H5zM8 11V8h8v3" />,
    coffee: <path d="M7 8h8v8a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V8Zm8 2h2a2 2 0 0 1 0 4h-2" />,
    takeout: <path d="M7 9h10l-1 10H8L7 9Zm2 0V7h6v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.katie-page { color-scheme: light; }
.katie-oven {
  background:
    radial-gradient(circle at 18% 16%, rgba(178,74,74,0.26), transparent 32%),
    linear-gradient(180deg, #3A2218 0%, #4A2E22 100%);
}
.katie-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
