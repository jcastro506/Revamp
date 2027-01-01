"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "owf-page"
const TEL = "tel:+15419293161"

const THEME: ConsultTheme = {
  ink: "#2A2418",
  paper: "#F2E8D4",
  accent: "#B33A2B",
  muted: "#5A4E3C",
  surface: "#FBF4E6",
  field: "#F2E8D4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the store" },
  { id: "feed", label: "Feed" },
  { id: "ranch", label: "Ranch & shop" },
  { id: "orders", label: "Propane & orders" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Livestock feed": {
    category: "feed",
    icon: "livestock",
    note: "Livestock feed at the Philomath store.",
  },
  "Pet food and supplies": {
    category: "feed",
    icon: "pet",
    note: "Pet food and supplies, alongside livestock feed.",
  },
  Fencing: {
    category: "ranch",
    icon: "fence",
    note: "Fencing at Out West Farm & Ranch.",
  },
  Tools: {
    category: "ranch",
    icon: "tools",
    note: "Tools at the Main Street store.",
  },
  Boots: {
    category: "ranch",
    icon: "boots",
    note: "Boots at Out West Farm & Ranch in Philomath.",
  },
  "Propane refills": {
    category: "orders",
    icon: "propane",
    note: "Propane refills. The store is open Monday through Saturday, 8 a.m. to 6 p.m.",
  },
  "Special orders": {
    category: "orders",
    icon: "order",
    note: "Special orders for items not in stock.",
  },
}

type IconName = "livestock" | "pet" | "fence" | "tools" | "boots" | "propane" | "order"

export function OutWestFarmRanchPhilomathPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "ranch" as const, icon: "tools" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F2E8D4] text-[#2A2418] selection:bg-[#B33A2B]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#D4A24A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A2418" foreground="#F2E8D4" accent="#D4A24A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#D4A24A]/25 bg-[#2A2418]/94 shadow-[0_12px_40px_rgba(28,20,12,0.28)] backdrop-blur-md" : "border-white/10 bg-[#2A2418]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F2E8D4] sm:text-[1.35rem]`}>
              Out West Farm & Ranch
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#D4A24A] uppercase">Philomath, OR · Farm & ranch supply</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F2E8D4]/78 lg:flex" aria-label="Preview sections">
            <a href="#store" className="transition-colors hover:text-[#D4A24A]">
              Store
            </a>
            <a href="#family" className="transition-colors hover:text-[#D4A24A]">
              Family
            </a>
            <a href="#hours" className="transition-colors hover:text-[#D4A24A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#D4A24A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#D4A24A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F2E8D4] uppercase transition hover:border-[#D4A24A] hover:bg-[#D4A24A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#D4A24A] px-3.5 text-[13px] font-semibold tracking-tight text-[#2A2418] transition hover:bg-[#E0B45E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A2418] text-[#F2E8D4]">
          <div className="owf-barn pointer-events-none absolute inset-0" aria-hidden />
          <div className="owf-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -right-4 top-6 hidden h-[30rem] w-[28rem] will-change-transform md:block" aria-hidden>
            <FenceMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#D4A24A] uppercase">
                Farm, ranch & pet supply · Philomath, OR
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.2vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Feed, fencing,
                <span className="mt-2 block italic text-[#E8C98A]">tools, and boots.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F2E8D4]/78">
                Out West Farm & Ranch is a family-owned father-and-son store in Philomath, established in 2017 by Shane
                and Sterling Grant. The store carries pet and livestock feed, fencing, tools, and boots.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#D4A24A] px-6 text-base font-semibold tracking-tight text-[#2A2418] transition hover:-translate-y-0.5 hover:bg-[#E0B45E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F2E8D4]/30 px-6 text-base font-semibold tracking-tight text-[#F2E8D4] transition hover:-translate-y-0.5 hover:border-[#D4A24A] hover:text-[#D4A24A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#D4A24A]/35 bg-[#3A3224]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B33A2B]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D4A24A] uppercase">Main Street</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>2606 Main Street</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F2E8D4]/55 uppercase">Store</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F2E8D4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#D4A24A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                {lead.hours ? (
                  <div>
                    <dt className="text-[11px] tracking-[0.16em] text-[#F2E8D4]/55 uppercase">Hours</dt>
                    <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                  </div>
                ) : null}
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2A2418] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F2E8D4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="store" aria-labelledby="owf-store" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B33A2B] uppercase">The store</p>
              <h2 id="owf-store" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Feed, ranch goods, propane, and special orders.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4E3C]">
                Filter the published floor. Special orders cover items not in stock.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Store categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`owf-tab-${tab.id}`}
                    aria-controls="owf-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#2A2418] text-[#F2E8D4]" : "border border-[#2A2418]/15 bg-[#FBF4E6] hover:border-[#B33A2B]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="owf-panel" role="tabpanel" aria-labelledby={`owf-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#2A2418]/10 bg-[#FBF4E6] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#B33A2B]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B33A2B]/35 bg-[#F2E8D4] text-[#B33A2B] transition group-hover:bg-[#2A2418] group-hover:text-[#D4A24A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4E3C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="family" aria-labelledby="owf-family" className="scroll-mt-24 bg-[#3A3224] text-[#F2E8D4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#D4A24A] uppercase">Father and son</p>
              <h2 id="owf-family" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Shane and Sterling Grant, since 2017.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal as="article" className="h-full border border-white/12 bg-[#2A2418] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4A24A] uppercase">Established</p>
                <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>{lead.established ?? "2017"}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F2E8D4]/72">Family-owned father-and-son store established in 2017.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70} as="article" className="h-full border border-white/12 bg-[#2A2418] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4A24A] uppercase">Owners</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Shane and Sterling Grant</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F2E8D4]/72">Family owned by a father and son.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140} as="article" className="h-full border border-white/12 bg-[#2A2418] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4A24A] uppercase">Staff</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Experienced local staff</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F2E8D4]/72">Special orders for items not in stock.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="hours" aria-labelledby="owf-hours" className="scroll-mt-24 bg-[#E6D7BC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B33A2B] uppercase">Hours</p>
              <h2 id="owf-hours" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Monday through Saturday, 8 to 6.
              </h2>
              {lead.hours ? <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#5A4E3C]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal as="article" className="border border-[#2A2418]/10 bg-[#F2E8D4] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B33A2B] uppercase">Monday–Saturday</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>8 a.m.–6 p.m.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70} as="article" className="border border-[#2A2418]/10 bg-[#2A2418] p-6 text-[#F2E8D4]">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4A24A] uppercase">Sunday</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Closed</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="owf-consult" className="bg-[#F2E8D4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B33A2B] uppercase">Call the store</p>
              <h2 id="owf-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Out West Farm & Ranch, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4E3C]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Out West Farm & Ranch
                directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#2A2418] px-5 text-sm font-semibold text-[#F2E8D4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="owf-contact" className="scroll-mt-24 border-t border-[#2A2418]/10 bg-[#FBF4E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B33A2B] uppercase">Philomath, OR</p>
              <h2 id="owf-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                2606 Main Street.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#2A2418]/10 bg-[#F2E8D4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B33A2B] uppercase">Store</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5A4E3C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2A2418]/10 bg-[#2A2418] p-6 text-[#F2E8D4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4A24A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#D4A24A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#F2E8D4]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2418] text-[#F2E8D4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Out West Farm & Ranch</p>
            <p className="mt-2 text-sm text-[#F2E8D4]/65">Philomath, OR · Established 2017</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F2E8D4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-40 md:h-28" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Store preview note" />
    </div>
  )
}

function FenceMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#D4A24A]/28" fill="none" aria-hidden>
      <path d="M70 300V150h40v150M170 300V150h40v150M270 300V150h40v150" stroke="currentColor" strokeWidth="1.5" />
      <path d="M50 190h300M50 240h300" stroke="currentColor" strokeWidth="1.4" />
      <path d="M90 150 110 128 130 150M190 150l20-22 20 22M290 150l20-22 20 22" stroke="currentColor" strokeWidth="1.3" />
      <path d="M60 320h280" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    livestock: (
      <>
        <path d="M5 18h14" />
        <path d="M7 18V11l5-4 5 4v7" />
      </>
    ),
    pet: (
      <>
        <circle cx="8" cy="9" r="1.6" />
        <circle cx="16" cy="9" r="1.6" />
        <circle cx="6.5" cy="13" r="1.4" />
        <circle cx="17.5" cy="13" r="1.4" />
        <ellipse cx="12" cy="16" rx="3.2" ry="2.4" />
      </>
    ),
    fence: (
      <>
        <path d="M6 20V8M12 20V8M18 20V8" />
        <path d="M4 11h16M4 16h16" />
      </>
    ),
    tools: (
      <>
        <path d="M14.5 6.5a4 4 0 0 0-5.6 5.6L4 17l3 3 4.9-4.9a4 4 0 0 0 5.6-5.6L15 12l-3-3 2.5-2.5Z" />
      </>
    ),
    boots: (
      <>
        <path d="M8 5h5v8l5 2v4H7v-4l1-2V5Z" />
      </>
    ),
    propane: (
      <>
        <rect x="8" y="6" width="8" height="13" rx="2" />
        <path d="M10 6V4h4v2" />
      </>
    ),
    order: (
      <>
        <path d="M5 7h14v12H5z" />
        <path d="M9 7V5h6v2" />
        <path d="M9 12h6" />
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
.owf-page { color-scheme: light; }
.owf-barn {
  background:
    radial-gradient(circle at 80% 10%, rgba(212,162,74,0.18), transparent 28%),
    repeating-linear-gradient(90deg, rgba(179,58,43,0.06) 0 4px, transparent 4px 22px),
    linear-gradient(180deg, #2A2418 0%, #1E1A12 100%);
}
.owf-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
