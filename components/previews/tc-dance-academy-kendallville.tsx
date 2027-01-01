"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "tcd-page"
const TEL = "tel:+12603470332"
const CLASS_TIMES = "Call for class times"

const THEME: ConsultTheme = {
  ink: "#1A1218",
  paper: "#F7F0EA",
  accent: "#A34462",
  muted: "#5A4650",
  surface: "#FBF6F2",
  field: "#F7F0EA",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All classes" },
  { id: "studio", label: "Studio styles" },
  { id: "young", label: "Preschool & tumbling" },
  { id: "team", label: "Competition" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  Tap: { category: "studio", icon: "tap", note: "Tap is a published class style at the Kendallville studio." },
  Jazz: { category: "studio", icon: "jazz", note: "Jazz is a published class style at TC Dance Academy." },
  Ballet: { category: "studio", icon: "ballet", note: "Ballet is a published class style at the studio." },
  Pointe: { category: "studio", icon: "pointe", note: "Pointe is a published class style at TC Dance Academy." },
  "Hip hop": { category: "studio", icon: "hiphop", note: "Hip hop is a published class style at the studio." },
  Lyrical: { category: "studio", icon: "lyrical", note: "Lyrical is a published class style at TC Dance Academy." },
  Contemporary: { category: "studio", icon: "contemporary", note: "Contemporary is a published class style at the studio." },
  "Preschool dance": {
    category: "young",
    icon: "preschool",
    note: "Preschool dance is a published class at TC Dance Academy.",
  },
  Tumbling: { category: "young", icon: "tumbling", note: "Tumbling is a published class at the Kendallville studio." },
  "Competition dance team": {
    category: "team",
    icon: "team",
    note: "Competition dance team. The studio has active competition teams.",
  },
}

type IconName = "tap" | "jazz" | "ballet" | "pointe" | "hiphop" | "lyrical" | "contemporary" | "preschool" | "tumbling" | "team"

export function TcDanceAcademyKendallvillePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "studio" as const, icon: "ballet" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)
  const hours = lead.hours ?? CLASS_TIMES

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F7F0EA] text-[#1A1218] selection:bg-[#A34462]/22 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C9A46A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1218" foreground="#F7F0EA" accent="#C9A46A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C9A46A]/25 bg-[#1A1218]/94 shadow-[0_12px_40px_rgba(16,10,14,0.28)] backdrop-blur-md" : "border-white/10 bg-[#1A1218]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.05rem] leading-none tracking-[-0.03em] text-[#F7F0EA] sm:text-[1.3rem]`}>
              TC Dance Academy
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#C9A46A] uppercase">Kendallville, IN · Performing arts</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F7F0EA]/78 lg:flex" aria-label="Preview sections">
            <a href="#classes" className="transition-colors hover:text-[#C9A46A]">
              Classes
            </a>
            <a href="#studio" className="transition-colors hover:text-[#C9A46A]">
              Studio
            </a>
            <a href="#community" className="transition-colors hover:text-[#C9A46A]">
              Community
            </a>
            <a href="#contact" className="transition-colors hover:text-[#C9A46A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#C9A46A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F7F0EA] uppercase transition hover:border-[#C9A46A] hover:bg-[#C9A46A]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#C9A46A] px-3.5 text-[13px] font-semibold tracking-tight text-[#1A1218] transition hover:bg-[#D4B57E] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1A1218] text-[#F7F0EA]">
          <div className="tcd-stage pointer-events-none absolute inset-0" aria-hidden />
          <div className="tcd-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -right-6 top-4 hidden h-[32rem] w-[28rem] will-change-transform md:block" aria-hidden>
            <BarreMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C9A46A] uppercase">
                Dance studio · Kendallville, IN
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.6rem,7.8vw,5.3rem)] leading-[0.9] tracking-[-0.045em]`}>
                Tap, jazz, ballet,
                <span className="mt-2 block italic text-[#E8C9A0]">and a competition team.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F7F0EA]/78">
                TC Dance Academy for the Performing Arts was founded in 1989 with 39 students and grew to 903 students,
                per the studio. Maude-Jo Yerrick is Director and Owner, with her husband Ryan.
              </p>
              <p className="pv-hero-in pv-hero-in-4 mt-4 text-sm text-[#F7F0EA]/70">{hours}.</p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C9A46A] px-6 text-base font-semibold tracking-tight text-[#1A1218] transition hover:-translate-y-0.5 hover:bg-[#D4B57E]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F7F0EA]/30 px-6 text-base font-semibold tracking-tight text-[#F7F0EA] transition hover:-translate-y-0.5 hover:border-[#C9A46A] hover:text-[#C9A46A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C9A46A]/35 bg-[#2A1C26]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C9A46A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C9A46A] uppercase">Founded 1989</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>39 to 903</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F7F0EA]/70">Students, per the studio.</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7F0EA]/55 uppercase">Studio</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7F0EA]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C9A46A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F7F0EA]/55 uppercase">Class times</dt>
                  <dd className="mt-1 leading-relaxed">{hours}</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1A1218] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F7F0EA]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="classes" aria-labelledby="tcd-classes" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A34462] uppercase">Classes</p>
              <h2 id="tcd-classes" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Published styles, preschool, tumbling, and team.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5A4650]">
                Filter the published list. This preview does not invent schedules or tuition. {hours}.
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
                    id={`tcd-tab-${tab.id}`}
                    aria-controls="tcd-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1A1218] text-[#F7F0EA]" : "border border-[#1A1218]/15 bg-[#FBF6F2] hover:border-[#A34462]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="tcd-panel" role="tabpanel" aria-labelledby={`tcd-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1A1218]/10 bg-[#FBF6F2] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#A34462]/50"
                >
                  <span className="flex h-12 w-12 items-center justify-center border border-[#A34462]/35 bg-[#F7F0EA] text-[#A34462] transition group-hover:bg-[#1A1218] group-hover:text-[#C9A46A]">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A4650]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="studio" aria-labelledby="tcd-studio" className="scroll-mt-24 bg-[#2A1C26] text-[#F7F0EA]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C9A46A] uppercase">The studio</p>
              <h2 id="tcd-studio" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Maude-Jo Yerrick, Director and Owner.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal as="article" className="h-full border border-white/12 bg-[#1A1218] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A46A] uppercase">Founded</p>
                <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>{lead.established ?? "1989"}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F0EA]/72">Founded in 1989 with 39 students.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70} as="article" className="h-full border border-white/12 bg-[#1A1218] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A46A] uppercase">Enrollment</p>
                <p className={`${display} mt-3 text-4xl tracking-[-0.04em]`}>903</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F0EA]/72">Grew to 903 students, per the studio. Large enrollment and active competition teams.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140} as="article" className="h-full border border-white/12 bg-[#1A1218] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A46A] uppercase">Owners</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Maude-Jo Yerrick and Ryan</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F0EA]/72">Owned by Maude-Jo Yerrick (Director/Owner) and her husband Ryan.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="community" aria-labelledby="tcd-community" className="scroll-mt-24 bg-[#EFE0D6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A34462] uppercase">On stage and in town</p>
              <h2 id="tcd-community" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                2026 nationals, and a Thanksgiving food drive.
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <Reveal as="article" className="border border-[#1A1218]/10 bg-[#F7F0EA] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A34462] uppercase">Competition</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>2026 nationals</p>
                <p className="mt-3 text-sm leading-relaxed text-[#5A4650]">Dancers competed at 2026 nationals.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70} as="article" className="border border-[#1A1218]/10 bg-[#1A1218] p-6 text-[#F7F0EA]">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A46A] uppercase">Community fundraising</p>
                <p className={`${display} mt-3 text-2xl tracking-[-0.03em]`}>Over 1,500 food items</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F7F0EA]/72">
                  The studio collected over 1,500 food items in a Thanksgiving 2026 food drive.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="tcd-consult" className="bg-[#F7F0EA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A34462] uppercase">{hours}</p>
              <h2 id="tcd-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the studio, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5A4650]">
                This preview form does not send a request to a server. Call {lead.phone} to reach TC Dance Academy for
                the Performing Arts directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1A1218] px-5 text-sm font-semibold text-[#F7F0EA]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="tcd-contact" className="scroll-mt-24 border-t border-[#1A1218]/10 bg-[#FBF6F2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#A34462] uppercase">Kendallville, IN</p>
              <h2 id="tcd-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                810 Commerce Dr.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1A1218]/10 bg-[#F7F0EA] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A34462] uppercase">Studio</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5A4650]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1A1218]/10 bg-[#1A1218] p-6 text-[#F7F0EA]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C9A46A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C9A46A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm leading-relaxed text-[#F7F0EA]/70">{hours}</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1A1218] text-[#F7F0EA]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>TC Dance Academy for the Performing Arts</p>
            <p className="mt-2 text-sm text-[#F7F0EA]/65">Kendallville, IN · Founded 1989</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F7F0EA]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-40 md:h-28" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Studio preview note" />
    </div>
  )
}

function BarreMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C9A46A]/28" fill="none" aria-hidden>
      <path d="M70 120h280" stroke="currentColor" strokeWidth="1.6" />
      <path d="M90 120v180M330 120v180" stroke="currentColor" strokeWidth="1.3" />
      <path d="M70 300h280" stroke="currentColor" strokeWidth="1.2" />
      <path d="M150 300c0-70 20-110 60-130 40 20 60 60 60 130" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="210" cy="148" r="16" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    tap: (
      <>
        <path d="M8 18h8" />
        <path d="M10 18V8h4v10" />
        <path d="M9 8h6" />
      </>
    ),
    jazz: (
      <>
        <path d="M8 18c2-6 2-10 0-14" />
        <path d="M16 18c-2-6-2-10 0-14" />
        <path d="M8 10h8" />
      </>
    ),
    ballet: (
      <>
        <circle cx="12" cy="6.5" r="2" />
        <path d="M12 9v5l-4 6M12 14l4 6" />
      </>
    ),
    pointe: (
      <>
        <path d="M9 5h6v8l-3 7-3-7V5Z" />
      </>
    ),
    hiphop: (
      <>
        <path d="M7 16 12 6l5 10" />
        <path d="M9 13h6" />
      </>
    ),
    lyrical: (
      <>
        <path d="M6 16c4-8 8-8 12 0" />
        <path d="M8 12c2.5-4 5.5-4 8 0" />
      </>
    ),
    contemporary: (
      <>
        <path d="M5 17c3-8 5-10 7-10s4 2 7 10" />
        <path d="M12 7v10" />
      </>
    ),
    preschool: (
      <>
        <circle cx="12" cy="8" r="2.4" />
        <path d="M8 19c.8-3.2 2.2-5 4-5s3.2 1.8 4 5" />
      </>
    ),
    tumbling: (
      <>
        <circle cx="8" cy="14" r="3" />
        <path d="M11 14h7l-2-4" />
      </>
    ),
    team: (
      <>
        <circle cx="8" cy="9" r="2" />
        <circle cx="16" cy="9" r="2" />
        <path d="M4.5 18c.7-2.4 2-3.6 3.5-3.6S10.8 15.6 11.5 18" />
        <path d="M12.5 18c.7-2.4 2-3.6 3.5-3.6s2.8 1.2 3.5 3.6" />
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
.tcd-page { color-scheme: light; }
.tcd-stage {
  background:
    radial-gradient(circle at 80% 12%, rgba(201,164,106,0.18), transparent 28%),
    radial-gradient(circle at 10% 86%, rgba(163,68,98,0.22), transparent 32%),
    linear-gradient(180deg, #1A1218 0%, #120C10 100%);
}
.tcd-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
