"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "rooter-page"
const TEL = "tel:+17753224124"

const THEME: ConsultTheme = {
  ink: "#1A1C1E",
  paper: "#F2EDE4",
  accent: "#D85A1A",
  muted: "#4A4E52",
  surface: "#FBF7F1",
  field: "#F2EDE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "lines", label: "Drains & cameras" },
  { id: "systems", label: "Plumbing systems" },
  { id: "urgent", label: "Emergency" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Commercial plumbing": {
    category: "systems",
    icon: "pipe",
    note: "Commercial plumbing for Sparks and Northern Nevada.",
  },
  "Drain and sewer line cleaning": {
    category: "lines",
    icon: "drain",
    note: "Drain and sewer line cleaning.",
  },
  "Water heaters": {
    category: "systems",
    icon: "heater",
    note: "Water heaters.",
  },
  "Camera inspections": {
    category: "lines",
    icon: "camera",
    note: "Camera inspections of drain and sewer lines.",
  },
  "Emergency plumbing": {
    category: "urgent",
    icon: "alert",
    note: "Emergency plumbing. Rapid Rooter is open 24 hours a day, 7 days a week, including holidays.",
  },
}

type IconName = "pipe" | "drain" | "heater" | "camera" | "alert"

export function RapidRooterSparksPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 20)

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
        ...(SERVICE_META[name] ?? { category: "systems" as const, icon: "pipe" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F2EDE4] text-[#1A1C1E] selection:bg-[#D85A1A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#D85A1A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1C1E" foreground="#F2EDE4" accent="#D85A1A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#D85A1A]/25 bg-[#1A1C1E]/94 shadow-[0_12px_40px_rgba(10,10,12,0.34)] backdrop-blur-md" : "border-white/10 bg-[#1A1C1E]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F2EDE4] sm:text-[1.35rem]`}>
              Rapid Rooter
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#F0A06A] uppercase">Sparks · Open 24/7</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F2EDE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#F0A06A]">
              Work
            </a>
            <a href="#shop" className="transition-colors hover:text-[#F0A06A]">
              The shop
            </a>
            <a href="#contact" className="transition-colors hover:text-[#F0A06A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#F0A06A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F2EDE4] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#D85A1A] px-3.5 text-[13px] font-semibold text-[#F2EDE4] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1C1E] text-[#F2EDE4]">
          <div className="rooter-steel pointer-events-none absolute inset-0" aria-hidden />
          <div className="rooter-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-8 -right-10 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <PipeMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#F0A06A] uppercase">
                Commercial plumbing & drain cleaning · Sparks, NV
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.6vw,5.8rem)] leading-[0.88] tracking-[-0.045em]`}>
                Open 24 hours,
                <span className="mt-1 block italic text-[#F0A06A]">including holidays.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F2EDE4]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#F2EDE4]/72">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#D85A1A] px-6 text-base font-semibold tracking-tight text-[#F2EDE4] transition hover:-translate-y-0.5 hover:bg-[#E56A2A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F2EDE4]/30 px-6 text-base font-semibold tracking-tight text-[#F2EDE4] transition hover:-translate-y-0.5 hover:border-[#F0A06A] hover:text-[#F0A06A]"
                >
                  Prepare a service note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#D85A1A]/40 bg-[#24272A]/86 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#D85A1A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F0A06A] uppercase">Owners</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.principal}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F2EDE4]/72">
                Owned and operated since 1996. They work in the field every day.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F2EDE4]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F2EDE4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#F0A06A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1C1E] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F2EDE4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section className="bg-[#D85A1A] text-[#F2EDE4]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F2EDE4]/80 uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="services" aria-labelledby="rooter-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D85A1A] uppercase">Published work</p>
              <h2 id="rooter-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Commercial plumbing, drains, water heaters, cameras, and emergencies.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4E52]">
                Filter the published list. Every service named here is part of Rapid Rooter&apos;s verified work.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`rooter-tab-${tab.id}`}
                    aria-controls="rooter-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1A1C1E] text-[#F2EDE4]"
                        : "border border-[#1A1C1E]/15 bg-[#FBF7F1] text-[#1A1C1E] hover:border-[#D85A1A] hover:text-[#D85A1A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="rooter-panel" role="tabpanel" aria-labelledby={`rooter-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A1C1E]/10 bg-[#FBF7F1] p-5 shadow-[0_10px_30px_rgba(26,28,30,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#D85A1A]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#D85A1A]/40 bg-[#F2EDE4] text-[#D85A1A] transition group-hover:bg-[#1A1C1E] group-hover:text-[#F0A06A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#D85A1A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4E52]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="rooter-shop" className="scroll-mt-24 bg-[#1A1C1E] text-[#F2EDE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#F0A06A] uppercase">The shop</p>
              <h2 id="rooter-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Family owned and independent since 1996.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#24272A] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>In the field</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F2EDE4]/72">
                  Larry and Kathy Ryan own and operate Rapid Rooter. They work in the field every day.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#24272A] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>24/7</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F2EDE4]/72">
                  Open 24 hours a day, 7 days a week, including holidays. 24/7 emergency service.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#24272A] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Licenses</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F2EDE4]/72">
                  Nevada State Contractors Board licenses #45669 and #45270.
                </p>
              </Reveal>
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#F2EDE4]/70">
                Guaranteed work. Serving {lead.serviceArea.join(" · ")}.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="rooter-consult" className="bg-[#E6D8C6]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D85A1A] uppercase">Call the shop</p>
              <h2 id="rooter-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Rapid Rooter, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4E52]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the shop number to speak
                with Rapid Rooter directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#1A1C1E] px-5 text-sm font-semibold text-[#F2EDE4]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1A1C1E]/20 px-5 text-sm font-semibold"
                >
                  Open service drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="rooter-contact" className="scroll-mt-24 border-t border-[#1A1C1E]/10 bg-[#FBF7F1]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D85A1A] uppercase">Sparks, NV</p>
              <h2 id="rooter-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                180 Design Place, 106.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A1C1E]/10 bg-[#F2EDE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D85A1A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A4E52]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1C1E]/10 bg-[#1A1C1E] p-6 text-[#F2EDE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F0A06A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#F0A06A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm text-[#F2EDE4]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1C1E] text-[#F2EDE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Rapid Rooter</p>
            <p className="mt-2 text-sm text-[#F2EDE4]/65">Sparks, NV · Larry and Kathy Ryan</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F2EDE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Service note" />
    </div>
  )
}

function PipeMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#F0A06A]/28" fill="none" aria-hidden>
      <path d="M70 120h180v70H140v90h160" stroke="currentColor" strokeWidth="10" />
      <circle cx="70" cy="120" r="16" stroke="currentColor" strokeWidth="2" />
      <circle cx="300" cy="280" r="16" stroke="currentColor" strokeWidth="2" />
      <path d="M250 90h80v50" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    pipe: <path d="M4 12h6l2-4 2 8 2-4h4" />,
    drain: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
    heater: (
      <>
        <rect x="7" y="4" width="10" height="16" rx="2" />
        <path d="M10 9h4M10 13h4" />
      </>
    ),
    camera: <path d="M5 8h10v8H5zM15 11l4-2v6l-4-2" />,
    alert: <path d="M12 4 21 19H3L12 4Zm0 6v4M12 16.5v.5" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.rooter-page { color-scheme: light; }
.rooter-steel {
  background:
    radial-gradient(circle at 18% 16%, rgba(216,90,26,0.24), transparent 32%),
    linear-gradient(180deg, #1A1C1E 0%, #24272A 100%);
}
.rooter-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
