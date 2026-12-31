"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "caboose-page"
const TEL = "tel:+14067280833"

const THEME: ConsultTheme = {
  ink: "#1C1916",
  paper: "#F4E8D0",
  accent: "#8B2E2A",
  muted: "#4A4038",
  surface: "#FBF4E6",
  field: "#F4E8D0",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "All of the shop" },
  { id: "drinks", label: "Drinks & snacks" },
  { id: "service", label: "Drive-up & cart" },
  { id: "gifts", label: "Gift cards" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Espresso drinks": {
    category: "drinks",
    icon: "espresso",
    note: "Espresso drinks from The Loose Caboose in Missoula.",
  },
  Coffee: {
    category: "drinks",
    icon: "coffee",
    note: "Coffee from the locally owned Missoula shop.",
  },
  "Other beverages and snacks": {
    category: "drinks",
    icon: "snack",
    note: "Other beverages and snacks at The Loose Caboose.",
  },
  "Drive-up service": {
    category: "service",
    icon: "drive",
    note: "Drive-up service. The Loose Caboose has five drive-up locations.",
  },
  "Mobile coffee cart": {
    category: "service",
    icon: "cart",
    note: "Mobile coffee cart at the Saturday Clark Fork Market.",
  },
  "Gift cards": {
    category: "gifts",
    icon: "gift",
    note: "Gift cards from The Loose Caboose.",
  },
}

type IconName = "espresso" | "coffee" | "snack" | "drive" | "cart" | "gift"

const BROOKS_HOURS = [
  { day: "Monday–Saturday", time: "5:30 a.m.–6:00 p.m." },
  { day: "Sunday", time: "6:30 a.m.–5:00 p.m." },
] as const

export function TheLooseCaboosePreview({ lead }: { lead: LeadPreview }) {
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
        ...(SERVICE_META[name] ?? { category: "drinks" as const, icon: "coffee" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4E8D0] text-[#1C1916] selection:bg-[#8B2E2A]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C4A05A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.legalName ?? lead.businessName} background="#1C1916" foreground="#F4E8D0" accent="#C4A05A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C4A05A]/25 bg-[#8B2E2A]/94 shadow-[0_12px_40px_rgba(80,20,18,0.28)] backdrop-blur-md" : "border-white/10 bg-[#8B2E2A]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.1rem] leading-none tracking-[-0.03em] text-[#F4E8D0] sm:text-[1.35rem]`}>
              The Loose Caboose
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#F0D7A0] uppercase">Coffee · Missoula, MT</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4E8D0]/80 lg:flex" aria-label="Preview sections">
            <a href="#services" className="transition-colors hover:text-[#F0D7A0]">
              The shop
            </a>
            <a href="#hours" className="transition-colors hover:text-[#F0D7A0]">
              Hours
            </a>
            <a href="#kindness" className="transition-colors hover:text-[#F0D7A0]">
              Cup of Kindness
            </a>
            <a href="#contact" className="transition-colors hover:text-[#F0D7A0]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#F0D7A0]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4E8D0] uppercase transition hover:border-[#F0D7A0] hover:bg-[#F0D7A0]/10"
            >
              <span className="sm:hidden">Form</span>
              <span className="hidden sm:inline">Preview form</span>
            </button>
            <a
              href={TEL}
              className="hidden min-h-11 items-center bg-[#F4E8D0] px-3.5 text-[13px] font-semibold tracking-tight text-[#8B2E2A] transition hover:bg-[#FBF4E6] sm:inline-flex"
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C1916] text-[#F4E8D0]">
          <div className="caboose-rail pointer-events-none absolute inset-0" aria-hidden />
          <div className="caboose-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-6 -right-8 hidden h-[30rem] w-[30rem] will-change-transform md:block"
            aria-hidden
          >
            <CabooseMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#C4A05A] uppercase">
                Coffee shop · Missoula, MT · Since 1994
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.7rem,8vw,5.5rem)] leading-[0.9] tracking-[-0.045em]`}>
                Drive-up coffee
                <span className="mt-2 block italic text-[#F0D7A0]">with a railroad history.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4E8D0]/78">
                The Loose Caboose is locally owned by founder Malcolm Lowe. Founded in 1994, the Missoula shop has five
                drive-up locations plus a mobile cart at the Saturday Clark Fork Market.
              </p>
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap bg-[#C4A05A] px-6 text-base font-semibold tracking-tight text-[#1C1916] transition hover:-translate-y-0.5 hover:bg-[#D4B06A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4E8D0]/30 px-6 text-base font-semibold tracking-tight text-[#F4E8D0] transition hover:-translate-y-0.5 hover:border-[#C4A05A] hover:text-[#C4A05A]"
                >
                  Preview demo form
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C4A05A]/35 bg-[#2A2420]/88 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#8B2E2A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C4A05A] uppercase">S. Reserve St.</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Suite B</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F4E8D0]/75">{lead.address}</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4E8D0]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="whitespace-nowrap text-lg font-semibold tracking-tight hover:text-[#C4A05A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4E8D0]/55 uppercase">Founded</dt>
                  <dd className="mt-1">1994 by Malcolm Lowe</dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C1916] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F4E8D0]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="hours" aria-labelledby="caboose-hours" className="scroll-mt-24 bg-[#8B2E2A] text-[#F4E8D0]">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4E8D0]/75 uppercase">Hours vary by location</p>
              <h2 id="caboose-hours" className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>
                Brooks location hours
              </h2>
              {lead.hours ? <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#F4E8D0]/80">{lead.hours}</p> : null}
            </Reveal>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {BROOKS_HOURS.map((row, index) => (
                <Reveal key={row.day} delay={reduced ? 0 : index * 60} as="li" className="border border-[#F4E8D0]/20 bg-[#1C1916]/25 px-5 py-4">
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase">{row.day}</p>
                  <p className={`${display} mt-2 text-2xl leading-snug`}>{row.time}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" aria-labelledby="caboose-services" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B2E2A] uppercase">The shop</p>
              <h2 id="caboose-services" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Espresso, coffee, drive-up, and the Saturday cart.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4038]">
                Filter the published offerings. Every item listed here is taken from The Loose Caboose.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Shop offerings">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`caboose-tab-${tab.id}`}
                    aria-controls="caboose-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[12px] font-semibold tracking-[0.06em] uppercase transition sm:text-[13px] ${
                      selected ? "bg-[#1C1916] text-[#F4E8D0]" : "border border-[#1C1916]/15 bg-[#FBF4E6] hover:border-[#8B2E2A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="caboose-panel"
              role="tabpanel"
              aria-labelledby={`caboose-tab-${category}`}
              className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C1916]/10 bg-[#FBF4E6] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#8B2E2A]/60"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#8B2E2A]/35 bg-[#F4E8D0] text-[#8B2E2A] transition group-hover:bg-[#1C1916] group-hover:text-[#C4A05A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8B2E2A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4038]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="kindness" aria-labelledby="caboose-kindness" className="scroll-mt-24 bg-[#1C1916] text-[#F4E8D0]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <div className="grid items-stretch gap-0 border border-[#C4A05A]/30 bg-[#2A2420] md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
                <div className="flex flex-col justify-center border-b border-dashed border-[#C4A05A]/35 p-7 md:border-r md:border-b-0 md:p-10">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4A05A] uppercase">Once a month</p>
                  <p className={`${display} mt-5 text-[clamp(3.4rem,10vw,6rem)] leading-none tracking-[-0.06em] text-[#F0D7A0]`}>
                    50¢
                  </p>
                  <p className="mt-3 text-lg text-[#F4E8D0]/75">From every drink sold that day</p>
                </div>
                <div className="p-7 md:p-10">
                  <h2 id="caboose-kindness" className={`${display} text-[clamp(2rem,4vw,3.1rem)] leading-[0.98] tracking-[-0.04em]`}>
                    Cup of Kindness.
                  </h2>
                  <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F4E8D0]/78">
                    Once a month, 50 cents from every drink sold that day goes to local charities. The Loose Caboose
                    keeps a monthly Cup of Kindness charity day.
                  </p>
                </div>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal className="border border-white/12 bg-[#2A2420] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A05A] uppercase">Drive-up</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Five drive-up locations</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4E8D0]/72">Drive-up service in Missoula.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 80} className="border border-white/12 bg-[#2A2420] p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A05A] uppercase">Saturday market</p>
                <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>Clark Fork Market</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4E8D0]/72">
                  Mobile coffee cart at the Saturday Clark Fork Market.
                </p>
              </Reveal>
            </div>
            <Reveal className="mt-10">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#C4A05A] uppercase">Service area</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.03em]`}>{lead.serviceArea.join(" · ")}</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="caboose-consult" className="bg-[#E8D7B8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B2E2A] uppercase">Call the shop</p>
              <h2 id="caboose-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call The Loose Caboose, or prepare a preview note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A4038]">
                This preview form does not send a request to a server. Call {lead.phone} to reach The Loose Caboose
                directly.
              </p>
              <a href={TEL} className="mt-6 inline-flex min-h-12 items-center justify-center whitespace-nowrap bg-[#1C1916] px-5 text-sm font-semibold text-[#F4E8D0]">
                Call {lead.phone}
              </a>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="caboose-contact" className="scroll-mt-24 border-t border-[#1C1916]/10 bg-[#FBF4E6]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8B2E2A] uppercase">Missoula, MT</p>
              <h2 id="caboose-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                3490 S. Reserve St.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal>
                <article className="h-full border border-[#1C1916]/10 bg-[#F4E8D0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B2E2A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A4038]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C1916]/10 bg-[#1C1916] p-6 text-[#F4E8D0]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4A05A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center whitespace-nowrap text-2xl font-semibold tracking-tight hover:text-[#C4A05A]">
                    {lead.phone}
                  </a>
                  <p className="mt-4 text-sm text-[#F4E8D0]/65">The Loose Caboose</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 140}>
                <article className="h-full border border-[#1C1916]/10 bg-[#F4E8D0] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#8B2E2A] uppercase">Brooks location hours</p>
                  {lead.hours ? <p className={`${display} mt-3 text-xl leading-snug tracking-[-0.03em]`}>{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C1916] text-[#F4E8D0]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>The Loose Caboose</p>
            <p className="mt-2 text-sm text-[#F4E8D0]/65">Missoula, MT · Founded in 1994 by Malcolm Lowe</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4E8D0]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Shop preview note" />
    </div>
  )
}

function CabooseMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#C4A05A]/30" fill="none" aria-hidden>
      <path d="M70 250h280v70H70z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M110 250v-70h200v70" stroke="currentColor" strokeWidth="1.4" />
      <path d="M150 180v-36h120v36" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="130" cy="330" r="18" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="290" cy="330" r="18" stroke="currentColor" strokeWidth="1.4" />
      <path d="M40 348h340" stroke="currentColor" strokeWidth="1.2" />
      <path d="M148 210h40v40h-40zM232 210h40v40h-40z" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    espresso: (
      <>
        <path d="M7 8h8v8a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V8Z" />
        <path d="M15 10h2.5a2 2 0 0 1 0 4H15" />
        <path d="M8 19h8" />
      </>
    ),
    coffee: <path d="M7 8h8v9H7zM15 10h3v5h-3M8 19h8" />,
    snack: (
      <>
        <path d="M5 10h14v8H5z" />
        <path d="M8 10V8h8v2" />
      </>
    ),
    drive: (
      <>
        <path d="M4 14h16l-1.5-5H5.5L4 14Z" />
        <circle cx="7.5" cy="17.5" r="1.2" />
        <circle cx="16.5" cy="17.5" r="1.2" />
      </>
    ),
    cart: (
      <>
        <path d="M5 7h3l2 9h8l2-6H9" />
        <circle cx="11" cy="19" r="1.2" />
        <circle cx="17" cy="19" r="1.2" />
      </>
    ),
    gift: (
      <>
        <rect x="5" y="10" width="14" height="9" />
        <path d="M5 13h14M12 10v9" />
        <path d="M12 10c-2-3-5-3-5-1s3 2 5 1c2-3 5-3 5-1s-3 2-5 1" />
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
.caboose-page { color-scheme: light; }
.caboose-rail {
  background:
    radial-gradient(circle at 82% 10%, rgba(196,160,90,0.16), transparent 30%),
    repeating-linear-gradient(90deg, rgba(196,160,90,0.08) 0 2px, transparent 2px 28px),
    linear-gradient(180deg, #1C1916 0%, #141210 100%);
}
.caboose-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.09;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
