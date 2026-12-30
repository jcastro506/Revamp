"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "chickenhut-page"
const TEL = "tel:+19196825697"

const THEME: ConsultTheme = {
  ink: "#2A140C",
  paper: "#F6E6C8",
  accent: "#C4451A",
  muted: "#5C3A28",
  surface: "#FBF1DC",
  field: "#F6E6C8",
  displayClass: display,
}

const CATEGORIES = [
  { id: "kitchen", label: "Kitchen" },
  { id: "catering", label: "Catering" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: CategoryId; icon: IconName; note: string }> = {
  "Soul food": {
    category: "kitchen",
    icon: "plate",
    note: "Soul food is on the published kitchen list at The Chicken Hut.",
  },
  "Fried chicken": {
    category: "kitchen",
    icon: "chicken",
    note: "Fried chicken is a named kitchen service. Eater named the restaurant among America's best fried chicken spots in 2022.",
  },
  Barbecue: {
    category: "kitchen",
    icon: "smoke",
    note: "Barbecue is listed with the restaurant's kitchen work.",
  },
  Lunch: {
    category: "kitchen",
    icon: "clock",
    note: "Lunch is served Monday through Friday, 11:30 AM to 2 PM.",
  },
  Catering: {
    category: "catering",
    icon: "tray",
    note: "Catering is a published service alongside the Durham lunch kitchen.",
  },
}

type IconName = "plate" | "chicken" | "smoke" | "clock" | "tray"

export function TheChickenHutPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 18)

  const [category, setCategory] = useState<CategoryId>("kitchen")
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
        ...(SERVICE_META[name] ?? { category: "kitchen" as const, icon: "plate" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F6E6C8] text-[#2A140C] selection:bg-[#C4451A]/28 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#E8B84A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A140C" foreground="#F6E6C8" accent="#E8B84A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#E8B84A]/25 bg-[#2A140C]/94 shadow-[0_12px_40px_rgba(20,8,4,0.32)] backdrop-blur-md" : "border-white/10 bg-[#2A140C]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="min-w-0">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F6E6C8] sm:text-[1.35rem]`}>
              The Chicken Hut
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E8B84A] uppercase">Durham · Since 1957</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F6E6C8]/78 lg:flex" aria-label="Preview sections">
            <a href="#kitchen" className="transition-colors hover:text-[#E8B84A]">
              Kitchen
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E8B84A]">
              Lunch hours
            </a>
            <a href="#house" className="transition-colors hover:text-[#E8B84A]">
              The house
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E8B84A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E8B84A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F6E6C8] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#E8B84A] px-3.5 text-[13px] font-semibold text-[#2A140C] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#2A140C] text-[#F6E6C8]">
          <div className="chickenhut-heat pointer-events-none absolute inset-0" aria-hidden />
          <div className="chickenhut-grain pointer-events-none absolute inset-0" aria-hidden />
          <div ref={parallaxRef} className="pointer-events-none absolute -top-10 -right-8 hidden h-[32rem] w-[32rem] will-change-transform md:block" aria-hidden>
            <SkilletMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E8B84A] uppercase">
                Soul food restaurant & catering · Durham, NC
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(3rem,9.4vw,6.1rem)] leading-[0.88] tracking-[-0.045em]`}>
                Weekday lunch
                <span className="mt-1 block italic text-[#E8B84A]">on Fayetteville Street.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F6E6C8]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#F6E6C8]/72">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#E8B84A] px-6 text-base font-semibold tracking-tight text-[#2A140C] transition hover:-translate-y-0.5 hover:bg-[#F0C86A]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F6E6C8]/30 px-6 text-base font-semibold tracking-tight text-[#F6E6C8] transition hover:-translate-y-0.5 hover:border-[#E8B84A] hover:text-[#E8B84A]"
                >
                  Prepare a lunch note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#E8B84A]/35 bg-[#3A1C12]/82 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-sm">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#E8B84A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8B84A] uppercase">Founded 1957</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Claiborne Tapp Jr.</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F6E6C8]/72">Founder of The Chicken Hut. Family-run by the Tapp family.</p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E6C8]/55 uppercase">Address</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F6E6C8]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#E8B84A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#2A140C] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F6E6C8]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#C4451A] text-[#F6E6C8]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F6E6C8]/80 uppercase">Lunch hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="kitchen" aria-labelledby="chickenhut-kitchen" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4451A] uppercase">Published list</p>
              <h2 id="chickenhut-kitchen" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Soul food, fried chicken, barbecue, lunch, and catering.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C3A28]">
                Switch between the kitchen list and catering. Every item here is taken from the restaurant&apos;s verified services.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Kitchen and catering">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`chickenhut-tab-${tab.id}`}
                    aria-controls="chickenhut-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#2A140C] text-[#F6E6C8]"
                        : "border border-[#2A140C]/15 bg-[#FBF1DC] text-[#2A140C] hover:border-[#C4451A] hover:text-[#C4451A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div
              id="chickenhut-panel"
              role="tabpanel"
              aria-labelledby={`chickenhut-tab-${category}`}
              className={`mt-8 grid gap-4 ${category === "catering" ? "md:grid-cols-1" : "sm:grid-cols-2"}`}
            >
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className={`group h-full border p-5 shadow-[0_10px_30px_rgba(42,20,12,0.04)] transition duration-300 hover:-translate-y-1 ${
                    category === "catering"
                      ? "border-[#C4451A]/30 bg-[#F3D7A4] md:p-8"
                      : "border-[#2A140C]/10 bg-[#FBF1DC] hover:border-[#C4451A]/70"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C4451A]/40 bg-[#F6E6C8] text-[#C4451A] transition group-hover:bg-[#2A140C] group-hover:text-[#E8B84A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C4451A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C3A28]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="house" aria-labelledby="chickenhut-house" className="scroll-mt-24 bg-[#2A140C] text-[#F6E6C8]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E8B84A] uppercase">The house</p>
              <h2 id="chickenhut-house" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Serving Durham since 1957.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#3A1C12] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>1957</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6E6C8]/72">
                  Founded in 1957 by Claiborne Tapp Jr. The restaurant remains family-run by the Tapp family.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#3A1C12] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Durham</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6E6C8]/72">
                  The restaurant&apos;s website describes it as the second oldest continually operating restaurant in Durham.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#3A1C12] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Eater, 2022</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F6E6C8]/72">
                  Named among America&apos;s best fried chicken spots by Eater in 2022.
                </p>
              </Reveal>
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#F6E6C8]/70">
                Service area: {lead.serviceArea.join(" · ")}
              </p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="chickenhut-consult" className="bg-[#EBD3A4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4451A] uppercase">Call ahead</p>
              <h2 id="chickenhut-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call the restaurant, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#5C3A28]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the restaurant number
                to speak with The Chicken Hut directly.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#2A140C] px-5 text-sm font-semibold text-[#F6E6C8]">
                  Call {lead.phone}
                </a>
                <button type="button" onClick={() => setDrawerOpen(true)} className="inline-flex min-h-12 items-center justify-center border border-[#2A140C]/20 px-5 text-sm font-semibold">
                  Open lunch drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="chickenhut-contact" className="scroll-mt-24 border-t border-[#2A140C]/10 bg-[#FBF1DC]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C4451A] uppercase">Durham, NC</p>
              <h2 id="chickenhut-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                Find the restaurant on Fayetteville Street.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#2A140C]/10 bg-[#F6E6C8] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C4451A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#5C3A28]">{lead.serviceArea.join(" · ")}</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#2A140C]/10 bg-[#2A140C] p-6 text-[#F6E6C8]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8B84A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E8B84A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm text-[#F6E6C8]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#2A140C] text-[#F6E6C8]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>The Chicken Hut</p>
            <p className="mt-2 text-sm text-[#F6E6C8]/65">Durham, NC · Serving Durham since 1957</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F6E6C8]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-24 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Lunch note" />
    </div>
  )
}

function SkilletMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E8B84A]/28" fill="none" aria-hidden>
      <circle cx="210" cy="210" r="118" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="210" cy="210" r="78" stroke="currentColor" strokeWidth="1.1" />
      <path d="M328 210h52" stroke="currentColor" strokeWidth="2.2" />
      <path d="M168 168c18-28 66-28 84 0" stroke="currentColor" strokeWidth="1.3" />
      <path d="M176 248c22 18 46 18 68 0" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    plate: <path d="M5 13c0 4 14 4 14 0M8 13c0-4 8-4 8 0" />,
    chicken: <path d="M8 16c0-5 3-9 8-9 0 4-2 6-2 9H8Zm8-9c2 0 4 2 4 4" />,
    smoke: <path d="M8 18h8M9 18V11c0-3 6-3 6 0v7M10 8c0-2 4-2 4 0" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    tray: <path d="M5 10h14v8H5zM8 10V8h8v2" />,
  }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      {paths[name]}
    </svg>
  )
}

const PAGE_CSS = `
.chickenhut-page { color-scheme: light; }
.chickenhut-heat {
  background:
    radial-gradient(circle at 16% 18%, rgba(196,69,26,0.28), transparent 34%),
    radial-gradient(circle at 84% 10%, rgba(232,184,74,0.16), transparent 28%),
    linear-gradient(180deg, #2A140C 0%, #3A1C12 100%);
}
.chickenhut-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
