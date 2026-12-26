"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "doodlums-page"

const THEME: ConsultTheme = {
  ink: "#1A1410",
  paper: "#F3E6D0",
  accent: "#C46A28",
  muted: "#5A4638",
  surface: "#FBF3E6",
  field: "#F3E6D0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "bbq", label: "Barbecue" },
  { id: "stand", label: "Fruit stand" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName }> = {
  "Southern barbecue": { category: "bbq", icon: "smoke" },
  "Dine-in": { category: "bbq", icon: "table" },
  Takeout: { category: "bbq", icon: "box" },
  "Brunch, lunch and dinner": { category: "bbq", icon: "plate" },
  "Salad bar": { category: "bbq", icon: "salad" },
  "Full bar": { category: "bbq", icon: "bar" },
  "Homemade peach and strawberry ice cream": { category: "bbq", icon: "scoop" },
  Milkshakes: { category: "bbq", icon: "shake" },
  "Open-air fresh produce market": { category: "stand", icon: "crate" },
}

type IconName = "smoke" | "table" | "box" | "plate" | "salad" | "bar" | "scoop" | "shake" | "crate"

export function DoodlumsBarbecueFruitStandPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("bbq")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)

  useEffect(() => {
    setMotionReady(!reduced)
  }, [reduced])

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
        ...(SERVICE_META[name] ?? { category: "bbq" as const, icon: "smoke" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3E6D0] text-[#1A1410] selection:bg-[#E08A3C]/30 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E08A3C]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1410" foreground="#F3E6D0" accent="#E08A3C" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#E08A3C]/25 bg-[#1A1410]/94 shadow-[0_12px_40px_rgba(16,10,6,0.32)] backdrop-blur-md" : "border-white/10 bg-[#1A1410]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3E6D0] sm:text-[1.35rem]`}>
              Doodlum&apos;s
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E08A3C] uppercase">Barbecue & Fruit Stand · Woodbury</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3E6D0]/78 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="transition-colors hover:text-[#E08A3C]">
              The house
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E08A3C]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E08A3C]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E08A3C]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3E6D0] uppercase"
            >
              Note
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#E08A3C] px-3.5 text-[13px] font-semibold text-[#1A1410] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1410] text-[#F3E6D0]">
          <div className="doodlums-smoke pointer-events-none absolute inset-0" aria-hidden />
          <div className="doodlums-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 -right-6 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <PeachSmokeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E08A3C] uppercase">
                Main Street · Woodbury, GA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,9.5vw,6.2rem)] leading-[0.88] tracking-[-0.045em]`}>
                Hickory smoke.
                <span className="mt-1 block italic text-[#F0B35A]">Orchard crates beside it.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3E6D0]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#F3E6D0]/72">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={tel}
                  className="inline-flex min-h-14 items-center justify-center bg-[#E08A3C] px-6 text-base font-semibold tracking-tight text-[#1A1410] transition hover:-translate-y-0.5 hover:bg-[#F0B35A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3E6D0]/30 px-6 text-base font-semibold tracking-tight text-[#F3E6D0] transition hover:-translate-y-0.5 hover:border-[#E08A3C] hover:text-[#E08A3C]"
                >
                  Prepare a visit note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#E08A3C]/35 bg-[#241C16]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#E08A3C]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E08A3C] uppercase">Family owned</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Dine-in barbecue, then the stand.</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D0]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D0]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={tel} className="text-lg font-semibold tracking-tight hover:text-[#E08A3C]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1410] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3E6D0]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#C46A28] text-[#F3E6D0]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E6D0]/80 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="menu" aria-labelledby="doodlums-menu" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C46A28] uppercase">Two counters, one Main Street stop</p>
              <h2 id="doodlums-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Barbecue in the dining room. Produce in the open air.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4638]">
                Switch between the smokehouse list and the fruit-stand market. Every item here is a verified offering.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Barbecue and fruit stand">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`doodlums-tab-${tab.id}`}
                    aria-controls="doodlums-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1A1410] text-[#F3E6D0]"
                        : "border border-[#1A1410]/15 bg-[#FBF3E6] text-[#1A1410] hover:border-[#E08A3C] hover:text-[#C46A28]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="doodlums-panel"
              role="tabpanel"
              aria-labelledby={`doodlums-tab-${category}`}
              className={`mt-8 grid gap-4 ${category === "stand" ? "md:grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className={`group h-full border p-5 shadow-[0_10px_30px_rgba(26,20,16,0.04)] transition duration-300 hover:-translate-y-1 ${
                    category === "stand"
                      ? "border-[#C46A28]/30 bg-[#F6D7A8] md:p-8"
                      : "border-[#1A1410]/10 bg-[#FBF3E6] hover:border-[#E08A3C]/70"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#E08A3C]/40 bg-[#F3E6D0] text-[#C46A28] transition group-hover:bg-[#1A1410] group-hover:text-[#E08A3C]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C46A28] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  {category === "stand" ? (
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5A4638]">
                      The restaurant sits with an attached open-air fresh produce market on Main Street in Woodbury.
                    </p>
                  ) : null}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="doodlums-house" className="bg-[#1A1410] text-[#F3E6D0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E08A3C] uppercase">The house</p>
              <h2 id="doodlums-house" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Brunch, lunch, dinner, and a full bar.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#241C16] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Southern barbecue</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3E6D0]/72">
                  Family owned and operated dine-in barbecue on Main Street, with takeout as well.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#241C16] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Salad bar</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3E6D0]/72">
                  A salad bar is part of the restaurant list, alongside brunch, lunch, and dinner.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#241C16] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Peach and strawberry</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3E6D0]/72">
                  Homemade peach and strawberry ice cream, plus milkshakes, close the meal.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="doodlums-consult" className="bg-[#EBD7B8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C46A28] uppercase">Visit</p>
              <h2 id="doodlums-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the restaurant, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4638]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the
                restaurant number to speak with Doodlum&apos;s Barbecue & Fruit Stand directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-12 items-center justify-center bg-[#1A1410] px-5 text-sm font-semibold text-[#F3E6D0]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-[#1A1410]/20 px-5 text-sm font-semibold">
                  Open visit drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="doodlums-contact" className="scroll-mt-24 border-t border-[#1A1410]/10 bg-[#FBF3E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C46A28] uppercase">Woodbury, GA</p>
              <h2 id="doodlums-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Find the restaurant on Main Street.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1A1410]/10 bg-[#F3E6D0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C46A28] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5A4638]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1410]/10 bg-[#1A1410] p-6 text-[#F3E6D0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E08A3C] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E08A3C]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1A1410]/10 bg-[#F3E6D0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C46A28] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all text-base underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1410] text-[#F3E6D0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Doodlum&apos;s Barbecue & Fruit Stand</p>
            <p className="mt-2 text-sm text-[#F3E6D0]/65">Woodbury, GA · Family owned and operated</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3E6D0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Visit note" />
    </div>
  )
}

function PeachSmokeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E08A3C]/28" fill="none" aria-hidden>
      <circle cx="250" cy="168" r="78" stroke="currentColor" strokeWidth="1.4" />
      <path d="M250 90c18 22 18 46 0 70" stroke="currentColor" strokeWidth="1.3" />
      <path d="M120 300c40-18 90-18 140 0" stroke="currentColor" strokeWidth="1.4" />
      <path d="M96 328h188" stroke="currentColor" strokeWidth="1.2" />
      <path d="M150 250c8-40 28-70 28-110" stroke="currentColor" strokeWidth="1.2" />
      <path d="M186 248c10-36 24-62 18-104" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    smoke: <path d="M8 18h8M9 18V11c0-3 6-3 6 0v7M10 8c0-2 4-2 4 0" />,
    table: <path d="M5 10h14M8 10v8M16 10v8M7 18h10" />,
    box: <path d="M6 9h12v9H6zM6 9l6-3 6 3" />,
    plate: <path d="M5 13c0 4 14 4 14 0M8 13c0-4 8-4 8 0" />,
    salad: <path d="M6 14c2-6 10-6 12 0H6Zm3-3c1-3 5-3 6 0" />,
    bar: <path d="M8 6h8l-1 8H9L8 6Zm1 8v4h6v-4" />,
    scoop: <path d="M8 11c0-3 8-3 8 0v2H8v-2Zm1 2 3 7 3-7" />,
    shake: <path d="M9 7h6l1 11H8L9 7Zm1-2h4" />,
    crate: <path d="M5 9h14v9H5zM5 13h14M9 9v9M15 9v9" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.doodlums-page { color-scheme: light; }
.doodlums-smoke {
  background:
    radial-gradient(circle at 18% 18%, rgba(224,138,60,0.22), transparent 32%),
    radial-gradient(circle at 82% 8%, rgba(240,179,90,0.14), transparent 28%),
    linear-gradient(180deg, #1A1410 0%, #241C16 100%);
}
.doodlums-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
