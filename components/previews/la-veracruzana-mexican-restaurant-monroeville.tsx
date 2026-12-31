"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "veracruzana-page"
const TEL = "tel:+12512271253"

const THEME: ConsultTheme = {
  ink: "#3A1C14",
  paper: "#F6E8D4",
  accent: "#B8432A",
  muted: "#5C4036",
  surface: "#FBF3E6",
  field: "#F6E8D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the kitchen" },
  { id: "kitchen", label: "Kitchen" },
  { id: "plates", label: "Plates" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Authentic Mexican food": {
    category: "kitchen",
    icon: "kitchen",
    note: "Authentic Mexican food at La Veracruzana Mexican Restaurant in Monroeville.",
  },
  Tacos: {
    category: "plates",
    icon: "taco",
    note: "Tacos at La Veracruzana Mexican Restaurant.",
  },
  Burritos: {
    category: "plates",
    icon: "burrito",
    note: "Burritos from the Monroeville kitchen.",
  },
  Enchiladas: {
    category: "plates",
    icon: "enchilada",
    note: "Enchiladas at La Veracruzana Mexican Restaurant.",
  },
  Quesadillas: {
    category: "plates",
    icon: "quesadilla",
    note: "Quesadillas from the Monroeville restaurant.",
  },
}

type IconName = "kitchen" | "taco" | "burrito" | "enchilada" | "quesadilla"

export function LaVeracruzanaMexicanRestaurantMonroevillePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "plates" as const, icon: "taco" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6E8D4] text-[#3A1C14] selection:bg-[#B8432A]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E0B15A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#3A1C14" foreground="#F6E8D4" accent="#E0B15A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-white/10 bg-[#3A1C14]/94 shadow-[0_12px_40px_rgba(40,16,12,0.28)] backdrop-blur-md" : "border-white/10 bg-[#3A1C14]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F6E8D4] sm:text-[1.3rem]`}>La Veracruzana</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E0B15A] uppercase">Mexican · Monroeville, AL</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6E8D4]/78 lg:flex" aria-label="Preview sections">
            <a href="#menu" className="transition-colors hover:text-[#E0B15A]">
              Kitchen
            </a>
            <a href="#house" className="transition-colors hover:text-[#E0B15A]">
              The house
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E0B15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E0B15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6E8D4] uppercase transition hover:border-[#E0B15A] hover:bg-[#E0B15A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#E0B15A] px-3.5 text-[13px] font-semibold tracking-tight whitespace-nowrap text-[#3A1C14] transition hover:bg-[#EBC57A] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#3A1C14] text-[#F6E8D4]">
          <div className="vera-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="vera-grain pointer-events-none absolute inset-0" aria-hidden />
          <div className="vera-stripe pointer-events-none absolute inset-y-0 left-0 w-3 bg-[#B8432A] md:w-4" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 -right-6 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <ChileMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E0B15A] uppercase">
                Mexican restaurant · Monroeville, AL · Opened 2026
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Authentic Mexican food
                <span className="mt-2 block italic text-[#E0B15A]">on Pike Street.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F6E8D4]/78">
                La Veracruzana Mexican Restaurant is locally owned by Wendy Pacheco. The restaurant serves authentic
                Mexican cuisine in Monroeville, next to Marvin&apos;s.
              </p>
              {lead.established ? (
                <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#F6E8D4]/70">{lead.established}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#E0B15A] px-6 text-base font-semibold tracking-tight text-[#3A1C14] transition hover:-translate-y-0.5 hover:bg-[#EBC57A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6E8D4]/30 px-6 text-base font-semibold tracking-tight text-[#F6E8D4] transition hover:-translate-y-0.5 hover:border-[#E0B15A] hover:text-[#E0B15A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#E0B15A]/35 bg-[#4A261C]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B8432A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0B15A] uppercase">Pike Street</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Suite 2B</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed text-[#F6E8D4]/75">{lead.address}</p> : null}
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E8D4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#E0B15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E8D4]/55 uppercase">Owner</dt>
                  <dd className="mt-1">{lead.principal}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E8D4]/55 uppercase">Nearby</dt>
                  <dd className="mt-1">Located next to Marvin&apos;s</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#3A1C14] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F6E8D4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="menu" aria-labelledby="vera-menu" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B8432A] uppercase">From the kitchen</p>
              <h2 id="vera-menu" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Tacos, burritos, enchiladas, and quesadillas.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4036]">
                The published kitchen list is authentic Mexican food, tacos, burritos, enchiladas and quesadillas.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Kitchen categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`vera-tab-${tab.id}`}
                    aria-controls="vera-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#3A1C14] text-[#F6E8D4]" : "border border-[#3A1C14]/15 bg-[#FBF3E6] hover:border-[#B8432A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="vera-panel" role="tabpanel" aria-labelledby={`vera-tab-${category}`} className="mt-8">
              <div className="border border-[#3A1C14]/12 bg-[#FBF3E6] p-5 sm:p-8">
                <p className="text-[11px] font-semibold tracking-[0.18em] text-[#B8432A] uppercase">Published list</p>
                <ul className="mt-6 divide-y divide-[#3A1C14]/10">
                  {visible.map((service, index) => (
                    <Reveal
                      key={`${category}-${service.name}`}
                      delay={reduced ? 0 : index * 60}
                      as="li"
                      className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#B8432A]/35 bg-[#F6E8D4] text-[#B8432A]">
                          <ServiceIcon name={service.icon} />
                        </span>
                        <div>
                          <h3 className={`${display} text-[1.55rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-[#5C4036]">{service.note}</p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="house" aria-labelledby="vera-house" className="scroll-mt-24 bg-[#3A1C14] text-[#F6E8D4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E0B15A] uppercase">The house</p>
              <h2 id="vera-house" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Wendy Pacheco opened the restaurant on November 23, 2026.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F6E8D4]/78">
                La Veracruzana Mexican Restaurant opened November 23, 2026 and was welcomed as a new member by the
                Monroeville/Monroe County Chamber of Commerce. The restaurant is located next to Marvin&apos;s.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/12 bg-[#4A261C] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0B15A] uppercase">Owner</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Wendy Pacheco</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6E8D4]/72">Locally owned by Wendy Pacheco.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#4A261C] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0B15A] uppercase">Opened</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>November 23, 2026</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6E8D4]/72">Established in 2026.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140} className="border border-white/12 bg-[#4A261C] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0B15A] uppercase">Chamber</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>New member</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6E8D4]/72">
                  Welcomed by the Monroeville/Monroe County Chamber of Commerce.
                </p>
              </Reveal>
            </div>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E0B15A] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="vera-consult" className="bg-[#EBD7BE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B8432A] uppercase">Call the restaurant</p>
              <h2 id="vera-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call La Veracruzana, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C4036]">
                This preview form does not send a request to a server. Call {lead.phone} to reach La Veracruzana Mexican
                Restaurant directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#3A1C14] px-5 text-sm font-semibold text-[#F6E8D4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="vera-contact" className="scroll-mt-24 border-t border-[#3A1C14]/10 bg-[#FBF3E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B8432A] uppercase">Monroeville, AL</p>
              <h2 id="vera-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address ?? lead.location}
              </h2>
              <p className="mt-4 text-base text-[#5C4036]">Located next to Marvin&apos;s.</p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#3A1C14]/10 bg-[#F6E8D4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B8432A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5C4036]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#3A1C14]/10 bg-[#3A1C14] p-6 text-[#F6E8D4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0B15A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#E0B15A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F6E8D4]/65">La Veracruzana Mexican Restaurant</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#3A1C14] text-[#F6E8D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>La Veracruzana Mexican Restaurant</p>
            <p className="mt-2 text-sm text-[#F6E8D4]/65">Monroeville, AL · Next to Marvin&apos;s</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6E8D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Restaurant preview note" />
    </div>
  )
}

function ChileMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E0B15A]/32" fill="none" aria-hidden>
      <path d="M210 70c48 36 62 118 18 230-70-28-86-128-18-230Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M210 70c14-28 42-32 50-14" stroke="currentColor" strokeWidth="1.4" />
      <path d="M168 188c28 10 56 10 84 0" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    kitchen: (
      <>
        <path d="M5 10h14v8H5z" />
        <path d="M8 10V7h8v3" />
      </>
    ),
    taco: (
      <>
        <path d="M4 16c2-8 14-8 16 0" />
        <path d="M6 16h12" />
      </>
    ),
    burrito: (
      <>
        <rect x="5" y="8" width="14" height="9" rx="4" />
        <path d="M8 12h8" />
      </>
    ),
    enchilada: (
      <>
        <path d="M5 9h14v8H5z" />
        <path d="M5 13h14" />
      </>
    ),
    quesadilla: (
      <>
        <path d="M4 16 12 6l8 10H4Z" />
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
.veracruzana-page { color-scheme: light; }
.vera-wash {
  background:
    radial-gradient(circle at 80% 10%, rgba(224,177,90,0.2), transparent 28%),
    linear-gradient(180deg, #3A1C14 0%, #2C140F 100%);
}
.vera-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
