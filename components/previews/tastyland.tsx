"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "tastyland-page"

const THEME: ConsultTheme = {
  ink: "#2A2118",
  paper: "#F7F0E4",
  accent: "#B4232F",
  muted: "#4A3C30",
  surface: "#FFF9F0",
  field: "#F7F0E4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "The whole stand" },
  { id: "treats", label: "Treats" },
  { id: "kitchen", label: "Kitchen" },
  { id: "orders", label: "Orders" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Soft serve ice cream": { category: "treats", icon: "cone" },
  "Low-fat lactose-free vanilla Dole Whip": { category: "treats", icon: "whip" },
  "Dog treats": { category: "treats", icon: "dog" },
  Sandwiches: { category: "kitchen", icon: "sandwich" },
  Submarines: { category: "kitchen", icon: "sub" },
  Salads: { category: "kitchen", icon: "salad" },
  "Side orders": { category: "kitchen", icon: "side" },
  "Call-in orders": { category: "orders", icon: "phone" },
}

type IconName = "cone" | "whip" | "dog" | "sandwich" | "sub" | "salad" | "side" | "phone"

export function TastylandPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("all")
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
        ...(SERVICE_META[name] ?? { category: "treats" as const, icon: "cone" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F0E4] text-[#2A2118] selection:bg-[#B4232F]/22 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B4232F]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A2118" foreground="#F7F0E4" accent="#B4232F" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#2A2118]/10 bg-[#F7F0E4]/94 shadow-[0_10px_30px_rgba(42,33,24,0.08)] backdrop-blur-md" : "border-[#2A2118]/10 bg-[#F7F0E4]"
        }`}
      >
        <div className="tastyland-awning h-2.5" aria-hidden />
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.25rem] leading-none tracking-[-0.03em]`}>Tastyland</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#B4232F] uppercase">Greensburg · Route 66</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A2118]/75 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="hover:text-[#B4232F]">
              Menu
            </a>
            <a href="#hours" className="hover:text-[#B4232F]">
              Hours
            </a>
            <a href="#contact" className="hover:text-[#B4232F]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#2A2118]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase"
            >
              Order note
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#B4232F] px-3.5 text-[13px] font-semibold text-[#F7F0E4] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="tastyland-cream pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <ConeMark />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20">
            <p className="pv-hero-in text-[11px] font-semibold tracking-[0.26em] text-[#1E4D7B] uppercase">
              Greensburg, Pennsylvania · Family drive-in since {lead.foundedYear}
            </p>
            <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(3.1rem,10vw,6.2rem)] leading-[0.88] tracking-[-0.045em]`}>
              Tastyland
              <span className="mt-2 block italic text-[#B4232F]">soft serve on Route 66.</span>
            </h1>
            <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#4A3C30]">{lead.tagline}</p>
            {lead.hours ? (
              <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-2xl border border-[#2F7A6B]/30 bg-white/70 px-4 py-3 text-sm leading-relaxed">
                {lead.hours}
              </p>
            ) : null}
            <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex min-h-14 items-center justify-center bg-[#B4232F] px-6 text-base font-semibold text-[#F7F0E4]">
                Call {lead.phone}
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex min-h-14 items-center justify-center border border-[#2A2118]/20 px-6 text-base font-semibold"
              >
                Prepare a call-in note
              </button>
            </div>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#1E4D7B] text-[#F7F0E4]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#9FCBBE] uppercase">Posted hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section className="bg-[#2F7A6B] text-[#F7F0E4]">
          <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3D7A4] uppercase">Hometown stand</p>
              <p className={`${display} mt-3 max-w-3xl text-2xl leading-snug md:text-3xl`}>
                Family drive-in since 1950, at 1476 Business Route 66.
              </p>
            </Reveal>
          </div>
        </section>

        <section id="menu" aria-labelledby="tastyland-menu" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4232F] uppercase">From the window</p>
              <h2 id="tastyland-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Soft serve, sandwiches, and call-in orders.
              </h2>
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
                    id={`tastyland-tab-${tab.id}`}
                    aria-controls="tastyland-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase ${
                      selected ? "bg-[#2A2118] text-[#F7F0E4]" : "border border-[#2A2118]/15 bg-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="tastyland-panel" role="tabpanel" aria-labelledby={`tastyland-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="h-full border border-[#2A2118]/10 bg-white p-5"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B4232F]/30 bg-[#F7F0E4] text-[#B4232F]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.3rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
            <ul className="mt-10 grid gap-3 md:grid-cols-2">
              {lead.differentiators.map((point, index) => (
                <Reveal key={point} delay={reduced ? 0 : index * 70} as="li" className="border border-[#2A2118]/10 bg-[#F7F0E4] p-5 text-sm leading-relaxed">
                  {point}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="tastyland-consult" className="bg-[#EFE2CC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4232F] uppercase">Call-in</p>
              <h2 id="tastyland-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the drive-in, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A3C30]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the drive-in
                number to speak with Tastyland directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80}>
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 bg-[#F7F0E4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B4232F] uppercase">Greensburg, PA</p>
              <h2 className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-4 text-base text-[#4A3C30]">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="border border-[#2A2118]/10 bg-[#F7F0E4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B4232F] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="border border-[#2A2118]/10 bg-[#2A2118] p-6 text-[#F7F0E4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9FCBBE] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2118] text-[#F7F0E4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Tastyland</p>
            <p className="mt-2 text-sm text-[#F7F0E4]/65">Greensburg, PA · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F0E4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Call-in note" />
    </div>
  )
}

function ConeMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#B4232F]/30" fill="none" aria-hidden>
      <path d="M120 42c28 0 46 22 46 46 0 18-10 32-24 40L120 206 98 128c-14-8-24-22-24-40 0-24 18-46 46-46Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M86 96c10 8 22 12 34 12s24-4 34-12" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="168" cy="58" r="10" stroke="#2F7A6B" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    cone: <path d="M8 10c0-3 8-3 8 0L12 20 8 10Z" />,
    whip: <path d="M7 11c2-4 8-4 10 0v2H7v-2ZM9 13v6h6v-6" />,
    dog: <path d="M6 14c0-3 3-5 6-5s6 2 6 5v3H6v-3ZM9 9V7m6 2V7" />,
    sandwich: <path d="M5 10h14v3H5zM6 13h12v4H6z" />,
    sub: <path d="M4 12h16v4H4zM7 12V9h10v3" />,
    salad: <path d="M6 14c2-6 10-6 12 0H6Zm3 0v4h6v-4" />,
    side: <path d="M7 8h10v10H7z" />,
    phone: <path d="M8 5h8v14H8zM10 16h4" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.tastyland-page { color-scheme: light; }
.tastyland-awning {
  background: repeating-linear-gradient(90deg, #B4232F 0 18px, #F7F0E4 18px 36px, #1E4D7B 36px 54px, #F7F0E4 54px 72px);
}
.tastyland-cream {
  background:
    radial-gradient(circle at 12% 18%, rgba(180,35,47,0.10), transparent 34%),
    radial-gradient(circle at 88% 8%, rgba(47,122,107,0.12), transparent 30%),
    linear-gradient(180deg, #F7F0E4 0%, #F3E6D0 100%);
}
`
