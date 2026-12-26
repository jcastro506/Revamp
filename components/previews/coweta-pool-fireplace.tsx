"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import { toTelHref } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "coweta-page"

const THEME: ConsultTheme = {
  ink: "#1A1614",
  paper: "#E8E4DC",
  accent: "#1A6B8A",
  muted: "#3E4A4E",
  surface: "#F4F1EA",
  field: "#E8E4DC",
  displayClass: display,
}

const CATEGORIES = [
  { id: "pool", label: "Pool" },
  { id: "fire", label: "Fireplace" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName }> = {
  "Pool design and construction": { category: "pool", icon: "design" },
  "Pool renovation": { category: "pool", icon: "reno" },
  "Pool repair and maintenance": { category: "pool", icon: "repair" },
  "Outdoor living areas": { category: "pool", icon: "living" },
  "Fireplace installation and repair": { category: "fire", icon: "hearth" },
  "Wood and gas stoves and inserts": { category: "fire", icon: "stove" },
}

type IconName = "design" | "reno" | "repair" | "living" | "hearth" | "stove"

export function CowetaPoolFireplacePreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("pool")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const tel = toTelHref(lead.phone)

  useEffect(() => {
    setMotionReady(!reduced)
  }, [reduced])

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
        ...(SERVICE_META[name] ?? { category: "pool" as const, icon: "design" as const }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)
  const poolTheme = category === "pool"

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#E8E4DC] text-[#1A1614] selection:bg-[#1A6B8A]/22 ${motionReady ? "pv-on" : ""}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#1A6B8A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1614" foreground="#E8E4DC" accent="#C45A2A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-white/10 bg-[#1A1614]/94 shadow-[0_12px_40px_rgba(16,12,10,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1A1614]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#E8E4DC] sm:text-[1.3rem]`}>
              Coweta Pool
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#7EB6C9] uppercase">& Fireplace · Newnan</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#E8E4DC]/78 lg:flex" aria-label="Preview sections">
            <a href="#work" className="transition-colors hover:text-[#7EB6C9]">
              Work
            </a>
            <a href="#family" className="transition-colors hover:text-[#C45A2A]">
              Family
            </a>
            <a href="#contact" className="transition-colors hover:text-[#7EB6C9]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#7EB6C9]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#E8E4DC] uppercase"
            >
              Request
            </button>
            <a href={tel} className="hidden min-h-11 items-center bg-[#1A6B8A] px-3.5 text-[13px] font-semibold text-[#E8E4DC] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden text-[#E8E4DC]">
          <div className="coweta-split pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute top-8 right-6 hidden h-64 w-64 will-change-transform md:block" aria-hidden>
            <DualMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-8 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-2 md:pt-16">
            <div className="pv-hero-in">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-[#7EB6C9] uppercase">Pool season · Newnan, GA</p>
              <h1 className={`${display} mt-4 text-[clamp(2.8rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Water in summer.
                <span className="mt-1 block italic text-[#C45A2A]">Hearth in winter.</span>
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#E8E4DC]/80">{lead.tagline}</p>
              {lead.principal ? <p className="mt-4 text-sm text-[#E8E4DC]/72">Owned by {lead.principal}.</p> : null}
              {lead.hours ? <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E8E4DC]/72">{lead.hours}</p> : null}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={tel}
                  className="inline-flex min-h-14 items-center justify-center bg-[#1A6B8A] px-6 text-base font-semibold tracking-tight text-[#E8E4DC] transition hover:-translate-y-0.5 hover:bg-[#2180A4]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#E8E4DC]/30 px-6 text-base font-semibold tracking-tight text-[#E8E4DC] transition hover:-translate-y-0.5 hover:border-[#C45A2A] hover:text-[#C45A2A]"
                >
                  Prepare a request
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-4 grid gap-4 self-end">
              <div className="border border-[#7EB6C9]/35 bg-[#123644]/70 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#7EB6C9] uppercase">Pool</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Design, renovation, repair.</p>
              </div>
              <div className="border border-[#C45A2A]/40 bg-[#2A1A14]/75 p-6 backdrop-blur-sm">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C45A2A] uppercase">Fireplace</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Installation, repair, stoves.</p>
              </div>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1614]/80 px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#E8E4DC]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" aria-labelledby="coweta-work" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className={`text-[11px] font-semibold tracking-[0.22em] uppercase ${poolTheme ? "text-[#1A6B8A]" : "text-[#C45A2A]"}`}>
                Two seasons, one shop
              </p>
              <h2 id="coweta-work" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Pool work and fireplace work, each on its own tab.
              </h2>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Pool and fireplace">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`coweta-tab-${tab.id}`}
                    aria-controls="coweta-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? tab.id === "pool"
                          ? "bg-[#1A6B8A] text-[#E8E4DC]"
                          : "bg-[#C45A2A] text-[#E8E4DC]"
                        : "border border-[#1A1614]/15 bg-[#F4F1EA] text-[#1A1614]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="coweta-panel" role="tabpanel" aria-labelledby={`coweta-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className={`group h-full border p-5 transition duration-300 hover:-translate-y-1 ${
                    poolTheme ? "border-[#1A6B8A]/20 bg-[#F4F1EA]" : "border-[#C45A2A]/25 bg-[#F4F1EA]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`flex h-12 w-12 items-center justify-center border bg-[#E8E4DC] ${
                        poolTheme ? "border-[#1A6B8A]/40 text-[#1A6B8A]" : "border-[#C45A2A]/40 text-[#C45A2A]"
                      }`}
                    >
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className={`text-[11px] font-semibold tracking-[0.16em] uppercase ${poolTheme ? "text-[#1A6B8A]" : "text-[#C45A2A]"}`}>
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="family" aria-labelledby="coweta-family" className="scroll-mt-24 bg-[#1A1614] text-[#E8E4DC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C45A2A] uppercase">Family shop</p>
              <h2 id="coweta-family" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Fred and Sheila Thomas, since {lead.foundedYear}.
              </h2>
              {lead.established ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E8E4DC]/72">{lead.established}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#241C18] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Both trades</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E4DC]/72">Pool services and fireplace services from the same Newnan shop.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#241C18] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Financing</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E4DC]/72">Financing is available. Call the office for current details.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#241C18] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Chimney work</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E4DC]/72">
                  Chimney services through sister company Thomas Chimney Service.
                </p>
              </Reveal>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {lead.serviceArea.map((place, index) => (
                <Reveal key={place} delay={reduced ? 0 : index * 60} as="li" className="border border-white/10 px-4 py-3 text-sm">
                  {place}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="coweta-consult" className="bg-[#D9E4E8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1A6B8A] uppercase">Request</p>
              <h2 id="coweta-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the office, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3E4A4E]">
                This preview form does not send a request to a server. Use it to prepare a call or email, or tap the office
                number to speak with Coweta Pool & Fireplace directly.
              </p>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="coweta-contact" className="scroll-mt-24 border-t border-[#1A1614]/10 bg-[#F4F1EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#1A6B8A] uppercase">Newnan, GA</p>
              <h2 id="coweta-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Millard Farmer Industrial Boulevard.
              </h2>
              {lead.hours ? <p className="mt-4 text-base text-[#3E4A4E]">{lead.hours}</p> : null}
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1A1614]/10 bg-[#E8E4DC] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1A6B8A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1614]/10 bg-[#1A1614] p-6 text-[#E8E4DC]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#7EB6C9] uppercase">Phone</p>
                  <a href={tel} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#7EB6C9]">
                    {lead.phone}
                  </a>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1A1614]/10 bg-[#E8E4DC] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#1A6B8A] uppercase">Email</p>
                  <a href={`mailto:${lead.email}`} className="mt-3 inline-flex min-h-11 items-center break-all text-base underline-offset-4 hover:underline">
                    {lead.email}
                  </a>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1614] text-[#E8E4DC]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Coweta Pool & Fireplace</p>
            <p className="mt-2 text-sm text-[#E8E4DC]/65">Newnan, GA · Since {lead.foundedYear}</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#E8E4DC]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Pool or fireplace request" />
    </div>
  )
}

function DualMark() {
  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" fill="none" aria-hidden>
      <ellipse cx="78" cy="150" rx="48" ry="22" stroke="#7EB6C9" strokeWidth="1.4" opacity="0.55" />
      <path d="M150 168h50v-36h-18l-8-22h-8l-6 22h-10v36Z" stroke="#C45A2A" strokeWidth="1.4" opacity="0.7" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    design: <path d="M5 15c3-6 11-6 14 0M8 15v3h8v-3" />,
    reno: <path d="M6 16h12M8 16V9h8v7M10 9V7h4v2" />,
    repair: <path d="M8 8h8v8H8zM10 12h4" />,
    living: <path d="M5 17h14M7 17V10h10v7M9 10V8h6v2" />,
    hearth: <path d="M6 18h12V9H6v9Zm3 0v-5h6v5" />,
    stove: <path d="M7 8h10v10H7zM10 12h4M9 18v2M15 18v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.coweta-page { color-scheme: light; }
.coweta-split {
  background:
    linear-gradient(90deg, rgba(18,54,68,0.96) 0%, rgba(18,54,68,0.92) 48%, rgba(42,26,20,0.94) 52%, rgba(26,22,20,0.98) 100%),
    radial-gradient(circle at 18% 20%, rgba(126,182,201,0.22), transparent 32%),
    radial-gradient(circle at 84% 18%, rgba(196,90,42,0.2), transparent 30%);
}
@media (max-width: 767px) {
  .coweta-split {
    background:
      linear-gradient(180deg, #123644 0%, #1A1614 100%),
      radial-gradient(circle at 20% 10%, rgba(126,182,201,0.22), transparent 34%);
  }
}
`
