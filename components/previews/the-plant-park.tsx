"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "plantpark-page"
const TEL = "tel:+12523382773"

const THEME: ConsultTheme = {
  ink: "#1E3324",
  paper: "#F3EFE4",
  accent: "#C46A3A",
  muted: "#3E4A3C",
  surface: "#FBFAF4",
  field: "#F3EFE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the nursery" },
  { id: "trees", label: "Trees & vines" },
  { id: "plants", label: "Plants & shrubs" },
  { id: "bulk", label: "Mulch & bulk" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  Plants: {
    category: "plants",
    icon: "plant",
    note: "Plants at The Plant Park in Elizabeth City.",
  },
  "Nut trees": {
    category: "trees",
    icon: "nut",
    note: "Nut trees from The Plant Park.",
  },
  "Apple trees": {
    category: "trees",
    icon: "apple",
    note: "Apple trees from The Plant Park.",
  },
  "Other fruit trees": {
    category: "trees",
    icon: "fruit",
    note: "Other fruit trees at the nursery.",
  },
  "Small fruits and vines": {
    category: "trees",
    icon: "vine",
    note: "Small fruits and vines.",
  },
  Shrubs: {
    category: "plants",
    icon: "shrub",
    note: "Shrubs at The Plant Park.",
  },
  Mulch: {
    category: "bulk",
    icon: "mulch",
    note: "Mulch at the Elizabeth City nursery.",
  },
  "Bulk products": {
    category: "bulk",
    icon: "bulk",
    note: "Bulk products from The Plant Park.",
  },
}

type IconName = "plant" | "nut" | "apple" | "fruit" | "vine" | "shrub" | "mulch" | "bulk"

export function ThePlantParkPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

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
        ...(SERVICE_META[name] ?? { category: "plants" as const, icon: "plant" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EFE4] text-[#1E3324] selection:bg-[#C46A3A]/20 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C46A3A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1E3324" foreground="#F3EFE4" accent="#C46A3A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#1E3324]/10 bg-[#F3EFE4]/94 shadow-[0_12px_40px_rgba(30,51,36,0.1)] backdrop-blur-md" : "border-[#1E3324]/10 bg-[#F3EFE4]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] sm:text-[1.35rem]`}>The Plant Park</p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.16em] text-[#2F5234] uppercase sm:tracking-[0.2em]">
              <span className="sm:hidden">Elizabeth City, NC</span>
              <span className="hidden sm:inline">Elizabeth City, NC · Since 1993</span>
            </p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#1E3324]/75 lg:flex" aria-label="Preview sections">
            <a href="#nursery" className="transition-colors hover:text-[#C46A3A]">
              Nursery
            </a>
            <a href="#hours" className="transition-colors hover:text-[#C46A3A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C46A3A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center whitespace-nowrap border border-[#1E3324]/20 px-3 text-[11px] font-semibold tracking-[0.12em] uppercase transition hover:border-[#C46A3A]"
            >
              Preview form
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#1E3324] px-3.5 text-[13px] font-semibold text-[#F3EFE4] transition hover:bg-[#2A4632] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden">
          <div className="plantpark-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="plantpark-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-4 hidden h-72 w-72 will-change-transform md:block" aria-hidden>
            <GreenhouseMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] md:pt-20">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.16em] text-[#2F5234] uppercase sm:tracking-[0.24em]">
                Garden center & nursery · Elizabeth City, NC
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-3xl text-[clamp(2.9rem,8vw,5.7rem)] leading-[0.9] tracking-[-0.045em]`}>
                Sowing seeds since 1993.
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-xl text-lg leading-relaxed text-[#3E4A3C]">
                The Plant Park grows plants locally in Elizabeth City and Sunbury. Many greenhouse products are grown
                locally or at its farm in Sunbury, NC.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 max-w-xl text-sm leading-relaxed text-[#3E4A3C]">
                Owner: Suzanne Stallings.
              </p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-3 max-w-xl text-sm leading-relaxed text-[#3E4A3C]">
                  {lead.hours.split("; ").map((line, index) => (
                    <span key={line} className="block sm:inline">
                      {index > 0 ? <span className="hidden sm:inline">; </span> : null}
                      {line}
                    </span>
                  ))}
                </p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#1E3324] px-6 text-base font-semibold text-[#F3EFE4] transition hover:-translate-y-0.5 hover:bg-[#2A4632]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#1E3324]/20 px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-[#C46A3A] hover:text-[#C46A3A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 grid gap-3 self-end">
              {lead.differentiators.map((item) => (
                <div key={item} className="border border-[#3F6B45]/20 bg-[#FBFAF4]/85 p-4 text-sm leading-relaxed backdrop-blur-sm">
                  {item}
                </div>
              ))}
              <div className="border border-[#C46A3A]/30 bg-[#1E3324] p-4 text-sm leading-relaxed text-[#F3EFE4]">
                Owner: Suzanne Stallings
              </div>
            </aside>
          </div>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#1E3324] text-[#F3EFE4]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8B089] uppercase">Hours</p>
                <p className={`${display} mt-3 text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="nursery" aria-labelledby="plantpark-nursery" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9A4E28] uppercase">The nursery</p>
              <h2 id="plantpark-nursery" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Trees, plants, shrubs, mulch, and bulk products.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3E4A3C]">
                Filter the published stock. Every item listed here is taken from The Plant Park’s verified offerings.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Nursery categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`plantpark-tab-${tab.id}`}
                    aria-controls="plantpark-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1E3324] text-[#F3EFE4]"
                        : "border border-[#1E3324]/15 bg-white/70 text-[#1E3324] hover:border-[#C46A3A] hover:text-[#C46A3A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="plantpark-panel"
              role="tabpanel"
              aria-labelledby={`plantpark-tab-${category}`}
              className={`mt-8 grid gap-4 ${visible.length === 1 ? "md:grid-cols-1" : "sm:grid-cols-2 xl:grid-cols-3"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 60}
                  as="article"
                  className="group h-full border border-[#1E3324]/10 bg-[#FBFAF4] p-5 shadow-[0_10px_30px_rgba(30,51,36,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C46A3A]/60"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#3F6B45]/35 bg-[#F3EFE4] text-[#3F6B45] transition group-hover:bg-[#1E3324] group-hover:text-[#C46A3A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#9A4E28] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E4A3C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="plantpark-grow" className="bg-[#3F6B45] text-[#F3EFE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#F3EFE4]/80 uppercase">Grown locally</p>
              <h2 id="plantpark-grow" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Elizabeth City and Sunbury.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F3EFE4]/80">
                Plants grown locally in Elizabeth City and Sunbury. Many greenhouse products are grown locally or at its
                farm in Sunbury, NC.
              </p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/15 bg-[#345A3A] p-6">
                <p className={`${display} text-4xl`}>1993</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EFE4]/80">Sowing seeds since 1993.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/15 bg-[#345A3A] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Suzanne Stallings</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EFE4]/80">Owner of The Plant Park.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/15 bg-[#345A3A] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Sunbury farm</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EFE4]/80">
                  Many greenhouse products are grown locally or at its farm in Sunbury, NC.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="plantpark-consult" className="bg-[#E4DCC8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F5234] uppercase">Call the nursery</p>
              <h2 id="plantpark-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call The Plant Park, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A3C]">
                This preview form does not send a request to a server. Call{" "}
                <span className="whitespace-nowrap">{lead.phone}</span> to reach The Plant Park directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1E3324] px-5 text-sm font-semibold text-[#F3EFE4]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="plantpark-contact" className="scroll-mt-24 border-t border-[#1E3324]/10 bg-[#FBFAF4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#2F5234] uppercase">Elizabeth City, NC</p>
              <h2 id="plantpark-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                407 Selden Street.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#3E4A3C]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1E3324]/10 bg-[#F3EFE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#2F5234] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#3E4A3C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1E3324]/10 bg-[#1E3324] p-6 text-[#F3EFE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C46A3A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C46A3A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F3EFE4]/65">Suzanne Stallings</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1E3324] text-[#F3EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>The Plant Park</p>
            <p className="mt-2 text-sm text-[#F3EFE4]/65">Elizabeth City, NC · Since 1993</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EFE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Plant Park preview note" />
    </div>
  )
}

function GreenhouseMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full text-[#3F6B45]/35" fill="none" aria-hidden>
      <path d="M40 150 120 50l80 100" stroke="currentColor" strokeWidth="1.5" />
      <path d="M52 150h136v50H52z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M120 50v150M84 150v50M156 150v50" stroke="currentColor" strokeWidth="1.1" />
      <path d="M120 168c0-18 10-28 22-32-14 2-22 12-22 28M120 168c0-18-10-28-22-32 14 2 22 12 22 28" stroke="#C46A3A" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    plant: <path d="M12 20c0-8 4-12 8-14-6 1-10 5-10 12M12 20c0-8-4-12-8-14 6 1 10 5 10 12" />,
    nut: (
      <>
        <ellipse cx="12" cy="13" rx="5" ry="6" />
        <path d="M12 7V4" />
      </>
    ),
    apple: (
      <>
        <path d="M12 8c4 0 6 3 6 7s-2 6-6 6-6-2-6-6 2-7 6-7Z" />
        <path d="M12 8c0-2 1-3 3-4" />
      </>
    ),
    fruit: (
      <>
        <circle cx="9" cy="13" r="4" />
        <circle cx="15" cy="13" r="4" />
      </>
    ),
    vine: <path d="M6 18c4-2 4-8 8-10 2 4 2 8 6 10M10 8c2 0 3-2 4-4" />,
    shrub: (
      <>
        <path d="M12 20V12" />
        <path d="M7 14c0-4 2-7 5-7s5 3 5 7" />
      </>
    ),
    mulch: <path d="M5 16h14l-2-6H7l-2 6Zm3-6 1-3h6l1 3" />,
    bulk: (
      <>
        <path d="M6 18h12l-2-8H8L6 18Z" />
        <path d="M9 10V7h6v3" />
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
.plantpark-page { color-scheme: light; }
.plantpark-wash {
  background:
    radial-gradient(circle at 84% 12%, rgba(196,106,58,0.14), transparent 30%),
    radial-gradient(circle at 10% 80%, rgba(63,107,69,0.14), transparent 34%),
    linear-gradient(180deg, #F3EFE4 0%, #E7E1D0 100%);
}
.plantpark-grid {
  background-image:
    linear-gradient(rgba(63,107,69,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(63,107,69,0.07) 1px, transparent 1px);
  background-size: 36px 36px;
}
`
