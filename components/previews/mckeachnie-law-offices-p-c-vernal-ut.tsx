"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "mckeachnie-page"
const TEL = "tel:+14357894908"
const SCHEDULE = "Call to schedule a consultation"

const THEME: ConsultTheme = {
  ink: "#1A1612",
  paper: "#F3EBDD",
  accent: "#8C3A2A",
  muted: "#4A4036",
  surface: "#FBF6EE",
  field: "#F3EBDD",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All practice" },
  { id: "estates", label: "Estates" },
  { id: "land", label: "Land & water" },
  { id: "civic", label: "Business & government" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Estate planning": {
    category: "estates",
    icon: "estate",
    note: "Estate planning from McKeachnie Law Offices, P.C. in Vernal.",
  },
  Probate: {
    category: "estates",
    icon: "probate",
    note: "Probate, listed among the firm's practice areas.",
  },
  "Natural resources law": {
    category: "land",
    icon: "resource",
    note: "Natural resources law, serving Utah and Colorado.",
  },
  "Water law": {
    category: "land",
    icon: "water",
    note: "Water law from the Vernal office on West Highway 40.",
  },
  "Business law": {
    category: "civic",
    icon: "business",
    note: "Business law from McKeachnie Law Offices, P.C.",
  },
  "Government law": {
    category: "civic",
    icon: "gov",
    note: "Government law, one of the firm's verified practice areas.",
  },
}

type IconName = "estate" | "probate" | "resource" | "water" | "business" | "gov"

export function McKeachnieLawOfficesPcVernalUtPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "civic" as const, icon: "business" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EBDD] text-[#1A1612] selection:bg-[#C4A46A]/35 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A46A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <a
        href={TEL}
        className="fixed inset-x-0 bottom-0 z-50 flex min-h-16 items-center justify-between gap-4 px-5 md:hidden"
        style={{
          backgroundColor: "#1C2430",
          color: "#F3EBDD",
          boxShadow: "inset 0 3px 0 0 #C4A46A",
          paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
        }}
        aria-label={`Call ${lead.businessName} at ${lead.phone}`}
      >
        <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">Tap to call</span>
        <span className="text-lg leading-none font-semibold tracking-tight whitespace-nowrap">{lead.phone}</span>
      </a>

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A46A]/25 bg-[#1C2430]/94 shadow-[0_12px_40px_rgba(12,16,22,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1C2430]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F3EBDD] sm:text-[1.28rem]`}>
              McKeachnie Law
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">P.C. · Vernal, UT</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EBDD]/78 lg:flex" aria-label="Preview sections">
            <a href="#practice" className="transition-colors hover:text-[#C4A46A]">
              Practice
            </a>
            <a href="#attorney" className="transition-colors hover:text-[#C4A46A]">
              Attorney
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A46A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A46A]/45 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EBDD] uppercase transition hover:border-[#C4A46A] hover:bg-[#C4A46A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A46A] px-3.5 text-[13px] font-semibold tracking-tight text-[#1C2430] transition hover:bg-[#D4B67C] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C2430] text-[#F3EBDD]">
          <div className="mck-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="mck-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -right-8 bottom-0 hidden h-[26rem] w-[34rem] will-change-transform md:block"
            aria-hidden
          >
            <MesaMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-36 sm:px-8 md:grid-cols-[minmax(0,1.2fr)_minmax(16rem,0.8fr)] md:items-start md:pt-16 md:pb-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A46A] uppercase">
                Law firm · Vernal, UT · Utah and Colorado
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-2xl text-[clamp(2.7rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Estate, water, and
                <span className="mt-2 block italic text-[#E4C9A4]">government counsel in Vernal.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#F3EBDD]/78">
                McKeachnie Law Offices, P.C. practices estate planning, probate, natural resources, government, business
                and water law. Attorney Gayle F. McKeachnie has practiced law since 1970.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#C4A46A]">{SCHEDULE}.</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A46A] px-6 text-base font-semibold tracking-tight text-[#1C2430] transition hover:-translate-y-0.5 hover:bg-[#D4B67C]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EBDD]/30 px-6 text-base font-semibold tracking-tight text-[#F3EBDD] transition hover:-translate-y-0.5 hover:border-[#C4A46A] hover:text-[#C4A46A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A46A]/35 bg-[#243040]/92 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A46A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A46A] uppercase">West Highway 40</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>2575 W Hwy 40</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EBDD]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EBDD]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A46A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EBDD]/55 uppercase">Consultation</dt>
                  <dd className="mt-1 leading-relaxed">{SCHEDULE}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto mt-16 grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3 md:mt-28">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C2430] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EBDD]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="practice" aria-labelledby="mck-practice" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C3A2A] uppercase">Practice areas</p>
              <h2 id="mck-practice" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Six practice areas, from estates to water.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4036]">
                Filter the verified practice list. The firm serves Vernal, Utah and Colorado. {SCHEDULE}.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Practice categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`mck-tab-${tab.id}`}
                    aria-controls="mck-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1C2430] text-[#F3EBDD]" : "border border-[#1A1612]/15 bg-[#FBF6EE] hover:border-[#8C3A2A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="mck-panel" role="tabpanel" aria-labelledby={`mck-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A1612]/10 bg-[#FBF6EE] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4A46A]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A46A]/40 bg-[#F3EBDD] text-[#8C3A2A] transition group-hover:bg-[#1C2430] group-hover:text-[#C4A46A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4036]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="attorney" aria-labelledby="mck-attorney" className="scroll-mt-24 bg-[#1C2430] text-[#F3EBDD]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A46A] uppercase">The attorney</p>
              <h2 id="mck-attorney" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Gayle F. McKeachnie, practicing since 1970.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F3EBDD]/78">
                Gayle F. McKeachnie is the firm&apos;s attorney. He has practiced law since 1970, is a former Utah
                lieutenant governor and former state representative, and is admitted to practice before the U.S. Supreme
                Court.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/12 bg-[#243040] p-6">
                <p className={`${display} text-4xl tracking-[-0.04em] text-[#C4A46A]`}>1970</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/82">Attorney practicing since 1970.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#243040] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A46A] uppercase">Public service</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Utah</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/82">
                  Former Utah lieutenant governor and former state representative.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} className="border border-white/12 bg-[#243040] p-6">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A46A] uppercase">Admission</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>U.S. Supreme Court</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EBDD]/82">Admitted to practice before the U.S. Supreme Court.</p>
              </Reveal>
            </div>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A46A] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="mck-consult" className="bg-[#E7DCC8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C3A2A] uppercase">{SCHEDULE}</p>
              <h2 id="mck-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the Vernal office, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4036]">
                This preview form does not send a request to a server. {SCHEDULE} at {lead.phone}.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1C2430] px-5 text-sm font-semibold text-[#F3EBDD]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="mck-contact" className="scroll-mt-24 border-t border-[#1A1612]/10 bg-[#FBF6EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C3A2A] uppercase">Vernal, UT</p>
              <h2 id="mck-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4036]">{SCHEDULE}.</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold hover:text-[#8C3A2A]">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C2430] text-[#F3EBDD]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>McKeachnie Law Offices, P.C.</p>
            <p className="mt-2 text-sm text-[#F3EBDD]/65">Vernal, UT · Law firm</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EBDD]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Law office preview note" />
    </div>
  )
}

function MesaMark() {
  return (
    <svg viewBox="0 0 420 280" className="h-full w-full text-[#C4A46A]/28" fill="none" aria-hidden>
      <path d="M0 210 70 150l48 28 62-78 54 46 70-90 116 154H0Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M0 236h420" stroke="#8C3A2A" strokeWidth="1.1" opacity="0.55" />
      <path d="M188 92v28M188 78v8" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    estate: (
      <>
        <path d="M5 18V9l7-5 7 5v9" />
        <path d="M9 18v-5h6v5" />
      </>
    ),
    probate: (
      <>
        <rect x="6" y="4" width="12" height="16" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </>
    ),
    resource: (
      <>
        <path d="M4 17 12 6l8 11H4Z" />
        <path d="M12 11v3" />
      </>
    ),
    water: (
      <>
        <path d="M12 4c4 6 6 8 6 11a6 6 0 1 1-12 0c0-3 2-5 6-11Z" />
      </>
    ),
    business: (
      <>
        <rect x="4" y="8" width="16" height="11" />
        <path d="M9 8V6h6v2" />
      </>
    ),
    gov: (
      <>
        <path d="M4 10h16L12 4 4 10Z" />
        <path d="M6 10v8M12 10v8M18 10v8M4 18h16" />
      </>
    ),
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
html, body { background: #1C2430; }
.mckeachnie-page { color-scheme: light; }
.mck-wash {
  background:
    radial-gradient(circle at 82% 8%, rgba(196,164,106,0.18), transparent 32%),
    radial-gradient(circle at 12% 88%, rgba(140,58,42,0.16), transparent 36%),
    linear-gradient(180deg, #1C2430 0%, #16202A 100%);
}
.mck-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
