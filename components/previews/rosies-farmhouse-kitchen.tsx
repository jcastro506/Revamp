"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "rosie-page"
const HOURS_NOTE = "Call (931) 592-2530 for current hours and today's daily specials."

const THEME: ConsultTheme = {
  ink: "#2A2420",
  paper: "#EDE4D4",
  accent: "#8B4A32",
  muted: "#5A4A3C",
  surface: "#F6EFD8",
  field: "#EDE4D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "breakfast", label: "Breakfast" },
  { id: "meals", label: "Lunch & Dinner" },
  { id: "specials", label: "Daily Specials & Take-Out" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  Breakfast: {
    category: "breakfast",
    icon: "sunrise",
    note: "Breakfast at Rosie's Farmhouse Kitchen. Call for current hours.",
  },
  "Southern comfort food": {
    category: "meals",
    icon: "skillet",
    note: "Home-cooked Southern meals.",
  },
  Lunch: {
    category: "meals",
    icon: "plate",
    note: "Lunch service. Call for current hours.",
  },
  Dinner: {
    category: "meals",
    icon: "table",
    note: "Dinner service. Call for current hours.",
  },
  "Daily specials": {
    category: "specials",
    icon: "special",
    note: "Call for today's daily specials.",
  },
  "Take-out": {
    category: "specials",
    icon: "box",
    note: "Take-out from the Tracy City kitchen.",
  },
}

type IconName = "sunrise" | "skillet" | "plate" | "table" | "special" | "box"

export function RosiesFarmhouseKitchenPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("breakfast")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const tel = toTelHref(lead.phone)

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
        ...(SERVICE_META[name] ?? { category: "meals" as const, icon: "plate" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EDE4D4] text-[#2A2420] selection:bg-[#8B4A32]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8B4A32]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A2420" foreground="#EDE4D4" accent="#8B4A32" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#8B4A32]/25 bg-[#2A2420]/94 shadow-[0_12px_40px_rgba(20,14,10,0.28)] backdrop-blur-md" : "border-white/10 bg-[#2A2420]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#EDE4D4] sm:text-[1.35rem]`}>
              Rosie&apos;s Farmhouse Kitchen
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">Tracy City, TN · Family owned</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#EDE4D4]/78 lg:flex" aria-label="Preview sections">
            <a href="#kitchen" className="transition-colors hover:text-[#C4A46A]">
              The kitchen
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C4A46A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A46A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A46A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#EDE4D4] uppercase"
            >
              Note
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#8B4A32] px-3.5 text-[13px] font-semibold text-[#F6EFD8] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A2420] text-[#EDE4D4]">
          <div className="rosie-linen pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-x-0 top-0 h-1.5 bg-[#8B4A32]" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <FarmhouseMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A46A] uppercase">
              Southern comfort food · TN-56, Tracy City
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(3rem,8.5vw,5.8rem)] leading-[0.9] tracking-[-0.045em]`}>
              Rosie&apos;s Farmhouse Kitchen
              <span className="mt-2 block italic text-[#D8C4A0]">home-cooked Southern meals.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#EDE4D4]/78">
              {lead.tagline} Family owned, with daily specials. Member of the South Cumberland Chamber of Commerce.
            </p>
            <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#D8C4A0]">{HOURS_NOTE}</p>
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#8B4A32] px-6 text-base font-semibold text-[#F6EFD8]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#EDE4D4]/30 px-6 text-base font-semibold"
              >
                Preview demo form
              </button>
            </div>
          </div>
        </section>

        <section id="hours" className="scroll-mt-24 bg-[#8B4A32] text-[#F6EFD8]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F6EFD8]/80 uppercase">Hours and specials</p>
              <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{HOURS_NOTE}</p>
            </Reveal>
          </div>
        </section>

        <section id="kitchen" aria-labelledby="rosie-kitchen" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4A32] uppercase">From the kitchen</p>
              <h2 id="rosie-kitchen" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Breakfast, lunch and dinner, then daily specials and take-out.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Meal periods">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`rosie-tab-${tab.id}`}
                    aria-controls="rosie-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#2A2420] text-[#EDE4D4]" : "border border-[#2A2420]/15 bg-[#F6EFD8]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="rosie-panel"
              role="tabpanel"
              aria-labelledby={`rosie-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#2A2420]/10 bg-[#F6EFD8] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B4A32]/45"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#6B7A5A]/40 text-[#6B7A5A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4A3C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-3">
              {lead.differentiators.map((point, index) => (
                <Reveal
                  key={point}
                  delay={reduced ? 0 : index * 70}
                  as="li"
                  className="border border-[#2A2420]/10 bg-[#EDE4D4] p-5 text-sm leading-relaxed"
                >
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="rosie-consult" className="bg-[#D8CDB8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4A32] uppercase">Visit</p>
              <h2 id="rosie-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the kitchen, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4A3C]">
                This preview form does not send a request to a server. {HOURS_NOTE}
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#2A2420]/10 bg-[#F6EFD8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B4A32] uppercase">Tracy City, TN</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A4A3C]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm text-[#5A4A3C]">{HOURS_NOTE}</p>
              <a href={tel} className="mt-6 inline-flex min-h-11 items-center text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2420] text-[#EDE4D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Rosie&apos;s Farmhouse Kitchen</p>
            <p className="mt-2 text-sm text-[#EDE4D4]/65">Tracy City, TN · Family owned</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EDE4D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Kitchen visit note" />
    </div>
  )
}

function FarmhouseMark() {
  return (
    <svg viewBox="0 0 220 220" className="h-full w-full text-[#C4A46A]/40" fill="none" aria-hidden>
      <path d="M40 110 110 50l70 60" stroke="currentColor" strokeWidth="1.4" />
      <path d="M58 104v70h104v-70" stroke="currentColor" strokeWidth="1.4" />
      <path d="M96 174v-36h28v36" stroke="#8B4A32" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    sunrise: <path d="M4 16h16M7 16a5 5 0 0 1 10 0M12 6v3M6 9l2 2M18 9l-2 2" />,
    skillet: <path d="M5 13h11a4 4 0 0 0 0-8H8M16 13l4 4" />,
    plate: <path d="M5 12a7 7 0 1 0 14 0 7 7 0 0 0-14 0Zm3 0h8" />,
    table: <path d="M5 10h14M7 10v8M17 10v8M9 18h6" />,
    special: <path d="M7 6h10v12H7zM9 10h6M9 13h4" />,
    box: <path d="M5 9h14v10H5zM5 9l7-4 7 4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.rosie-page { color-scheme: light; }
.rosie-linen {
  background:
    radial-gradient(circle at 80% 16%, rgba(139,74,50,0.22), transparent 30%),
    radial-gradient(circle at 12% 80%, rgba(107,122,90,0.18), transparent 32%),
    repeating-linear-gradient(90deg, rgba(237,228,212,0.04) 0 2px, transparent 2px 8px),
    linear-gradient(180deg, #2A2420 0%, #241E1A 100%);
}
`
