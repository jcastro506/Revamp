"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "misfit-page"
const TEL = "tel:+19077452662"

const THEME: ConsultTheme = {
  ink: "#241820",
  paper: "#F7F0EA",
  accent: "#B44A62",
  muted: "#5A4650",
  surface: "#FFF8F4",
  field: "#F7F0EA",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "wear", label: "Clothing" },
  { id: "carry", label: "Shoes & purses" },
  { id: "finish", label: "Jewelry & extras" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Consignment clothing": {
    category: "wear",
    icon: "dress",
    note: "Consignment clothing at Misfit Consignment in downtown Palmer.",
  },
  Shoes: {
    category: "carry",
    icon: "shoe",
    note: "Shoes at the downtown Palmer shop.",
  },
  Purses: {
    category: "carry",
    icon: "purse",
    note: "Purses at Misfit Consignment.",
  },
  "Jewelry and accessories": {
    category: "finish",
    icon: "jewel",
    note: "Jewelry and accessories at the boutique.",
  },
  "Sizes 00–5X": {
    category: "wear",
    icon: "size",
    note: "Sizes 00–5X at Misfit Consignment.",
  },
}

type IconName = "dress" | "shoe" | "purse" | "jewel" | "size"

export function MisfitConsignmentPalmerPreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "wear" as const, icon: "dress" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F0EA] text-[#241820] selection:bg-[#B44A62]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E0A0AE]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#241820" foreground="#F7F0EA" accent="#E0A0AE" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-[#E0A0AE]/25 bg-[#241820]/94 shadow-[0_12px_40px_rgba(24,12,18,0.28)] backdrop-blur-md"
            : "border-white/10 bg-[#241820]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.08rem] leading-none tracking-[-0.03em] text-[#F7F0EA] sm:text-[1.28rem]`}>
              Misfit Consignment
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E0A0AE] uppercase">Downtown Palmer</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F7F0EA]/78 lg:flex" aria-label="Preview sections">
            <a href="#shop" className="transition-colors hover:text-[#E0A0AE]">
              The shop
            </a>
            <a href="#sizes" className="transition-colors hover:text-[#E0A0AE]">
              Sizes
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E0A0AE]">
              Visit
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E0A0AE]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F7F0EA] uppercase transition hover:border-[#E0A0AE] hover:bg-[#E0A0AE]/10 sm:px-3.5 sm:text-[12px]"
            >
              <span className="sm:hidden">Note</span>
              <span className="hidden sm:inline">Shop note</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#B44A62] px-3.5 text-[13px] font-semibold tracking-tight text-[#F7F0EA] transition hover:bg-[#C45A72] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#241820] text-[#F7F0EA]">
          <div className="misfit-wash pointer-events-none absolute inset-0" aria-hidden />
          <div className="misfit-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-6 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <HangerMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E0A0AE] uppercase">
                Consignment clothing boutique · Palmer, AK
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.6rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Downtown Palmer,
                <span className="mt-2 block italic text-[#F0C8D0]">sizes 00–5X.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F7F0EA]/80">
                Misfit Consignment is a woman-owned consignment shop in downtown Palmer, also known as Misfit
                Consignment & The Boutique on Main. The shop carries clothing, shoes, purses, jewelry and accessories.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#B44A62] px-6 text-base font-semibold tracking-tight text-[#F7F0EA] transition hover:-translate-y-0.5 hover:bg-[#C45A72]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F7F0EA]/30 px-6 text-base font-semibold tracking-tight text-[#F7F0EA] transition hover:-translate-y-0.5 hover:border-[#E0A0AE] hover:text-[#E0A0AE]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#E0A0AE]/35 bg-[#34242C]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B44A62]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0A0AE] uppercase">S Colony Way</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Suite B</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7F0EA]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7F0EA]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#E0A0AE]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7F0EA]/55 uppercase">Hours</dt>
                  <dd className="mt-1 leading-relaxed">Call for current hours</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#241820] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F7F0EA]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="shop" aria-labelledby="misfit-shop" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B44A62] uppercase">The shop</p>
              <h2 id="misfit-shop" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Clothing, shoes, purses, jewelry, and accessories.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4650]">
                Filter the published floor. Consignment terms are not listed here.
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
                    id={`misfit-tab-${tab.id}`}
                    aria-controls="misfit-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected
                        ? "bg-[#241820] text-[#F7F0EA]"
                        : "border border-[#241820]/15 bg-[#FFF8F4] text-[#241820] hover:border-[#B44A62] hover:text-[#B44A62]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="misfit-panel" role="tabpanel" aria-labelledby={`misfit-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#241820]/10 bg-[#FFF8F4] p-5 shadow-[0_10px_30px_rgba(36,24,32,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#B44A62]/70"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#B44A62]/40 bg-[#F7F0EA] text-[#B44A62] transition group-hover:bg-[#241820] group-hover:text-[#E0A0AE]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.4rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4650]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="sizes" aria-labelledby="misfit-sizes" className="scroll-mt-24 bg-[#34242C] text-[#F7F0EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E0A0AE] uppercase">Wide size range</p>
              <h2 id="misfit-sizes" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.4rem)] leading-[0.95] tracking-[-0.04em]`}>
                Sizes 00–5X on the downtown floor.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#F7F0EA]/76">
                Misfit Consignment carries clothing, shoes, purses, jewelry and accessories in sizes 00–5X.
              </p>
            </Reveal>
            <Reveal className="mt-10">
              <div className="flex items-center justify-between gap-4 border border-[#E0A0AE]/35 bg-[#241820] px-5 py-8 sm:px-8">
                <span className={`${display} text-[clamp(2.4rem,8vw,4.4rem)] tracking-[-0.05em]`}>00</span>
                <span className="h-px flex-1 bg-[#E0A0AE]/45" aria-hidden />
                <span className={`${display} text-[clamp(2.4rem,8vw,4.4rem)] tracking-[-0.05em]`}>5X</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="bg-[#B44A62] text-[#F7F0EA]">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F7F0EA]/75 uppercase">Also known as</p>
              <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-4xl`}>
                Misfit Consignment & The Boutique on Main
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F7F0EA]/86">
                Woman-owned consignment shop in downtown Palmer. Call for current hours.
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="misfit-consult" className="bg-[#F7F0EA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B44A62] uppercase">Call the shop</p>
              <h2 id="misfit-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.2rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Misfit Consignment, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4650]">
                This preview form does not send a request to a server. Call {lead.phone} to reach the downtown Palmer
                shop. Hours: call for current hours.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-[#241820]/10 bg-[#FFF8F4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B44A62] uppercase">Palmer, AK · Mat-Su Valley</p>
              <h2 className={`${display} mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-[-0.04em]`}>{lead.address}</h2>
              <p className="mt-3 text-sm tracking-[0.08em] text-[#5A4650]">{lead.serviceArea.join(" · ")}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#5A4650]">Woman-owned. Downtown Palmer location.</p>
              <p className="mt-3 text-sm leading-relaxed text-[#5A4650]">Call for current hours.</p>
              <a href={TEL} className="mt-6 inline-flex min-h-11 items-center whitespace-nowrap text-xl font-semibold">
                {lead.phone}
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="bg-[#241820] text-[#F7F0EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Misfit Consignment</p>
            <p className="mt-2 text-sm text-[#F7F0EA]/65">Downtown Palmer · Woman-owned consignment</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F0EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop note" />
    </div>
  )
}

function HangerMark() {
  return (
    <svg viewBox="0 0 280 280" className="h-full w-full" fill="none" aria-hidden>
      <path d="M140 48c0 10 8 14 8 22" stroke="#E0A0AE" strokeWidth="1.5" opacity="0.5" />
      <path d="M78 118 140 78l62 40" stroke="#F7F0EA" strokeWidth="1.4" opacity="0.28" />
      <path d="M70 128h140" stroke="#B44A62" strokeWidth="1.5" opacity="0.45" />
      <path d="M92 128v86h96v-86" stroke="#E0A0AE" strokeWidth="1.3" opacity="0.32" />
      <path d="M108 156h64M108 176h48" stroke="#F7F0EA" strokeWidth="1.1" opacity="0.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    dress: <path d="M8 6h8l2 4-3 1v8H9v-8L6 10l2-4Z" />,
    shoe: <path d="M4 15h11l5 3v2H4v-5ZM15 15l2-5h3" />,
    purse: (
      <>
        <path d="M6 10h12v9H6z" />
        <path d="M9 10V8a3 3 0 0 1 6 0v2" />
      </>
    ),
    jewel: (
      <>
        <path d="M12 4 16 9l-4 11L8 9l4-5Z" />
        <path d="M8 9h8" />
      </>
    ),
    size: (
      <>
        <path d="M5 7h14v10H5z" />
        <path d="M8 12h8" />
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
.misfit-page { color-scheme: light; }
.misfit-wash {
  background:
    radial-gradient(circle at 18% 16%, rgba(180,74,98,0.24), transparent 30%),
    radial-gradient(circle at 84% 22%, rgba(224,160,174,0.16), transparent 26%),
    repeating-linear-gradient(135deg, rgba(224,160,174,0.05) 0 1px, transparent 1px 24px),
    linear-gradient(180deg, #241820 0%, #34242C 100%);
}
.misfit-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.08;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
