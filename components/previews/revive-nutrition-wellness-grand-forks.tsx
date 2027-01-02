"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { ExactTelStickyCall } from "@/components/previews/leads-172-175-call"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "revive-page"
const TEL = "tel:+17013304273"

const THEME: ConsultTheme = {
  ink: "#1C2B24",
  paper: "#F3EFE4",
  accent: "#C45A28",
  muted: "#4A564E",
  surface: "#FBF7EE",
  field: "#F3EFE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "drinks", label: "Shakes & teas" },
  { id: "snacks", label: "Snacks" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Protein shakes": {
    category: "drinks",
    icon: "shake",
    note: "Protein shakes at Revive Nutrition & Wellness in Grand Forks.",
  },
  Teas: {
    category: "drinks",
    icon: "tea",
    note: "Teas at Revive Nutrition & Wellness.",
  },
  "Protein snacks": {
    category: "snacks",
    icon: "snack",
    note: "Protein snacks, including grab-and-go snacks.",
  },
}

type IconName = "shake" | "tea" | "snack"

export function ReviveNutritionWellnessGrandForksPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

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
        ...(SERVICE_META[name] ?? { category: "drinks" as const, icon: "shake" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EFE4] text-[#1C2B24] selection:bg-[#E07A3D]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E07A3D]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <ExactTelStickyCall tel={TEL} phone={lead.phone} name={lead.businessName} background="#1C2B24" foreground="#F3EFE4" accent="#E07A3D" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#E07A3D]/25 bg-[#1C2B24]/94 shadow-[0_12px_40px_rgba(16,24,20,0.3)] backdrop-blur-md" : "border-white/10 bg-[#1C2B24]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F3EFE4] sm:text-[1.28rem]`}>
              Revive Nutrition
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.18em] text-[#E8B089] uppercase">
              & Wellness · Grand Forks
            </p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EFE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="transition-colors hover:text-[#E8B089]">
              The shop
            </a>
            <a href="#space" className="transition-colors hover:text-[#E8B089]">
              The space
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E8B089]">
              Visit
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E8B089]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EFE4] uppercase"
            >
              Note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#E07A3D] px-3.5 text-[13px] font-semibold tracking-tight whitespace-nowrap text-[#1C2B24] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2B24] text-[#F3EFE4]">
          <div className="revive-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="revive-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-4 -right-8 hidden h-[28rem] w-[28rem] will-change-transform md:block"
            aria-hidden
          >
            <CupMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E8B089] uppercase">
                Nutrition & protein shake shop · Grand Forks, ND
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.45rem,8.2vw,5.4rem)] leading-[0.92] tracking-[-0.045em]`}>
                Shakes, teas,
                <span className="mt-1 block italic text-[#E8B089]">and a remodeled place to sit.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EFE4]/78">
                Revive Nutrition & Wellness is a Grand Forks nutrition shop owned by Nicole Olson. The shop serves protein
                shakes, teas, and protein snacks. The remodeled space opened in March 2026.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#E07A3D] px-6 text-base font-semibold tracking-tight text-[#1C2B24] transition hover:-translate-y-0.5 hover:bg-[#EA8C52]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EFE4]/30 px-6 text-base font-semibold tracking-tight text-[#F3EFE4] transition hover:-translate-y-0.5 hover:border-[#E8B089] hover:text-[#E8B089]"
                >
                  Prepare a shop note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#E07A3D]/40 bg-[#24362C]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#E07A3D]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8B089] uppercase">Owner</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.principal}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EFE4]/55 uppercase">Shop</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EFE4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#E8B089]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EFE4]/55 uppercase">Opened</dt>
                  <dd className="mt-1 leading-relaxed">Remodeled space opened in March 2026</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C2B24] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EFE4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="menu" aria-labelledby="revive-menu" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A22] uppercase">What the shop serves</p>
              <h2 id="revive-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Protein shakes, teas, and protein snacks.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A564E]">
                The shop combines protein shakes, teas, and grab-and-go snacks.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`revive-tab-${tab.id}`}
                    aria-controls="revive-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1C2B24] text-[#F3EFE4]"
                        : "border border-[#1C2B24]/15 bg-[#FBF7EE] text-[#1C2B24] hover:border-[#E07A3D] hover:text-[#8A4A22]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="revive-panel" role="tabpanel" aria-labelledby={`revive-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C2B24]/10 bg-[#FBF7EE] p-5 shadow-[0_10px_30px_rgba(28,43,36,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#E07A3D]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#E07A3D]/40 bg-[#F3EFE4] text-[#8A4A22] transition group-hover:bg-[#1C2B24] group-hover:text-[#E8B089]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A4A22] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A564E]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="space" aria-labelledby="revive-space" className="scroll-mt-24 bg-[#1C2B24] text-[#F3EFE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8B089] uppercase">The remodeled shop</p>
              <h2 id="revive-space" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                A comfortable place to study or chat.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#24362C] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>March 2026</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EFE4]/72">Grand opening of the remodeled space in March 2026.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/10 bg-[#24362C] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Nicole Olson</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EFE4]/72">Owner of Revive Nutrition & Wellness in Grand Forks.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} className="border border-white/10 bg-[#24362C] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>2026</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EFE4]/72">Joined the chamber in 2026.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="revive-consult" className="bg-[#E7E0D0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A22] uppercase">Call the shop</p>
              <h2 id="revive-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Revive Nutrition & Wellness, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A564E]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the shop number to
                speak with Revive Nutrition & Wellness directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#1C2B24] px-5 text-sm font-semibold text-[#F3EFE4]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1C2B24]/20 px-5 text-sm font-semibold"
                >
                  Open shop drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="revive-contact" className="scroll-mt-24 border-t border-[#1C2B24]/10 bg-[#FBF7EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A4A22] uppercase">Grand Forks, ND</p>
              <h2 id="revive-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                2424 32nd Ave S, Suite 100.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C2B24]/10 bg-[#F3EFE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A4A22] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A564E]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C2B24]/10 bg-[#1C2B24] p-6 text-[#F3EFE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8B089] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E8B089]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2B24] text-[#F3EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Revive Nutrition & Wellness</p>
            <p className="mt-2 text-sm text-[#F3EFE4]/65">Nicole Olson · Grand Forks, ND</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EFE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop note" />
    </div>
  )
}

function CupMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E8B089]/28" fill="none" aria-hidden>
      <path d="M140 150h120v130c0 28-24 50-60 50s-60-22-60-50V150Z" stroke="currentColor" strokeWidth="2" />
      <path d="M260 176h28c16 0 28 14 28 32s-12 32-28 32h-28" stroke="currentColor" strokeWidth="1.6" />
      <path d="M168 118c8-18 20-18 28 0M204 112c8-18 20-18 28 0" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    shake: <path d="M9 4h6l1 4H8l1-4Zm-1 4h8v10a4 4 0 0 1-8 0V8Z" />,
    tea: <path d="M7 9h9v8a4 4 0 0 1-8 0V9Zm9 2h2a2 2 0 0 1 0 4h-2M8 6c1-2 3-2 4 0" />,
    snack: <path d="M6 10h12v8H6zM8 10V8h8v2M9 14h6" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.revive-page { color-scheme: light; }
.revive-wash {
  background:
    radial-gradient(circle at 18% 16%, rgba(224,122,61,0.22), transparent 32%),
    radial-gradient(circle at 86% 80%, rgba(123,160,91,0.18), transparent 30%),
    linear-gradient(180deg, #1C2B24 0%, #24362C 100%);
}
.revive-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
