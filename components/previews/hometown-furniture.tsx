"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "hometown-page"
const TEL = "tel:+13362469969"

const THEME: ConsultTheme = {
  ink: "#2A2118",
  paper: "#F4EDE3",
  accent: "#8B5A2B",
  muted: "#5C4E40",
  surface: "#FBF6EE",
  field: "#F4EDE3",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "Showroom" },
  { id: "rooms", label: "Rooms" },
  { id: "sleep", label: "Sleep & work" },
  { id: "store", label: "Store services" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Bedroom furniture": {
    category: "rooms",
    icon: "bed",
    note: "Bedroom furniture at Hometown Furniture in West Jefferson.",
  },
  "Living room furniture": {
    category: "rooms",
    icon: "sofa",
    note: "Living room furniture on US Highway 221 Bus.",
  },
  "Dining room furniture": {
    category: "rooms",
    icon: "dining",
    note: "Dining room furniture at the West Jefferson store.",
  },
  "Outdoor furniture": {
    category: "rooms",
    icon: "outdoor",
    note: "Outdoor furniture at Hometown Furniture.",
  },
  Mattresses: {
    category: "sleep",
    icon: "mattress",
    note: "Mattresses, including Simmons Beautyrest among the name brands carried.",
  },
  "Home office furniture": {
    category: "sleep",
    icon: "office",
    note: "Home office furniture at the store.",
  },
  "Free local delivery and setup": {
    category: "store",
    icon: "truck",
    note: "Free local delivery and setup.",
  },
  "Financing and layaway": {
    category: "store",
    icon: "layaway",
    note: "Financing and layaway available.",
  },
}

type IconName = "bed" | "sofa" | "dining" | "outdoor" | "mattress" | "office" | "truck" | "layaway"

const BRANDS = ["Ashley Furniture", "Berkline", "Simmons Beautyrest"] as const

const HOURS_ROWS = [{ day: "Monday–Saturday", time: "8:30 AM–5:30 PM" }] as const

export function HometownFurniturePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "rooms" as const, icon: "sofa" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EDE3] text-[#2A2118] selection:bg-[#B08948]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B08948]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A2118" foreground="#F4EDE3" accent="#B08948" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#B08948]/25 bg-[#2A2118]/94 shadow-[0_12px_40px_rgba(28,20,12,0.28)] backdrop-blur-md" : "border-white/10 bg-[#2A2118]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F4EDE3] sm:text-[1.35rem]`}>
              Hometown Furniture
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#B08948] uppercase">West Jefferson · NC</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4EDE3]/78 lg:flex" aria-label="Preview sections">
            <a href="#showroom" className="transition-colors hover:text-[#B08948]">
              Showroom
            </a>
            <a href="#brands" className="transition-colors hover:text-[#B08948]">
              Brands
            </a>
            <a href="#store" className="transition-colors hover:text-[#B08948]">
              Store
            </a>
            <a href="#contact" className="transition-colors hover:text-[#B08948]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#B08948]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4EDE3] uppercase transition hover:border-[#B08948] hover:bg-[#B08948]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B08948] px-3.5 text-[13px] font-semibold tracking-tight text-[#2A2118] transition hover:bg-[#C49A58] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A2118] text-[#F4EDE3]">
          <div className="hometown-walnut pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 right-6 hidden h-72 w-80 will-change-transform md:block"
            aria-hidden
          >
            <RoomPlan />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#B08948] uppercase">
                Furniture store · West Jefferson, NC
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Rooms of the house.
                <span className="mt-2 block italic text-[#E4D2B0]">On 221 Bus.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4EDE3]/78">
                Hometown Furniture is a furniture store in West Jefferson. The store carries name-brand furniture and home
                accessories.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#B08948] px-6 text-base font-semibold tracking-tight text-[#2A2118] transition hover:-translate-y-0.5 hover:bg-[#C49A58]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4EDE3]/30 px-6 text-base font-semibold tracking-tight text-[#F4EDE3] transition hover:-translate-y-0.5 hover:border-[#B08948] hover:text-[#B08948]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#B08948]/35 bg-[#3A2C20]/82 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B08948]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B08948] uppercase">Storefront</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>739 US Highway 221 Bus</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EDE3]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EDE3]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="text-lg font-semibold tracking-tight hover:text-[#B08948]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EDE3]/55 uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">{lead.hours}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2A2118] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F4EDE3]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="showroom" aria-labelledby="hometown-showroom" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B5A2B] uppercase">The showroom</p>
              <h2 id="hometown-showroom" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Bedroom, living, dining, and the rest of the house.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C4E40]">
                Filter the published floor. Every item listed here is named for Hometown Furniture.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Showroom categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`hometown-tab-${tab.id}`}
                    aria-controls="hometown-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#2A2118] text-[#F4EDE3]"
                        : "border border-[#2A2118]/15 bg-[#FBF6EE] text-[#2A2118] hover:border-[#B08948]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="hometown-panel"
              role="tabpanel"
              aria-labelledby={`hometown-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#2A2118]/10 bg-[#FBF6EE] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#B08948]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B08948]/40 bg-[#F4EDE3] text-[#8B5A2B] transition group-hover:bg-[#2A2118] group-hover:text-[#B08948]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C4E40]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="brands" aria-labelledby="hometown-brands" className="scroll-mt-24 bg-[#2A2118] text-[#F4EDE3]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B08948] uppercase">Name-brand furniture</p>
              <h2 id="hometown-brands" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Brands carried at the store.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F4EDE3]/72">
                Hometown Furniture carries brands such as Ashley Furniture, Berkline and Simmons Beautyrest.
              </p>
            </Reveal>
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {BRANDS.map((brand, index) => (
                <Reveal
                  key={brand}
                  delay={reduced ? 0 : index * 80}
                  as="li"
                  className="border border-white/10 bg-[#3A2C20] p-6"
                >
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08948] uppercase">Carried brand</p>
                  <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{brand}</p>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-6 border border-white/10 px-5 py-4 text-sm leading-relaxed text-[#F4EDE3]/78">
              Home accessories are also available at the store.
            </Reveal>
          </div>
        </section>

        <section id="store" aria-labelledby="hometown-store" className="relative overflow-hidden bg-[#E8DCC8]">
          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <div className="grid items-stretch gap-0 border border-[#8B5A2B]/30 bg-[#FBF6EE] md:grid-cols-2">
                <div className="border-b border-dashed border-[#8B5A2B]/35 p-7 md:border-r md:border-b-0 md:p-10">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B5A2B] uppercase">Local delivery</p>
                  <h2 id="hometown-store" className={`${display} mt-4 text-[clamp(2rem,4vw,3.1rem)] leading-[0.98] tracking-[-0.04em]`}>
                    Free local delivery and setup.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#5C4E40]">Financing and layaway available.</p>
                </div>
                <div className="p-7 md:p-10">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B5A2B] uppercase">Store hours</p>
                  {HOURS_ROWS.map((row) => (
                    <div key={row.day} className="mt-5 flex items-end justify-between gap-4">
                      <p className="text-sm font-semibold">{row.day}</p>
                      <p className={`${display} text-2xl tracking-[-0.03em]`}>{row.time}</p>
                    </div>
                  ))}
                  <a
                    href={TEL}
                    className="mt-8 inline-flex min-h-12 items-center bg-[#2A2118] px-5 text-sm font-semibold text-[#F4EDE3] transition hover:bg-[#3A2C20]"
                  >
                    Call {lead.phone}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="hometown-consult" className="bg-[#F4EDE3]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B5A2B] uppercase">Preview note</p>
              <h2 id="hometown-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the store, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C4E40]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Hometown Furniture.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="hometown-contact" className="scroll-mt-24 border-t border-[#2A2118]/10 bg-[#FBF6EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B5A2B] uppercase">West Jefferson, NC</p>
              <h2 id="hometown-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                US Highway 221 Bus.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#2A2118]/10 bg-[#F4EDE3] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B5A2B] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5C4E40]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2A2118]/10 bg-[#2A2118] p-6 text-[#F4EDE3]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B08948] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#B08948]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm leading-relaxed text-[#F4EDE3]/68">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A2118] text-[#F4EDE3]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Hometown Furniture</p>
            <p className="mt-2 text-sm text-[#F4EDE3]/65">West Jefferson, NC · Furniture store</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EDE3]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Furniture store preview note" />
    </div>
  )
}

function RoomPlan() {
  return (
    <svg viewBox="0 0 280 240" className="h-full w-full text-[#B08948]/40" fill="none" aria-hidden>
      <rect x="18" y="28" width="244" height="184" stroke="currentColor" strokeWidth="1.3" />
      <path d="M140 28v184M18 120h244" stroke="currentColor" strokeWidth="1" />
      <rect x="38" y="48" width="72" height="48" stroke="currentColor" strokeWidth="1.2" />
      <rect x="168" y="148" width="70" height="40" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    bed: <path d="M4 16V10h16v6M4 16h16M6 10V8h5v2" />,
    sofa: <path d="M5 14h14v4H5zM7 14V11h10v3" />,
    dining: <path d="M5 10h14M8 10v8M16 10v8" />,
    outdoor: <path d="M12 5v4M7 19h10M8 13h8l-1 6H9l-1-6Z" />,
    mattress: <path d="M4 12h16v6H4zM6 12V9h12v3" />,
    office: <path d="M6 18V8h12v10M9 8V6h6v2" />,
    truck: <path d="M3 15h11V8H3v7ZM14 11h4l3 4v0h-7" />,
    layaway: <path d="M7 7h10v12H7zM10 7V5h4v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.hometown-page { color-scheme: light; }
.hometown-walnut {
  background:
    radial-gradient(circle at 84% 14%, rgba(176,137,72,0.2), transparent 28%),
    radial-gradient(circle at 12% 80%, rgba(61,74,82,0.22), transparent 32%),
    repeating-linear-gradient(90deg, rgba(228,210,176,0.04) 0 1px, transparent 1px 14px),
    linear-gradient(180deg, #2A2118 0%, #1E1812 100%);
}
`
