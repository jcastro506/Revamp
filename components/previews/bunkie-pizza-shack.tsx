"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "bunkie-page"
const TEL = "tel:+13183465555"

const THEME: ConsultTheme = {
  ink: "#1C1410",
  paper: "#F3E6D0",
  accent: "#C23B22",
  muted: "#5A4338",
  surface: "#FBF3E4",
  field: "#F3E6D0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shack" },
  { id: "pizza", label: "Pizza" },
  { id: "kitchen", label: "Kitchen" },
  { id: "service", label: "Dine-in & Takeout" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Homemade pizza": {
    category: "pizza",
    icon: "pizza",
    note: "Homemade pizza made fresh at Bunkie Pizza Shack.",
  },
  "Po'boys": {
    category: "kitchen",
    icon: "poboy",
    note: "Po'boys from the Main Street kitchen in Bunkie.",
  },
  Salads: {
    category: "kitchen",
    icon: "salad",
    note: "Salads at Bunkie Pizza Shack.",
  },
  Wings: {
    category: "kitchen",
    icon: "wings",
    note: "Wings at the casual sports eatery.",
  },
  "Fried seafood": {
    category: "kitchen",
    icon: "fish",
    note: "Fried seafood at Bunkie Pizza Shack.",
  },
  Burgers: {
    category: "kitchen",
    icon: "burger",
    note: "Burgers from the Bunkie kitchen.",
  },
  "Dine-in": {
    category: "service",
    icon: "table",
    note: "Dine-in at 412 NW Main Street.",
  },
  Takeout: {
    category: "service",
    icon: "box",
    note: "Takeout from Bunkie Pizza Shack.",
  },
}

type IconName = "pizza" | "poboy" | "salad" | "wings" | "fish" | "burger" | "table" | "box"

export function BunkiePizzaShackPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "kitchen" as const, icon: "pizza" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3E6D0] text-[#1C1410] selection:bg-[#C23B22]/20 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E0A43A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C1410" foreground="#F3E6D0" accent="#C23B22" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C23B22]/25 bg-[#1C1410]/94 shadow-[0_12px_40px_rgba(28,20,16,0.3)] backdrop-blur-md" : "border-white/10 bg-[#1C1410]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F3E6D0] sm:text-[1.35rem]`}>
              Bunkie Pizza Shack
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E0A43A] uppercase">Bunkie, LA · Main Street</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3E6D0]/78 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="transition-colors hover:text-[#E0A43A]">
              Menu
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E0A43A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E0A43A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E0A43A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3E6D0] uppercase transition hover:border-[#E0A43A] hover:bg-[#E0A43A]/10"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#A8321C] px-3.5 text-[13px] font-semibold text-[#F3E6D0] transition hover:bg-[#C23B22] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C1410] text-[#F3E6D0]">
          <div className="bunkie-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="bunkie-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <PizzaMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E0A43A] uppercase">
                Pizza restaurant · Bunkie, LA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,8.5vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
                Homemade pizza made fresh.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3E6D0]/78">
                Casual restaurant and sports eatery on Main Street in Bunkie. Dine-in and takeout, daily 11 AM-10 PM.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#A8321C] px-6 text-base font-semibold text-[#F3E6D0] transition hover:-translate-y-0.5 hover:bg-[#C23B22]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3E6D0]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#E0A43A] hover:text-[#E0A43A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#E0A43A]/35 bg-[#2A1C16]/85 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C23B22]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0A43A] uppercase">Open daily</p>
              <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>11 AM-10 PM</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D0]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3E6D0]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#E0A43A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C1410] px-5 py-4 text-[12px] font-semibold tracking-[0.12em] text-[#F3E6D0]/88 uppercase sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#C23B22] text-[#F3E6D0]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3E6D0]/80 uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="menu" aria-labelledby="bunkie-menu" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E2A18] uppercase">The shack</p>
              <h2 id="bunkie-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Pizza, po&apos;boys, and the rest of the kitchen.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4338]">
                Filter the published menu. Every item listed here is taken from Bunkie Pizza Shack’s verified offerings.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`bunkie-tab-${tab.id}`}
                    aria-controls="bunkie-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1C1410] text-[#F3E6D0]"
                        : "border border-[#1C1410]/15 bg-white/70 text-[#1C1410] hover:border-[#C23B22] hover:text-[#C23B22]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="bunkie-panel"
              role="tabpanel"
              aria-labelledby={`bunkie-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="group h-full border border-[#1C1410]/10 bg-[#FBF3E4] p-5 shadow-[0_10px_30px_rgba(28,20,16,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C23B22]/60"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C23B22]/35 bg-[#F3E6D0] text-[#C23B22] transition group-hover:bg-[#1C1410] group-hover:text-[#E0A43A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C23B22] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4338]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="bunkie-place" className="bg-[#1C1410] text-[#F3E6D0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E0A43A] uppercase">On Main Street</p>
              <h2 id="bunkie-place" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                A casual sports eatery in Bunkie.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F3E6D0]/75">
                Casual restaurant and sports eatery on Main Street in Bunkie. Listed in the Bunkie Chamber of Commerce
                directory.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/10 bg-[#2A1C16] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Homemade pizza</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3E6D0]/75">Homemade pizza made fresh.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#2A1C16] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>412 NW Main Street</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3E6D0]/75">{lead.serviceArea.join(" · ")}</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="bunkie-consult" className="bg-[#E8D4B4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8E2A18] uppercase">Call the shack</p>
              <h2 id="bunkie-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Bunkie Pizza Shack, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4338]">
                This preview form does not send a request to a server. Call{" "}
                <span className="whitespace-nowrap">{lead.phone}</span> to reach Bunkie Pizza Shack directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1C1410] px-5 text-sm font-semibold text-[#F3E6D0]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="bunkie-contact" className="scroll-mt-24 border-t border-[#1C1410]/10 bg-[#FBF3E4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C23B22] uppercase">Bunkie, LA</p>
              <h2 id="bunkie-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                412 NW Main Street.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#5A4338]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C1410]/10 bg-[#F3E6D0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C23B22] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C1410]/10 bg-[#1C1410] p-6 text-[#F3E6D0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0A43A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#E0A43A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C1410] text-[#F3E6D0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Bunkie Pizza Shack</p>
            <p className="mt-2 text-sm text-[#F3E6D0]/65">Bunkie, LA · Daily 11 AM-10 PM</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3E6D0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Pizza Shack preview note" />
    </div>
  )
}

function PizzaMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#E0A43A]/40" fill="none" aria-hidden>
      <circle cx="120" cy="120" r="78" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="120" cy="120" r="58" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="98" cy="104" r="7" stroke="#C23B22" strokeWidth="1.4" />
      <circle cx="138" cy="112" r="6" stroke="#C23B22" strokeWidth="1.4" />
      <circle cx="118" cy="142" r="7" stroke="#C23B22" strokeWidth="1.4" />
      <path d="M120 42v20M120 178v20M42 120h20M178 120h20" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    pizza: (
      <>
        <path d="M12 4 20 20H4L12 4Z" />
        <circle cx="12" cy="13" r="1.2" />
      </>
    ),
    poboy: <path d="M4 12c2-4 14-4 16 0-2 4-14 4-16 0Zm3 0h10" />,
    salad: (
      <>
        <path d="M5 13c2 5 12 5 14 0" />
        <path d="M8 13c1-4 3-6 4-7 1 2 3 4 4 7" />
      </>
    ),
    wings: <path d="M5 14c4-8 10-8 14-2-3 1-5 4-5 7-4-1-7-2-9-5Z" />,
    fish: <path d="M4 12c4-5 10-5 14 0-4 5-10 5-14 0Zm14 0 3-3v6l-3-3Z" />,
    burger: (
      <>
        <path d="M5 11h14" />
        <path d="M6 11c0-4 12-4 12 0" />
        <path d="M5 14h14v2H5z" />
      </>
    ),
    table: (
      <>
        <path d="M4 10h16" />
        <path d="M7 10v8M17 10v8" />
      </>
    ),
    box: <path d="M5 9h14v10H5zM5 9l7-4 7 4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.bunkie-page { color-scheme: light; }
.bunkie-wash {
  background:
    radial-gradient(circle at 84% 12%, rgba(224,164,58,0.18), transparent 30%),
    radial-gradient(circle at 10% 86%, rgba(194,59,34,0.22), transparent 36%),
    linear-gradient(180deg, #1C1410 0%, #2A1C16 100%);
}
.bunkie-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
