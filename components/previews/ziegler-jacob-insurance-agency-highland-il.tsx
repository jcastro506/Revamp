"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "ziegler-page"
const TEL = "tel:+16186542306"

const THEME: ConsultTheme = {
  ink: "#2A1C14",
  paper: "#F6EFE4",
  accent: "#8A3B2A",
  muted: "#5A463C",
  surface: "#FBF6EE",
  field: "#F6EFE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All coverage" },
  { id: "personal", label: "Personal" },
  { id: "property", label: "Home, farm & business" },
  { id: "health", label: "Life & health" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Auto insurance": {
    category: "personal",
    icon: "auto",
    note: "Auto insurance from the independent agency in downtown Highland.",
  },
  "Home insurance": {
    category: "property",
    icon: "home",
    note: "Home insurance from Ziegler Jacob Insurance Agency.",
  },
  "Business insurance": {
    category: "property",
    icon: "business",
    note: "Business insurance. The agency writes personal and commercial insurance.",
  },
  "Farm insurance": {
    category: "property",
    icon: "farm",
    note: "Farm insurance from the downtown Highland office.",
  },
  "Life insurance": {
    category: "health",
    icon: "life",
    note: "Life insurance from Ziegler Jacob Insurance Agency.",
  },
  "Health insurance": {
    category: "health",
    icon: "health",
    note: "Health insurance from the independent Highland agency.",
  },
  "Medicare supplement insurance": {
    category: "health",
    icon: "medicare",
    note: "Medicare supplement insurance, listed among the agency's coverage lines.",
  },
}

type IconName = "auto" | "home" | "business" | "farm" | "life" | "health" | "medicare"

export function ZieglerJacobInsuranceAgencyHighlandIlPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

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
        ...(SERVICE_META[name] ?? { category: "personal" as const, icon: "auto" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)
  const hours = lead.hours ?? "Monday-Friday 9:00 AM-5:00 PM; closed 12:00-1:00 PM for lunch"

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6EFE4] text-[#2A1C14] selection:bg-[#8A3B2A]/22 ${reduced ? "" : "pv-on"}`}>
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
          backgroundColor: "#2A1C14",
          color: "#F6EFE4",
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
          scrolled ? "border-[#2A1C14]/10 bg-[#F6EFE4]/94 shadow-[0_12px_40px_rgba(42,28,20,0.1)] backdrop-blur-md" : "border-[#2A1C14]/10 bg-[#F6EFE4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] sm:text-[1.28rem]`}>
              Ziegler Jacob
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#8A3B2A] uppercase">Insurance · Highland, IL</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2A1C14]/75 lg:flex" aria-label="Preview sections">
            <a href="#coverage" className="transition-colors hover:text-[#8A3B2A]">
              Coverage
            </a>
            <a href="#agency" className="transition-colors hover:text-[#8A3B2A]">
              The agency
            </a>
            <a href="#contact" className="transition-colors hover:text-[#8A3B2A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#2A1C14]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#8A3B2A]"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#2A1C14] px-3.5 text-[13px] font-semibold text-[#F6EFE4] transition hover:bg-[#3A281C] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="ziegler-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="ziegler-brick pointer-events-none absolute inset-0 opacity-35" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-10 right-6 hidden h-72 w-72 will-change-transform md:block"
            aria-hidden
          >
            <StorefrontMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-36 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-start md:pt-16 md:pb-28">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.22em] text-[#8A3B2A] uppercase">
                Insurance agency · Downtown Highland, IL
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.7rem,8vw,5.3rem)] leading-[0.9] tracking-[-0.045em]`}>
                Independent coverage
                <span className="mt-2 block italic text-[#8A3B2A]">on Walnut Street.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#5A463C]">
                Ziegler Jacob Insurance Agency is an independent agency in downtown Highland representing more than a
                dozen insurance companies. Agents David Ziegler and Michael Ziegler write personal and commercial
                insurance.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#2A1C14] px-6 text-base font-semibold text-[#F6EFE4] transition hover:-translate-y-0.5 hover:bg-[#3A281C]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#2A1C14]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#8A3B2A] hover:text-[#8A3B2A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 relative border border-[#8A3B2A]/30 bg-[#FBF6EE]/94 p-6 shadow-[0_20px_50px_rgba(42,28,20,0.08)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A46A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#8A3B2A] uppercase">Downtown office</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>401 Walnut</p>
              <p className="mt-2 text-sm leading-relaxed text-[#5A463C]">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#5A463C] uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#8A3B2A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#5A463C] uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">{hours}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#5A463C] uppercase">Agents</dt>
                  <dd className="mt-1">David Ziegler and Michael Ziegler</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section id="coverage" aria-labelledby="ziegler-coverage" className="scroll-mt-24 bg-[#2A1C14] text-[#F6EFE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A46A] uppercase">Coverage lines</p>
              <h2 id="ziegler-coverage" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Personal and commercial insurance from one local office.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F6EFE4]/75">
                Call the downtown Highland office to discuss coverage.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Insurance coverage categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`ziegler-tab-${tab.id}`}
                    aria-controls="ziegler-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#C4A46A] text-[#2A1C14]" : "border border-[#F6EFE4]/25 text-[#F6EFE4] hover:border-[#C4A46A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="ziegler-panel" role="tabpanel" aria-labelledby={`ziegler-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#F6EFE4]/12 bg-[#3A281C] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4A46A]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4A46A]/40 text-[#C4A46A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F6EFE4]/75">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="agency" aria-labelledby="ziegler-agency" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3B2A] uppercase">The agency</p>
              <h2 id="ziegler-agency" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                A local downtown Highland office, representing more than a dozen companies.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5A463C]">
                Agents David Ziegler and Michael Ziegler serve Highland from 401 Walnut. Hours are Monday through Friday,
                9:00 AM to 5:00 PM, closed 12:00 to 1:00 PM for lunch.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {lead.differentiators.map((item, index) => (
                <Reveal key={item} delay={reduced ? 0 : index * 80} className="h-full border border-[#2A1C14]/10 bg-[#FBF6EE] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8A3B2A] uppercase">0{index + 1}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#5A463C]">{item}</p>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#5A463C]">Serving {lead.serviceArea.join(", ")}.</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="ziegler-consult" className="bg-[#E8DCC8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3B2A] uppercase">Call the office</p>
              <h2 id="ziegler-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Ziegler Jacob, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A463C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach the downtown Highland
                office. {hours}.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center bg-[#2A1C14] px-5 text-sm font-semibold text-[#F6EFE4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="ziegler-contact" className="scroll-mt-24 border-t border-[#2A1C14]/10 bg-[#FBF6EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8A3B2A] uppercase">Highland, IL</p>
              <h2 id="ziegler-contact" className={`${display} mt-3 text-[clamp(2.1rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                {lead.address}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5A463C]">{hours}</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold hover:text-[#8A3B2A]">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A1C14] text-[#F6EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Ziegler Jacob Insurance Agency</p>
            <p className="mt-2 text-sm text-[#F6EFE4]/65">Highland, IL · Independent insurance agency</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6EFE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Insurance preview note" />
    </div>
  )
}

function StorefrontMark() {
  return (
    <svg viewBox="0 0 260 260" className="h-full w-full text-[#8A3B2A]/22" fill="none" aria-hidden>
      <path d="M48 210V92l82-48 82 48v118H48Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M108 210v-62h44v62" stroke="#C4A46A" strokeWidth="1.2" opacity="0.75" />
      <path d="M70 118h28v28H70zM162 118h28v28h-28z" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    auto: (
      <>
        <path d="M5 14h14l-1.5-5H6.5L5 14Z" />
        <path d="M4 14v3h16v-3" />
        <circle cx="8" cy="17" r="1.4" />
        <circle cx="16" cy="17" r="1.4" />
      </>
    ),
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M7 10v9h10v-9" />
      </>
    ),
    business: (
      <>
        <rect x="4" y="8" width="16" height="11" />
        <path d="M9 8V6h6v2" />
      </>
    ),
    farm: (
      <>
        <path d="M4 18V10l8-5 8 5v8" />
        <path d="M10 18v-5h4v5" />
      </>
    ),
    life: (
      <>
        <path d="M12 19s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9Z" />
      </>
    ),
    health: (
      <>
        <rect x="5" y="5" width="14" height="14" />
        <path d="M12 8v8M8 12h8" />
      </>
    ),
    medicare: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v8M8 12h8" />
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
html, body { background: #2A1C14; }
.ziegler-page { color-scheme: light; }
.ziegler-wash {
  background:
    radial-gradient(circle at 88% 12%, rgba(196,164,106,0.16), transparent 30%),
    radial-gradient(circle at 8% 84%, rgba(138,59,42,0.1), transparent 34%),
    linear-gradient(180deg, #F6EFE4 0%, #EDE2D2 100%);
}
.ziegler-brick {
  background-image:
    linear-gradient(rgba(42,28,20,0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(42,28,20,0.045) 1px, transparent 1px);
  background-size: 28px 14px;
}
`
