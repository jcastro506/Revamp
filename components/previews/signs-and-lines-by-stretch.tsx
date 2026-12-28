"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "stretch-page"

const THEME: ConsultTheme = {
  ink: "#1C1C1A",
  paper: "#E8E4D8",
  accent: "#C4452D",
  muted: "#4A4840",
  surface: "#F4F0E6",
  field: "#E8E4D8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "architectural", label: "Architectural & Exterior Signs" },
  { id: "wraps", label: "Vehicle Wraps & Fleet Graphics" },
  { id: "install", label: "Installation & LED Retrofits" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Exterior and monument signs": {
    category: "architectural",
    icon: "monument",
    note: "Exterior and monument signs for Waukesha, Milwaukee, and Southeastern Wisconsin.",
  },
  "Window graphics": {
    category: "architectural",
    icon: "window",
    note: "Window graphics from a shop that keeps design, fabrication, and installation in-house.",
  },
  "Channel letters": {
    category: "architectural",
    icon: "letters",
    note: "Channel letters for local businesses, municipalities, and national brands.",
  },
  "Interior signs": {
    category: "architectural",
    icon: "interior",
    note: "Interior signs designed and fabricated in-house.",
  },
  Banners: {
    category: "architectural",
    icon: "banner",
    note: "Banners from Signs & Lines by Stretch in Waukesha.",
  },
  "Vehicle wraps and fleet graphics": {
    category: "wraps",
    icon: "wrap",
    note: "Vehicle wraps and fleet graphics for Southeastern Wisconsin.",
  },
  "Sign installation": {
    category: "install",
    icon: "install",
    note: "Sign installation by the same Waukesha shop that designs and fabricates the work.",
  },
  "LED sign retrofitting": {
    category: "install",
    icon: "led",
    note: "LED sign retrofitting from Signs & Lines by Stretch.",
  },
}

type IconName = "monument" | "window" | "letters" | "interior" | "banner" | "wrap" | "install" | "led"

export function SignsAndLinesByStretchPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("architectural")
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
        ...(SERVICE_META[name] ?? {
          category: "architectural" as const,
          icon: "monument" as const,
          note: name,
        }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8E4D8] text-[#1C1C1A] selection:bg-[#E09A2B]/30 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E09A2B]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C1C1A" foreground="#E8E4D8" accent="#E09A2B" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#E09A2B]/25 bg-[#1C1C1A]/94 shadow-[0_12px_40px_rgba(12,12,10,0.32)] backdrop-blur-md" : "border-white/10 bg-[#1C1C1A]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E8E4D8] sm:text-[1.3rem]`}>
              Signs & Lines
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E09A2B] uppercase">by Stretch · Waukesha</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8E4D8]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#E09A2B]">
              Work
            </a>
            <a href="#shop" className="transition-colors hover:text-[#E09A2B]">
              The shop
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E09A2B]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E09A2B]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8E4D8] uppercase transition hover:border-[#E09A2B] hover:bg-[#E09A2B]/10"
            >
              Preview form
            </button>
            <a
              href={tel}
              className="hidden min-h-11 items-center bg-[#C4452D] px-3.5 text-[13px] font-semibold text-[#F4F0E6] transition hover:bg-[#D4543A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C1C1A] text-[#E8E4D8]">
          <div className="stretch-grid pointer-events-none absolute inset-0" aria-hidden />
          <div className="absolute inset-y-0 left-0 hidden w-10 border-r border-[#E09A2B]/20 md:block" aria-hidden>
            <div className="stretch-ruler h-full" />
          </div>
          <div ref={parallaxRef} className="pointer-events-none absolute top-10 right-6 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <DraftMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20 md:pl-16">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#E09A2B] uppercase">
              Signs, vehicle wraps & graphics · Waukesha, WI · Since {lead.foundedYear}
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.9rem,8.4vw,5.8rem)] leading-[0.88] tracking-[-0.05em]`}>
              Signs & Lines
              <span className="mt-2 block italic text-[#E09A2B]">by Stretch.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#E8E4D8]/78">{lead.tagline}</p>
            {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#E8E4D8]/68">{lead.established}</p> : null}
            {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-3 max-w-xl text-sm leading-relaxed text-[#E8E4D8]/68">{lead.hours}</p> : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={tel}
                className="inline-flex min-h-14 items-center justify-center bg-[#C4452D] px-6 text-base font-semibold text-[#F4F0E6] transition hover:-translate-y-0.5 hover:bg-[#D4543A]"
              >
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#E8E4D8]/30 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#E09A2B] hover:text-[#E09A2B]"
              >
                Preview demo form
              </button>
            </div>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C1C1A]/85 px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E8E4D8]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="stretch-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4452D] uppercase">Shop work</p>
              <h2 id="stretch-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Architectural signs, fleet graphics, and installation from the Waukesha shop.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Sign shop categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`stretch-tab-${tab.id}`}
                    aria-controls="stretch-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1C1C1A] text-[#E8E4D8]" : "border border-[#1C1C1A]/15 bg-[#F4F0E6] hover:border-[#C4452D]/40"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="stretch-panel"
              role="tabpanel"
              aria-labelledby={`stretch-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C1C1A]/10 bg-[#F4F0E6] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4452D]/45"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#E09A2B]/45 text-[#C4452D]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C4452D] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label.split(" ")[0]}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4840]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="stretch-shop" className="scroll-mt-24 bg-[#1C1C1A] text-[#E8E4D8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E09A2B] uppercase">The shop</p>
              <h2 id="stretch-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Family owned in Waukesha since {lead.foundedYear}.
              </h2>
              {lead.principal ? (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E8E4D8]/72">
                  Led by {lead.principal}. Team of 20 employees. In-house design, fabrication, and installation.
                </p>
              ) : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#242422] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Since 1984</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E4D8]/72">Family owned and operated since 1984.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#242422] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>20 employees</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E4D8]/72">A team of 20 employees at the Waukesha shop.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#242422] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>In-house</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E4D8]/72">In-house design, fabrication, and installation.</p>
              </Reveal>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {lead.serviceArea.map((place, index) => (
                <Reveal key={place} delay={reduced ? 0 : index * 60} as="li" className="border border-white/10 px-4 py-3 text-sm">
                  {place}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="stretch-consult" className="bg-[#D9D2C2]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4452D] uppercase">Request</p>
              <h2 id="stretch-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4840]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the shop number to
                speak with Signs & Lines by Stretch directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="stretch-contact" className="scroll-mt-24 border-t border-[#1C1C1A]/10 bg-[#F4F0E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4452D] uppercase">Waukesha, WI</p>
              <h2 id="stretch-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Rockwood Circle.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#4A4840]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C1C1A]/10 bg-[#E8E4D8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4452D] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C1C1A]/10 bg-[#1C1C1A] p-6 text-[#E8E4D8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E09A2B] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E09A2B]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C1C1A] text-[#E8E4D8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Signs & Lines by Stretch</p>
            <p className="mt-2 text-sm text-[#E8E4D8]/65">Waukesha, WI · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8E4D8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Sign shop preview note" />
    </div>
  )
}

function DraftMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <rect x="28" y="36" width="184" height="168" stroke="#E09A2B" strokeWidth="1.2" opacity="0.45" />
      <path d="M28 68h184M60 36v168" stroke="#E8E4D8" strokeWidth="0.8" opacity="0.25" />
      <path d="M78 150h84v-28H78z" stroke="#C4452D" strokeWidth="1.4" opacity="0.7" />
      <path d="M92 122v-18h56v18" stroke="#E09A2B" strokeWidth="1.3" opacity="0.65" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    monument: <path d="M6 18h12M8 18V8h8v10M10 8V6h4v2" />,
    window: <path d="M5 6h14v12H5zM12 6v12M5 12h14" />,
    letters: <path d="M6 17V8h4l2 9M14 8h4v9h-4" />,
    interior: <path d="M5 18V7h14v11M8 18v-6h8v6" />,
    banner: <path d="M5 7h14v8H5zM5 15l2 3M19 15l-2 3" />,
    wrap: <path d="M4 14h16l-2-5H8L4 14Zm3 0v3h3v-3m7 0v3h3v-3" />,
    install: <path d="M8 18V8h8v10M12 8V5M10 12h4" />,
    led: <path d="M7 10h10v6H7zM9 16v2M15 16v2M12 7v3" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.stretch-page { color-scheme: light; }
.stretch-grid {
  background:
    radial-gradient(circle at 82% 14%, rgba(224,154,43,0.18), transparent 28%),
    radial-gradient(circle at 12% 78%, rgba(196,69,45,0.16), transparent 32%),
    linear-gradient(rgba(232,228,216,0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(232,228,216,0.05) 1px, transparent 1px),
    linear-gradient(180deg, #1C1C1A 0%, #161614 100%);
  background-size: auto, auto, 28px 28px, 28px 28px, auto;
}
.stretch-ruler {
  background-image: repeating-linear-gradient(180deg, rgba(224,154,43,0.45) 0 1px, transparent 1px 12px);
}
`
