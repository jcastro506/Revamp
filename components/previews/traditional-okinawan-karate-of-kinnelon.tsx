"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "kinnelon-page"
const TEL = "tel:+19736261888"

const THEME: ConsultTheme = {
  ink: "#16110E",
  paper: "#F3EDE2",
  accent: "#B42318",
  muted: "#4A3E36",
  surface: "#FBF6EE",
  field: "#F3EDE2",
  displayClass: display,
}

const CATEGORIES = [
  { id: "dojo", label: "Karate & weapons" },
  { id: "lessons", label: "Lessons & camp" },
  { id: "community", label: "Seminars & events" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Isshin Ryu Karate": {
    category: "dojo",
    icon: "karate",
    note: "Isshin Ryu Karate is the school's named martial art.",
  },
  "Self-defense": {
    category: "dojo",
    icon: "guard",
    note: "Self-defense is listed with the school's published classes.",
  },
  Kobudo: {
    category: "dojo",
    icon: "staff",
    note: "Kobudo is offered alongside Isshin Ryu Karate.",
  },
  "Kids summer camp": {
    category: "lessons",
    icon: "camp",
    note: "Kids summer camp is a published program at the school.",
  },
  "Private lessons": {
    category: "lessons",
    icon: "private",
    note: "Private lessons are available at Traditional Okinawan Karate of Kinnelon.",
  },
  "Women's self-defense seminars": {
    category: "community",
    icon: "seminar",
    note: "Women's self-defense seminars are listed among the school's programs.",
  },
  "Corporate events": {
    category: "community",
    icon: "event",
    note: "Corporate events are a published offering.",
  },
}

type IconName = "karate" | "guard" | "staff" | "camp" | "private" | "seminar" | "event"

export function TraditionalOkinawanKarateOfKinnelonPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 16)

  const [category, setCategory] = useState<CategoryId>("dojo")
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
        ...(SERVICE_META[name] ?? { category: "dojo" as const, icon: "karate" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F3EDE2] text-[#16110E] selection:bg-[#B42318]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#B42318]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#16110E" foreground="#F3EDE2" accent="#B42318" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#B42318]/25 bg-[#16110E]/94 shadow-[0_12px_40px_rgba(12,8,6,0.34)] backdrop-blur-md" : "border-white/10 bg-[#16110E]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} text-[0.98rem] leading-tight tracking-[-0.03em] text-[#F3EDE2] sm:text-[1.15rem]`}>
              Traditional Okinawan Karate of Kinnelon
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E07064] uppercase">Butler · Route 23</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F3EDE2]/78 lg:flex" aria-label="Preview sections">
            <a href="#classes" className="transition-colors hover:text-[#E07064]">
              Classes
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E07064]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E07064]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E07064]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F3EDE2] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#B42318] px-3.5 text-[13px] font-semibold text-[#F3EDE2] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#16110E] text-[#F3EDE2]">
          <div className="kinnelon-dojo pointer-events-none absolute inset-0" aria-hidden />
          <div className="kinnelon-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-8 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block" aria-hidden>
            <EnsoMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E07064] uppercase">
                Karate & martial arts school · Butler, NJ
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.8rem,8.8vw,5.8rem)] leading-[0.88] tracking-[-0.045em]`}>
                Isshin Ryu
                <span className="mt-1 block italic text-[#E07064]">on Route 23.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F3EDE2]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#F3EDE2]/72">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#B42318] px-6 text-base font-semibold tracking-tight text-[#F3EDE2] transition hover:-translate-y-0.5 hover:bg-[#C93428]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F3EDE2]/30 px-6 text-base font-semibold tracking-tight text-[#F3EDE2] transition hover:-translate-y-0.5 hover:border-[#E07064] hover:text-[#E07064]"
                >
                  Prepare a class note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#B42318]/40 bg-[#221A16]/84 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#B42318]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E07064] uppercase">Head Instructor</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Christopher Miller</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F3EDE2]/72">Teaching since 2005. Two weeks of free classes for new students.</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE2]/55 uppercase">School</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F3EDE2]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#E07064]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#16110E] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F3EDE2]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#B42318] text-[#F3EDE2]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3EDE2]/80 uppercase">Class hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="classes" aria-labelledby="kinnelon-classes" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B42318] uppercase">Published programs</p>
              <h2 id="kinnelon-classes" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Karate, kobudo, camp, lessons, seminars, and events.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A3E36]">
                Filter the published list. Flexible classes run six days a week.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Program categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`kinnelon-tab-${tab.id}`}
                    aria-controls="kinnelon-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#16110E] text-[#F3EDE2]"
                        : "border border-[#16110E]/15 bg-[#FBF6EE] text-[#16110E] hover:border-[#B42318] hover:text-[#B42318]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="kinnelon-panel" role="tabpanel" aria-labelledby={`kinnelon-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#16110E]/10 bg-[#FBF6EE] p-5 shadow-[0_10px_30px_rgba(22,17,14,0.04)] transition duration-300 hover:-translate-y-1 hover:border-[#B42318]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#B42318]/40 bg-[#F3EDE2] text-[#B42318] transition group-hover:bg-[#16110E] group-hover:text-[#E07064]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#B42318] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A3E36]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="kinnelon-school" className="bg-[#16110E] text-[#F3EDE2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E07064] uppercase">The school</p>
              <h2 id="kinnelon-school" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Teaching since 2005, with community programs.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#221A16] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Two free weeks</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE2]/72">Two weeks of free classes for new students.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#221A16] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Triboro Patch</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE2]/72">
                  The school says it was voted Best Place to Study Martial Arts by Triboro Patch.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#221A16] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Community</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F3EDE2]/72">The school offers community programs.</p>
              </Reveal>
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#F3EDE2]/70">Service area: {lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="kinnelon-consult" className="bg-[#E7D8C8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B42318] uppercase">New students</p>
              <h2 id="kinnelon-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the school, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A3E36]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the school number to
                speak with Traditional Okinawan Karate of Kinnelon directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#16110E] px-5 text-sm font-semibold text-[#F3EDE2]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-[#16110E]/20 px-5 text-sm font-semibold">
                  Open class drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="kinnelon-contact" className="scroll-mt-24 border-t border-[#16110E]/10 bg-[#FBF6EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B42318] uppercase">Butler, NJ</p>
              <h2 id="kinnelon-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Find the school on Route 23 South.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#16110E]/10 bg-[#F3EDE2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#B42318] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A3E36]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#16110E]/10 bg-[#16110E] p-6 text-[#F3EDE2]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E07064] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E07064]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm text-[#F3EDE2]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#16110E] text-[#F3EDE2]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Traditional Okinawan Karate of Kinnelon</p>
            <p className="mt-2 text-sm text-[#F3EDE2]/65">Butler, NJ · Head Instructor Christopher Miller</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F3EDE2]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Class note" />
    </div>
  )
}

function EnsoMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E07064]/28" fill="none" aria-hidden>
      <path d="M250 92c62 18 96 78 78 140-16 56-78 92-138 78-62-14-98-78-78-138 16-50 70-86 122-80" stroke="currentColor" strokeWidth="2" />
      <path d="M168 250c18 10 40 12 62 4" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    karate: <path d="M8 18 12 6l4 12M9 14h6" />,
    guard: <path d="M12 4 19 8v5c0 4-3 7-7 8-4-1-7-4-7-8V8l7-4Z" />,
    staff: <path d="M7 19 17 5M9 7l8 10" />,
    camp: <path d="M4 18 12 6l8 12H4Zm8-12v12" />,
    private: <path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 8c1.5-3 10.5-3 12 0" />,
    seminar: <path d="M5 18V8l7-3 7 3v10M8 18v-5h8v5" />,
    event: <path d="M6 8h12v10H6zM9 8V6h6v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.kinnelon-page { color-scheme: light; }
.kinnelon-dojo {
  background:
    radial-gradient(circle at 18% 16%, rgba(180,35,24,0.24), transparent 32%),
    linear-gradient(180deg, #16110E 0%, #221A16 100%);
}
.kinnelon-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
