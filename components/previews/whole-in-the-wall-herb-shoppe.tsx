"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "herb-page"

const THEME: ConsultTheme = {
  ink: "#2C3A2A",
  paper: "#EDE6D6",
  accent: "#C4893A",
  muted: "#4E5644",
  surface: "#F6F0E4",
  field: "#EDE6D6",
  displayClass: display,
}

const CATEGORIES = [
  { id: "herbs", label: "Herbs & Supplements" },
  { id: "foods", label: "Health Foods & Cosmetics" },
  { id: "aroma", label: "Aromatherapy & Pet Vitamins" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { categories: CategoryId[]; icon: IconName; note: string }> = {
  "Herbs and spices": {
    categories: ["herbs"],
    icon: "herb",
    note: "Herbs and spices at the Woodland Park shop.",
  },
  "Supplements and vitamins": {
    categories: ["herbs"],
    icon: "vial",
    note: "Supplements and vitamins, with more than 2,000 name-brand natural products in the shop.",
  },
  "Health foods": {
    categories: ["foods"],
    icon: "bowl",
    note: "Health foods from Whole In The Wall Herb Shoppe.",
  },
  "Natural cosmetics": {
    categories: ["foods"],
    icon: "jar",
    note: "Natural cosmetics on the Woodland Park shelves.",
  },
  Aromatherapy: {
    categories: ["aroma"],
    icon: "drop",
    note: "Aromatherapy products at the herb shoppe.",
  },
  "Animal vitamins": {
    categories: ["aroma"],
    icon: "paw",
    note: "Animal vitamins alongside the shop’s other natural products.",
  },
  "Phone, fax, and email orders": {
    categories: ["herbs", "foods", "aroma"],
    icon: "order",
    note: "Phone, fax, and email orders. Call (719) 687-6084.",
  },
}

type IconName = "herb" | "vial" | "bowl" | "jar" | "drop" | "paw" | "order"

export function WholeInTheWallHerbShoppePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

  const [category, setCategory] = useState<CategoryId>("herbs")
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
        ...(SERVICE_META[name] ?? { categories: ["herbs"] as CategoryId[], icon: "herb" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.categories.includes(category))

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#EDE6D6] text-[#2C3A2A] selection:bg-[#C4893A]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4893A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2C3A2A" foreground="#EDE6D6" accent="#C4893A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#3D5344]/20 bg-[#EDE6D6]/94 shadow-[0_12px_40px_rgba(44,58,42,0.1)] backdrop-blur-md" : "border-[#3D5344]/15 bg-[#EDE6D6]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] sm:text-[1.3rem]`}>Whole In The Wall</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#3D5344] uppercase">Herb Shoppe · Woodland Park</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#2C3A2A]/75 lg:flex" aria-label="Preview sections">
            <a href="#shelves" className="transition-colors hover:text-[#C4893A]">
              Shelves
            </a>
            <a href="#shop" className="transition-colors hover:text-[#C4893A]">
              The shop
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4893A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#2C3A2A]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#C4893A]"
            >
              Preview form
            </button>
            <a
              href={tel}
              className="hidden min-h-11 items-center bg-[#3D5344] px-3.5 text-[13px] font-semibold text-[#EDE6D6] transition hover:bg-[#4A6552] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="herb-wash pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <BotanicalMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#3D5344] uppercase">
                Health food & herb store · Woodland Park, CO · Since {lead.foundedYear}
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.9] tracking-[-0.045em]`}>
                Whole In The Wall
                <span className="mt-2 block italic text-[#3D5344]">Herb Shoppe.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#4E5644]">{lead.tagline}</p>
              {lead.established ? <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#4E5644]">{lead.established}</p> : null}
              {lead.hours ? <p className="pv-hero-in pv-hero-in-4 mt-3 max-w-xl text-sm leading-relaxed text-[#4E5644]">{lead.hours}</p> : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={tel}
                  className="inline-flex min-h-14 items-center justify-center bg-[#3D5344] px-6 text-base font-semibold text-[#EDE6D6] transition hover:-translate-y-0.5 hover:bg-[#4A6552]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#2C3A2A]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#C4893A] hover:text-[#C4893A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 grid gap-3 self-end">
              {lead.differentiators.map((item) => (
                <div key={item} className="border border-[#3D5344]/20 bg-[#F6F0E4]/80 p-4 text-sm leading-relaxed backdrop-blur-sm">
                  {item}
                </div>
              ))}
            </aside>
          </div>
        </section>

        <section id="shelves" aria-labelledby="herb-shelves" className="scroll-mt-24 bg-[#3D5344] text-[#EDE6D6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4893A] uppercase">The shelves</p>
              <h2 id="herb-shelves" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Herbs, health foods, and aromatherapy from the Woodland Park shoppe.
              </h2>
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
                    id={`herb-tab-${tab.id}`}
                    aria-controls="herb-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#C4893A] text-[#2C3A2A]" : "border border-[#EDE6D6]/25 text-[#EDE6D6] hover:border-[#C4893A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="herb-panel"
              role="tabpanel"
              aria-labelledby={`herb-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="h-full border border-[#EDE6D6]/15 bg-[#33483C] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C4893A]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#C4893A]/40 text-[#C4893A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#EDE6D6]/75">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="shop" aria-labelledby="herb-shop" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4893A] uppercase">The shop</p>
              <h2 id="herb-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Mark and Nancy Duvall, in Woodland Park since {lead.foundedYear}.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4E5644]">
                Personal customer service. More than 2,000 name-brand natural products. Phone, fax, and email orders are
                welcome.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-[#3D5344]/15 bg-[#F6F0E4] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>1994</p>
                <p className="mt-3 text-sm leading-relaxed text-[#4E5644]">In Woodland Park since 1994.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-[#3D5344]/15 bg-[#F6F0E4] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>1985</p>
                <p className="mt-3 text-sm leading-relaxed text-[#4E5644]">
                  Mark and Nancy Duvall started their first herb and vitamin shop in Aurora, CO in 1985.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-[#3D5344]/15 bg-[#F6F0E4] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>2,000+</p>
                <p className="mt-3 text-sm leading-relaxed text-[#4E5644]">More than 2,000 name-brand natural products.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="herb-consult" className="bg-[#D9D0BC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D5344] uppercase">Visit</p>
              <h2 id="herb-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the shop, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4E5644]">
                This preview form does not send a request to a server. Call {lead.phone} to reach Whole In The Wall Herb
                Shoppe directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="herb-contact" className="scroll-mt-24 border-t border-[#2C3A2A]/10 bg-[#F6F0E4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#3D5344] uppercase">Woodland Park, CO</p>
              <h2 id="herb-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Gold Hill Place South.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#4E5644]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#2C3A2A]/10 bg-[#EDE6D6] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#3D5344] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-3 text-sm text-[#4E5644]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2C3A2A]/10 bg-[#2C3A2A] p-6 text-[#EDE6D6]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4893A] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4893A]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2C3A2A] text-[#EDE6D6]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Whole In The Wall Herb Shoppe</p>
            <p className="mt-2 text-sm text-[#EDE6D6]/65">Woodland Park, CO · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#EDE6D6]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Herb shoppe preview note" />
    </div>
  )
}

function BotanicalMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <path d="M120 200c0-70 18-110 48-140" stroke="#3D5344" strokeWidth="1.4" opacity="0.45" />
      <path d="M120 150c-28-8-48-28-56-56 28 4 50 22 56 56Z" stroke="#5A6B3A" strokeWidth="1.3" opacity="0.5" />
      <path d="M128 128c24-10 40-32 44-60-26 8-44 28-44 60Z" stroke="#C4893A" strokeWidth="1.3" opacity="0.5" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    herb: <path d="M12 20c0-8 4-12 8-14-6 1-10 5-10 12M12 20c0-8-4-12-8-14 6 1 10 5 10 12" />,
    vial: <path d="M10 4h4v4l3 10H7l3-10V4Z" />,
    bowl: <path d="M5 11h14c0 5-3 8-7 8s-7-3-7-8Zm3-3c1-2 3-3 4-3" />,
    jar: <path d="M8 8h8v11H8zM9 8V6h6v2" />,
    drop: <path d="M12 5c4 6 6 8 6 11a6 6 0 1 1-12 0c0-3 2-5 6-11Z" />,
    paw: <path d="M8 14c0-2 1.5-3 4-3s4 1 4 3-1.5 4-4 4-4-2-4-4Zm-2-5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm12 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />,
    order: <path d="M6 7h12v10H6zM8 10h8M8 13h5" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.herb-page { color-scheme: light; }
.herb-wash {
  background:
    radial-gradient(circle at 84% 12%, rgba(196,137,58,0.16), transparent 30%),
    radial-gradient(circle at 10% 80%, rgba(61,83,68,0.12), transparent 34%),
    linear-gradient(180deg, #EDE6D6 0%, #E4DCC8 100%);
}
`
