"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent } from "@/components/previews/lead-chrome"
import { ExactTelStickyCall } from "@/components/previews/leads-172-175-call"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "schmidts-page"
const TEL = "tel:+12603492369"

const THEME: ConsultTheme = {
  ink: "#1E241C",
  paper: "#F4EFE4",
  accent: "#6B7F4A",
  muted: "#4E5648",
  surface: "#FBF7EE",
  field: "#F4EFE4",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "stone", label: "Stone & walls" },
  { id: "site", label: "Water & light" },
  { id: "care", label: "Property" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  Hardscaping: {
    category: "stone",
    icon: "stone",
    note: "Hardscaping, including custom stone projects in Kendallville.",
  },
  "Retaining walls and stairs": {
    category: "stone",
    icon: "wall",
    note: "Retaining walls and stairs.",
  },
  Drainage: {
    category: "site",
    icon: "drain",
    note: "Drainage projects.",
  },
  "Low-voltage lighting": {
    category: "site",
    icon: "light",
    note: "Low-voltage lighting.",
  },
  "Property management": {
    category: "care",
    icon: "grounds",
    note: "Property management alongside hardscaping and outdoor lighting.",
  },
}

type IconName = "stone" | "wall" | "drain" | "light" | "grounds"

export function SchmidtsServicesKendallvillePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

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
        ...(SERVICE_META[name] ?? { category: "stone" as const, icon: "stone" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EFE4] text-[#1E241C] selection:bg-[#C4A574]/32 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A574]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <ExactTelStickyCall tel={TEL} phone={lead.phone} name={lead.businessName} background="#1E241C" foreground="#F4EFE4" accent="#C4A574" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A574]/28 bg-[#1E241C]/94 shadow-[0_12px_40px_rgba(16,20,14,0.32)] backdrop-blur-md" : "border-white/10 bg-[#1E241C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.08rem] leading-none tracking-[-0.03em] text-[#F4EFE4] sm:text-[1.32rem]`}>
              Schmidt&apos;s Services
            </p>
            <p className="mt-1 truncate text-[10px] font-semibold tracking-[0.18em] text-[#C4A574] uppercase">Kendallville · Stone & light</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4EFE4]/78 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#C4A574]">
              Work
            </a>
            <a href="#grounds" className="transition-colors hover:text-[#C4A574]">
              Grounds
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C4A574]">
              Visit
            </a>
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C4A574]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4EFE4] uppercase"
            >
              Note
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C4A574] px-3.5 text-[13px] font-semibold tracking-tight whitespace-nowrap text-[#1E241C] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1E241C] text-[#F4EFE4]">
          <div className="schmidts-dusk pointer-events-none absolute inset-0" aria-hidden />
          <div className="schmidts-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-2 -right-10 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <StoneLightMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A574] uppercase">
                Hardscaping & outdoor lighting · Kendallville, IN
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.5rem,8.2vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Stone, walls,
                <span className="mt-1 block italic text-[#C4A574]">and the light after dusk.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4EFE4]/78">
                Schmidt&apos;s Services combines hardscaping, outdoor lighting, and property management in Kendallville.
                Custom stone, retaining wall, and drainage projects sit alongside low-voltage lighting.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C4A574] px-6 text-base font-semibold tracking-tight text-[#1E241C] transition hover:-translate-y-0.5 hover:bg-[#D4B586]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4EFE4]/30 px-6 text-base font-semibold tracking-tight text-[#F4EFE4] transition hover:-translate-y-0.5 hover:border-[#C4A574] hover:text-[#C4A574]"
                >
                  Prepare a project note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A574]/40 bg-[#2A3226]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C4A574]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A574] uppercase">Kendallville</p>
              <p className={`${display} mt-3 text-[1.7rem] leading-tight tracking-[-0.04em]`}>{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE4]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#C4A574]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE4]/55 uppercase">Work</dt>
                  <dd className="mt-1 leading-relaxed">Hardscaping, low-voltage lighting, and property management</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1E241C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F4EFE4]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" aria-labelledby="schmidts-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#5A6A3A] uppercase">Published work</p>
              <h2 id="schmidts-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Hardscaping, retaining walls, drainage, lighting, and property management.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4E5648]">
                Filter the verified list. Custom stone, retaining wall, and drainage projects are part of the work.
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
                    id={`schmidts-tab-${tab.id}`}
                    aria-controls="schmidts-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1E241C] text-[#F4EFE4]"
                        : "border border-[#1E241C]/15 bg-[#FBF7EE] text-[#1E241C] hover:border-[#C4A574] hover:text-[#5A6A3A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="schmidts-panel" role="tabpanel" aria-labelledby={`schmidts-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1E241C]/10 bg-[#FBF7EE] p-5 shadow-[0_10px_30px_rgba(30,36,28,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#C4A574]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4A574]/40 bg-[#F4EFE4] text-[#5A6A3A] transition group-hover:bg-[#1E241C] group-hover:text-[#C4A574]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#5A6A3A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E5648]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="grounds" aria-labelledby="schmidts-grounds" className="scroll-mt-24 bg-[#1E241C] text-[#F4EFE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A574] uppercase">One Kendallville business</p>
              <h2 id="schmidts-grounds" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Hardscaping, outdoor lighting, and property management together.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#2A3226] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Custom stone</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EFE4]/72">Custom stone, retaining wall, and drainage projects.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/10 bg-[#2A3226] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Low-voltage lighting</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EFE4]/72">Outdoor lighting as part of the Kendallville work.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 160} className="border border-white/10 bg-[#2A3226] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Property management</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EFE4]/72">
                  Property management combined with hardscaping and outdoor lighting.
                </p>
              </Reveal>
            </div>
            <Reveal className="mt-8">
              <p className="text-sm text-[#F4EFE4]/70">{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="schmidts-consult" className="bg-[#E7E0D0]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#5A6A3A] uppercase">Call Schmidt&apos;s</p>
              <h2 id="schmidts-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Schmidt&apos;s Services, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4E5648]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the number to speak
                with Schmidt&apos;s Services directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#1E241C] px-5 text-sm font-semibold text-[#F4EFE4]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1E241C]/20 px-5 text-sm font-semibold"
                >
                  Open project drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="schmidts-contact" className="scroll-mt-24 border-t border-[#1E241C]/10 bg-[#FBF7EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#5A6A3A] uppercase">Kendallville, IN</p>
              <h2 id="schmidts-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                4404 E 850 N.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1E241C]/10 bg-[#F4EFE4] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#5A6A3A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4E5648]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1E241C]/10 bg-[#1E241C] p-6 text-[#F4EFE4]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A574] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#C4A574]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1E241C] text-[#F4EFE4]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Schmidt&apos;s Services</p>
            <p className="mt-2 text-sm text-[#F4EFE4]/65">Kendallville, IN</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EFE4]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Project note" />
    </div>
  )
}

function StoneLightMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A574]/30" fill="none" aria-hidden>
      <path d="M70 300h280" stroke="currentColor" strokeWidth="2" />
      <path d="M90 300V210h70v90M180 300V168h80v132M280 300V228h60v72" stroke="currentColor" strokeWidth="1.6" />
      <path d="M210 92v46" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="210" cy="86" r="10" stroke="currentColor" strokeWidth="1.4" />
      <path d="M188 118h44" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    stone: <path d="M5 16 9 8h6l4 8H5Zm3 0v3h8v-3" />,
    wall: <path d="M4 18h16M5 18V9h14v9M5 13h14M9 9v9M15 9v9" />,
    drain: <path d="M5 8h14v4H5zM8 12v6M12 12v6M16 12v6" />,
    light: <path d="M12 4v3M8 10a4 4 0 0 1 8 0c0 3-2 4-2 6h-4c0-2-2-3-2-6ZM10 19h4" />,
    grounds: <path d="M4 18h16M6 18V11l6-5 6 5v7" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.schmidts-page { color-scheme: light; }
.schmidts-dusk {
  background:
    radial-gradient(circle at 82% 12%, rgba(196,165,116,0.28), transparent 30%),
    radial-gradient(circle at 12% 88%, rgba(107,127,74,0.22), transparent 32%),
    linear-gradient(180deg, #1E241C 0%, #2A3226 100%);
}
.schmidts-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
