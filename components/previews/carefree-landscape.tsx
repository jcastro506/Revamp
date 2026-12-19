"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "carefree-page"

const THEME: ConsultTheme = {
  ink: "#1A2A1C",
  paper: "#F4EFE4",
  accent: "#8A5A32",
  muted: "#3E4A3C",
  surface: "#FFFcf6",
  field: "#F4EFE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "land", label: "Land & drainage" },
  { id: "stone", label: "Stone & walls" },
  { id: "grounds", label: "Lawns & planting" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName }> = {
  "Lot clearing": { category: "land", icon: "clear" },
  Earthwork: { category: "land", icon: "earth" },
  "Gravel driveways": { category: "land", icon: "gravel" },
  Drainage: { category: "land", icon: "drain" },
  Pavers: { category: "stone", icon: "paver" },
  "Retaining walls": { category: "stone", icon: "wall" },
  "Sodding and mulching": { category: "grounds", icon: "sod" },
  "Planting trees, shrubs and flowers": { category: "grounds", icon: "plant" },
  Seeding: { category: "grounds", icon: "seed" },
  Lawns: { category: "grounds", icon: "lawn" },
}

type IconName = "clear" | "earth" | "gravel" | "drain" | "paver" | "wall" | "sod" | "plant" | "seed" | "lawn"

export function CarefreeLandscapePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 20)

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
        ...(SERVICE_META[name] ?? { category: "grounds" as const, icon: "lawn" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EFE4] text-[#1A2A1C] selection:bg-[#C9B48A]/40 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C9B48A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A2A1C" foreground="#F4EFE4" accent="#C9B48A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C9B48A]/30 bg-[#1A2A1C]/94 shadow-[0_12px_40px_rgba(16,28,18,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1A2A1C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.2rem] leading-none tracking-[-0.03em] text-[#F4EFE4] sm:text-[1.4rem]`}>
              Carefree Landscape
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C9B48A] uppercase">Huber Heights · Since 1980</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4EFE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C9B48A]">
              Work
            </a>
            <a href="#grounds" className="transition-colors hover:text-[#C9B48A]">
              Grounds
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C9B48A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C9B48A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4EFE4] uppercase transition hover:border-[#C9B48A] hover:bg-[#C9B48A]/10"
            >
              Request
            </button>
            <a
              href={tel}
              className="hidden min-h-11 items-center bg-[#C9B48A] px-3.5 text-[13px] font-semibold tracking-tight text-[#1A2A1C] transition hover:bg-[#D8C59A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A2A1C] text-[#F4EFE4]">
          <div className="carefree-leaf pointer-events-none absolute inset-0 opacity-50" aria-hidden />
          <div className="carefree-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <BotanicalMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(17rem,0.8fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C9B48A] uppercase">
                Landscaping · Huber Heights, OH
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3.2rem,10vw,6.4rem)] leading-[0.88] tracking-[-0.045em]`}>
                Carefree
                <span className="mt-1 block italic">service, since 1980.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4EFE4]/78">
                Carefree Landscape Maintenance Co. is owner-operated by {lead.principal} in Huber Heights. The published
                work covers lot clearing, earthwork, stone, lawns, planting, and drainage.
              </p>
              <div className="pv-hero-in pv-hero-in-4 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={tel}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C9B48A] px-6 text-base font-semibold tracking-tight text-[#1A2A1C] transition hover:-translate-y-0.5 hover:bg-[#D8C59A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4EFE4]/30 px-6 text-base font-semibold tracking-tight text-[#F4EFE4] transition hover:-translate-y-0.5 hover:border-[#C9B48A] hover:text-[#C9B48A]"
                >
                  Prepare a request
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-5 relative border border-[#C9B48A]/35 bg-[#223326]/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C9B48A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9B48A] uppercase">Owner-operated</p>
              <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>{lead.principal}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE4]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={tel} className="text-lg font-semibold tracking-tight hover:text-[#C9B48A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE4]/55 uppercase">Company</dt>
                  <dd className="mt-1">{lead.legalName}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A2A1C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F4EFE4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="carefree-services" className="relative">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A32] uppercase">The work</p>
              <h2 id="carefree-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Ten published landscape services.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4A3C]">
                Filter by the kind of job. Every service listed here is taken from Carefree Landscape’s published work.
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
                    id={`carefree-tab-${tab.id}`}
                    aria-controls="carefree-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1A2A1C] text-[#F4EFE4]"
                        : "border border-[#1A2A1C]/15 bg-white/70 text-[#1A2A1C] hover:border-[#C9B48A] hover:text-[#8A5A32]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="carefree-panel" role="tabpanel" aria-labelledby={`carefree-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A2A1C]/10 bg-white p-5 shadow-[0_10px_30px_rgba(26,42,28,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C9B48A]/70 hover:shadow-[0_18px_40px_rgba(26,42,28,0.1)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C9B48A]/40 bg-[#F4EFE4] text-[#8A5A32] transition group-hover:bg-[#1A2A1C] group-hover:text-[#C9B48A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5A32] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="grounds" aria-labelledby="carefree-grounds" className="bg-[#1A2A1C] text-[#F4EFE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9B48A] uppercase">From the grounds</p>
              <h2 id="carefree-grounds" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Owner-operated, with the equipment named on the site.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/10 bg-[#223326] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Bobcat skid steer</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EFE4]/72">
                  Carefree Landscape owns a Bobcat skid steer with a tree shear for light wood lot clearing and grading.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#223326] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Shangri-La Research</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EFE4]/72">
                  The company site also describes a solar thermal greenhouse and sustainable technology research through
                  Shangri-La Research.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="carefree-consult" className="bg-[#F4EFE4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A32] uppercase">Request</p>
              <h2 id="carefree-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A3C]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the main
                number to speak with Carefree Landscape directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex min-h-12 items-center justify-center bg-[#1A2A1C] px-5 text-sm font-semibold text-[#F4EFE4]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-[#1A2A1C]/20 px-5 text-sm font-semibold">
                  Open request drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="carefree-contact" className="border-t border-[#1A2A1C]/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A5A32] uppercase">Huber Heights, OH</p>
              <h2 id="carefree-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Visit, call, or write.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1A2A1C]/10 bg-[#F4EFE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5A32] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4A3C]">Huber Heights, OH</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A2A1C]/10 bg-[#1A2A1C] p-6 text-[#F4EFE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9B48A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C9B48A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1A2A1C]/10 bg-[#F4EFE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A5A32] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all text-base underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A2A1C] text-[#F4EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Carefree Landscape</p>
            <p className="mt-2 text-sm text-[#F4EFE4]/65">Huber Heights, OH · Since 1980</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EFE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Landscape request" />
    </div>
  )
}

function BotanicalMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C9B48A]/30" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="168" stroke="currentColor" strokeWidth="1" />
      <path d="M210 330C208 240 214 170 206 78" stroke="currentColor" strokeWidth="1.6" />
      <path d="M208 250C150 236 108 196 92 140" stroke="currentColor" strokeWidth="1.4" />
      <path d="M210 210C270 196 318 150 332 96" stroke="currentColor" strokeWidth="1.4" />
      <path d="M206 150C168 132 146 96 142 58" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    clear: <path d="M5 18h14M8 18V9l4-4 4 4v9" />,
    earth: <path d="M4 16c3-5 13-5 16 0M7 16v3h10v-3" />,
    gravel: (
      <>
        <circle cx="8" cy="14" r="2" />
        <circle cx="13" cy="11" r="2.2" />
        <circle cx="16" cy="16" r="1.6" />
      </>
    ),
    drain: (
      <>
        <path d="M5 8h14" />
        <path d="M8 8v8l4 3 4-3V8" />
      </>
    ),
    paver: (
      <>
        <rect x="4" y="5" width="7" height="6" />
        <rect x="13" y="5" width="7" height="6" />
        <rect x="4" y="13" width="7" height="6" />
        <rect x="13" y="13" width="7" height="6" />
      </>
    ),
    wall: <path d="M4 18h16M6 18V8h12v10M6 13h12" />,
    sod: <path d="M4 16c4-6 12-6 16 0M6 16v3h12v-3" />,
    plant: (
      <>
        <path d="M12 20V10" />
        <path d="M12 12c-4-1-6-4-6-7 4 0 6 2 6 7Z" />
        <path d="M12 11c4-1 6-4 6-7-4 0-6 2-6 7Z" />
      </>
    ),
    seed: (
      <>
        <path d="M12 19c4-5 4-10 0-14-4 4-4 9 0 14Z" />
      </>
    ),
    lawn: <path d="M4 17c2-6 4-6 6 0 2-6 4-6 6 0 2-6 4-6 4 0" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.carefree-page { color-scheme: light; }
.carefree-leaf {
  background-image:
    radial-gradient(circle at 18% 22%, rgba(201,180,138,0.12), transparent 28%),
    linear-gradient(rgba(201,180,138,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(201,180,138,0.07) 1px, transparent 1px);
  background-size: auto, 46px 46px, 46px 46px;
}
.carefree-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
