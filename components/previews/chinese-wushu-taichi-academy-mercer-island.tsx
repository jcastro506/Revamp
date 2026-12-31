"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "wushu-page"
const TEL = "tel:+12067499513"

const THEME: ConsultTheme = {
  ink: "#1A1410",
  paper: "#F4EDE0",
  accent: "#9B2C2C",
  muted: "#5A4A3C",
  surface: "#FBF6EE",
  field: "#F4EDE0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "taiji", label: "Tai chi & qigong" },
  { id: "forms", label: "Forms & weapons" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Chen Style Taichi": {
    category: "taiji",
    icon: "chen",
    note: "Chen Style Taichi. Master Yijiao Hong is a 12th-generation inheritor of Chen Style Taichi.",
  },
  "Yang Style Taichi": {
    category: "taiji",
    icon: "yang",
    note: "Yang Style Taichi. The Winter 2027 Yang Style beginner class meets Mondays 9:30–10:30 a.m.",
  },
  Qigong: {
    category: "taiji",
    icon: "qi",
    note: "Qigong is offered with the academy's tai chi instruction.",
  },
  "Push hands": {
    category: "taiji",
    icon: "hands",
    note: "Push hands is listed among the academy's published classes.",
  },
  "Bare-hand martial arts forms": {
    category: "forms",
    icon: "form",
    note: "Bare-hand martial arts forms, taught in person in small leveled classes.",
  },
  "Short and long weapons forms": {
    category: "forms",
    icon: "weapon",
    note: "Short and long weapons forms.",
  },
}

type IconName = "chen" | "yang" | "qi" | "hands" | "form" | "weapon"

export function ChineseWushuTaichiAcademyMercerIslandPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 14)

  const [category, setCategory] = useState<CategoryId>("taiji")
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
        ...(SERVICE_META[name] ?? { category: "taiji" as const, icon: "chen" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EDE0] text-[#1A1410] selection:bg-[#9B2C2C]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#9B2C2C]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1410" foreground="#F4EDE0" accent="#9B2C2C" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#9B2C2C]/25 bg-[#1A1410]/94 shadow-[0_12px_40px_rgba(16,10,8,0.34)] backdrop-blur-md" : "border-white/10 bg-[#1A1410]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} text-[0.95rem] leading-tight tracking-[-0.03em] text-[#F4EDE0] sm:text-[1.15rem]`}>
              Chinese Wushu & Taichi Academy
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E8B4A8] uppercase">Mercer Island · Since 1996</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4EDE0]/78 lg:flex" aria-label="Preview sections">
            <a href="#classes" className="transition-colors hover:text-[#E8B4A8]">
              Classes
            </a>
            <a href="#lineage" className="transition-colors hover:text-[#E8B4A8]">
              Lineage
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E8B4A8]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E8B4A8]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4EDE0] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#9B2C2C] px-3.5 text-[13px] font-semibold text-[#F4EDE0] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1410] text-[#F4EDE0]">
          <div className="wushu-ink pointer-events-none absolute inset-0" aria-hidden />
          <div className="wushu-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute top-8 -right-6 hidden h-[28rem] w-[18rem] will-change-transform md:block"
            aria-hidden
          >
            <ScrollMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E8B4A8] uppercase">
                Martial arts & tai chi school · Mercer Island, WA
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.6rem,8.2vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Chen and Yang,
                <span className="mt-1 block italic text-[#E8B4A8]">taught in person.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4EDE0]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#F4EDE0]/72">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#9B2C2C] px-6 text-base font-semibold tracking-tight text-[#F4EDE0] transition hover:-translate-y-0.5 hover:bg-[#B13636]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4EDE0]/30 px-6 text-base font-semibold tracking-tight text-[#F4EDE0] transition hover:-translate-y-0.5 hover:border-[#E8B4A8] hover:text-[#E8B4A8]"
                >
                  Prepare a class note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#9B2C2C]/40 bg-[#261C16]/86 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#9B2C2C]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8B4A8] uppercase">Founder</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>{lead.principal}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F4EDE0]/72">
                Founded the academy in 1996. Disciple of Grandmaster Chen Zhenglei. 42 years of teaching experience in China
                and the US.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EDE0]/55 uppercase">Academy</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EDE0]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#E8B4A8]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1410] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F4EDE0]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#9B2C2C] text-[#F4EDE0]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4EDE0]/80 uppercase">Class hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="classes" aria-labelledby="wushu-classes" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9B2C2C] uppercase">Published classes</p>
              <h2 id="wushu-classes" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Tai chi, qigong, push hands, and martial arts forms.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4A3C]">
                Small leveled classes with in-person instruction. Filter the published list.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Class categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`wushu-tab-${tab.id}`}
                    aria-controls="wushu-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1A1410] text-[#F4EDE0]"
                        : "border border-[#1A1410]/15 bg-[#FBF6EE] text-[#1A1410] hover:border-[#9B2C2C] hover:text-[#9B2C2C]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="wushu-panel" role="tabpanel" aria-labelledby={`wushu-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A1410]/10 bg-[#FBF6EE] p-5 shadow-[0_10px_30px_rgba(26,20,16,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#9B2C2C]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#9B2C2C]/40 bg-[#F4EDE0] text-[#9B2C2C] transition group-hover:bg-[#1A1410] group-hover:text-[#E8B4A8]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#9B2C2C] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4A3C]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="lineage" aria-labelledby="wushu-lineage" className="scroll-mt-24 bg-[#1A1410] text-[#F4EDE0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8B4A8] uppercase">The academy</p>
              <h2 id="wushu-lineage" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Founded in 1996 by Master Yijiao Hong.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#261C16] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>1996</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/72">Academy founded in 1996 by Master Yijiao Hong.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#261C16] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Chen lineage</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/72">
                  12th-generation inheritor of Chen Style Taichi. Disciple of Grandmaster Chen Zhenglei.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#261C16] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>42 years</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/72">42 years of teaching experience in China and the US.</p>
              </Reveal>
            </div>
            <Reveal className="mt-8 border border-white/10 bg-[#261C16] p-6">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#E8B4A8] uppercase">Winter 2027</p>
              <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Yang Style beginner class</p>
              <p className="mt-3 text-sm leading-relaxed text-[#F4EDE0]/72">
                Enrolling students for new beginner classes in 2027. Winter 2027 Yang Style beginner class: Mondays 9:30–10:30
                a.m.
              </p>
            </Reveal>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#F4EDE0]/70">Service area: {lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="wushu-consult" className="bg-[#E8D9C4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9B2C2C] uppercase">New students</p>
              <h2 id="wushu-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the academy, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4A3C]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the academy number to
                speak with Chinese Wushu & Taichi Academy directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#1A1410] px-5 text-sm font-semibold text-[#F4EDE0]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1A1410]/20 px-5 text-sm font-semibold"
                >
                  Open class drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="wushu-contact" className="scroll-mt-24 border-t border-[#1A1410]/10 bg-[#FBF6EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9B2C2C] uppercase">Mercer Island, WA</p>
              <h2 id="wushu-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                2827 80th Ave SE.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A1410]/10 bg-[#F4EDE0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#9B2C2C] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5A4A3C]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1410]/10 bg-[#1A1410] p-6 text-[#F4EDE0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8B4A8] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E8B4A8]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm text-[#F4EDE0]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1410] text-[#F4EDE0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Chinese Wushu & Taichi Academy</p>
            <p className="mt-2 text-sm text-[#F4EDE0]/65">Mercer Island, WA · Master Yijiao Hong</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EDE0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Class note" />
    </div>
  )
}

function ScrollMark() {
  return (
    <svg viewBox="0 0 280 420" className="h-full w-full text-[#E8B4A8]/28" fill="none" aria-hidden>
      <rect x="48" y="28" width="184" height="364" stroke="currentColor" strokeWidth="1.4" />
      <path d="M48 52h184M48 368h184" stroke="currentColor" strokeWidth="1" />
      <circle cx="140" cy="210" r="54" stroke="currentColor" strokeWidth="1.4" />
      <path d="M140 156c18 18 18 90 0 108-18-18-18-90 0-108Z" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    chen: <path d="M12 4c4 4 4 12 0 16-4-4-4-12 0-16Z" />,
    yang: <path d="M6 18c4-10 8-10 12 0M8 10c2-3 6-3 8 0" />,
    qi: <path d="M12 5v14M7 9c3 2 7 2 10 0M7 15c3-2 7-2 10 0" />,
    hands: <path d="M8 14c0-3 2-5 4-5s4 2 4 5M6 18c2-2 10-2 12 0" />,
    form: <path d="M8 18 12 6l4 12M9 14h6" />,
    weapon: <path d="M7 19 17 5M9 7l8 10" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.wushu-page { color-scheme: light; }
.wushu-ink {
  background:
    radial-gradient(circle at 18% 16%, rgba(155,44,44,0.26), transparent 32%),
    linear-gradient(180deg, #1A1410 0%, #261C16 100%);
}
.wushu-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
