"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { PreviewConsultDrawer, PreviewConsultForm, type ConsultTheme } from "@/components/previews/preview-consult"
import { PreviewMotionCss, Reveal, useParallax, usePrefersReducedMotion, useScrollProgress } from "@/components/previews/preview-motion"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"
const SCOPE = "greenele-page"
const TEL = "tel:+12073473111"

const THEME: ConsultTheme = {
  ink: "#1C3324",
  paper: "#F4EFE2",
  accent: "#C47A1A",
  muted: "#4A5A48",
  surface: "#FBF7EE",
  field: "#F4EFE2",
  displayClass: display,
}

const CATEGORIES = [
  { id: "all", label: "The bistro" },
  { id: "dining", label: "Lunch & dinner" },
  { id: "order", label: "Order & gifts" },
] as const

type CategoryId = (typeof CATEGORIES)[number]["id"]

const SERVICE_META: Record<string, { category: Exclude<CategoryId, "all">; icon: IconName; note: string }> = {
  "Vegetarian and vegan lunch": {
    category: "dining",
    icon: "lunch",
    note: "Vegetarian and vegan lunch. Lunch is served Tuesday through Saturday, 11:30 a.m. to 2:30 p.m.",
  },
  "Vegetarian and vegan dinner": {
    category: "dining",
    icon: "dinner",
    note: "Vegetarian and vegan dinner, served daily from 5 to 9:30 p.m.",
  },
  "Online ordering": {
    category: "order",
    icon: "online",
    note: "Online ordering is listed among the bistro offerings.",
  },
  Delivery: {
    category: "order",
    icon: "delivery",
    note: "Delivery is available from Green Elephant Vegetarian Bistro.",
  },
  "Gift certificates": {
    category: "order",
    icon: "gift",
    note: "Gift certificates from the Portland bistro.",
  },
}

type IconName = "lunch" | "dinner" | "online" | "delivery" | "gift"

const LUNCH_WEEK = [
  { day: "Mon", open: false },
  { day: "Tue", open: true },
  { day: "Wed", open: true },
  { day: "Thu", open: true },
  { day: "Fri", open: true },
  { day: "Sat", open: true },
  { day: "Sun", open: false },
] as const

export function GreenElephantVegetarianBistroPortlandPreview({ lead }: { lead: LeadPreview }) {
  const reduced = usePrefersReducedMotion()
  const progress = useScrollProgress(!reduced)
  const parallaxRef = useRef<HTMLDivElement>(null)
  useParallax(parallaxRef, !reduced, 12)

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
        ...(SERVICE_META[name] ?? { category: "dining" as const, icon: "lunch" as const, note: name }),
      })),
    [lead.services],
  )
  const visible = services.filter((service) => category === "all" || service.category === category)

  return (
    <div className={`${SCOPE} min-h-dvh overflow-x-clip bg-[#F4EFE2] text-[#1C3324] selection:bg-[#C47A1A]/25 ${reduced ? "" : "pv-on"}`}>
      <PreviewMotionCss scope={SCOPE} />
      <style>{PAGE_CSS}</style>
      <SkipToContent />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#C47A1A]"
        style={{ transform: `scaleX(${reduced ? 0 : progress})` }}
        aria-hidden
      />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C3324" foreground="#F4EFE2" accent="#C47A1A" />

      <header
        className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled ? "border-[#C47A1A]/25 bg-[#1C3324]/94 shadow-[0_12px_40px_rgba(16,28,18,0.34)] backdrop-blur-md" : "border-white/10 bg-[#1C3324]"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#content" className="inline-flex min-h-11 min-w-0 flex-col justify-center">
            <p className={`${display} truncate text-[1.15rem] leading-none tracking-[-0.03em] text-[#F4EFE2] sm:text-[1.35rem]`}>
              Green Elephant
            </p>
            <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-[#E0B15A] uppercase">Vegetarian bistro · Portland</p>
          </a>
          <nav className="hidden items-center gap-6 text-[13px] text-[#F4EFE2]/78 lg:flex" aria-label="Preview sections">
            <a href="#offerings" className="transition-colors hover:text-[#E0B15A]">
              Offerings
            </a>
            <a href="#hours" className="transition-colors hover:text-[#E0B15A]">
              Hours
            </a>
            <a href="#contact" className="transition-colors hover:text-[#E0B15A]">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex min-h-11 items-center border border-[#E0B15A]/50 px-3 text-[11px] font-semibold tracking-[0.12em] text-[#F4EFE2] uppercase"
            >
              Note
            </button>
            <a href={TEL} className="hidden min-h-11 items-center bg-[#C47A1A] px-3.5 text-[13px] font-semibold text-[#1C3324] sm:inline-flex">
              {lead.phone}
            </a>
          </div>
        </div>
      </header>

      <main id="content">
        <section className="relative isolate overflow-hidden bg-[#1C3324] text-[#F4EFE2]">
          <div className="greenele-leaf pointer-events-none absolute inset-0" aria-hidden />
          <div className="greenele-grain pointer-events-none absolute inset-0" aria-hidden />
          <div
            ref={parallaxRef}
            className="pointer-events-none absolute -top-6 -right-8 hidden h-[26rem] w-[26rem] will-change-transform md:block"
            aria-hidden
          >
            <LeafMark />
          </div>
          <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] md:items-end md:pt-16 md:pb-14">
            <div>
              <p className="pv-hero-in text-[11px] font-semibold tracking-[0.24em] text-[#E0B15A] uppercase">
                Vegetarian restaurant · Arts District · Portland, ME
              </p>
              <h1 className={`${display} pv-hero-in pv-hero-in-2 mt-4 max-w-xl text-[clamp(2.6rem,8vw,5.4rem)] leading-[0.9] tracking-[-0.045em]`}>
                Asian-inspired
                <span className="mt-1 block italic text-[#E0B15A]">vegetarian and vegan.</span>
              </h1>
              <p className="pv-hero-in pv-hero-in-3 mt-6 max-w-lg text-lg leading-relaxed text-[#F4EFE2]/78">{lead.tagline}</p>
              {lead.hours ? (
                <p className="pv-hero-in pv-hero-in-4 mt-5 max-w-xl text-sm leading-relaxed text-[#F4EFE2]/72">{lead.hours}</p>
              ) : null}
              <div className="pv-hero-in pv-hero-in-5 mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={TEL}
                  className="inline-flex min-h-14 items-center justify-center bg-[#C47A1A] px-6 text-base font-semibold tracking-tight text-[#1C3324] transition hover:-translate-y-0.5 hover:bg-[#D98A28]"
                >
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-14 items-center justify-center border border-[#F4EFE2]/30 px-6 text-base font-semibold tracking-tight text-[#F4EFE2] transition hover:-translate-y-0.5 hover:border-[#E0B15A] hover:text-[#E0B15A]"
                >
                  Prepare a bistro note
                </button>
              </div>
            </div>
            <aside className="pv-hero-in pv-hero-in-6 relative border border-[#C47A1A]/40 bg-[#274433]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-[#C47A1A]" aria-hidden />
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E0B15A] uppercase">Founder chef</p>
              <p className={`${display} mt-3 text-3xl tracking-[-0.04em]`}>Dan Sriprasert</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F4EFE2]/72">
                Chef Dan Sriprasert opened Green Elephant Vegetarian Bistro in 2007 in Portland&apos;s Arts District.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE2]/55 uppercase">Bistro</dt>
                  <dd className="mt-1 leading-relaxed">{lead.address}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#F4EFE2]/55 uppercase">Phone</dt>
                  <dd className="mt-1">
                    <a href={TEL} className="inline-flex min-h-11 items-center text-lg font-semibold tracking-tight hover:text-[#E0B15A]">
                      {lead.phone}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
          <ul className="relative mx-auto grid max-w-6xl gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
            {lead.differentiators.map((item) => (
              <li key={item} className="bg-[#1C3324] px-5 py-4 text-[12px] leading-relaxed font-semibold tracking-[0.04em] text-[#F4EFE2]/88 sm:px-6">
                {item}
              </li>
            ))}
          </ul>
        </section>

        {lead.hours ? (
          <section id="hours" className="scroll-mt-24 bg-[#C47A1A] text-[#1C3324]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <Reveal>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Hours</p>
                <p className={`${display} mt-3 max-w-4xl text-2xl leading-snug md:text-3xl`}>{lead.hours}</p>
                <p className="mt-5 text-[11px] font-semibold tracking-[0.16em] uppercase">Lunch</p>
                <ul className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2">
                  {LUNCH_WEEK.map((item) => (
                    <li
                      key={item.day}
                      className={`min-h-16 border px-1 py-2 text-center text-[11px] font-semibold tracking-[0.08em] uppercase sm:text-[12px] ${
                        item.open ? "border-[#1C3324]/40 bg-[#1C3324]/15" : "border-[#1C3324]/15 bg-[#1C3324]/8 text-[#1C3324]/55"
                      }`}
                    >
                      <span className="block">{item.day}</span>
                      <span className="mt-1 block font-medium tracking-normal normal-case">{item.open ? "11:30–2:30" : "Closed"}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm leading-relaxed">Dinner daily 5–9:30 p.m. Walk-in dining.</p>
              </Reveal>
            </div>
          </section>
        ) : null}

        <section id="offerings" aria-labelledby="greenele-offerings" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C47A1A] uppercase">Published offerings</p>
              <h2 id="greenele-offerings" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Lunch, dinner, ordering, delivery, and gift certificates.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A5A48]">
                Filter the published list. This preview does not name dishes or menu items.
              </p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Offering categories">
              {CATEGORIES.map((tab) => {
                const selected = category === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    id={`greenele-tab-${tab.id}`}
                    aria-controls="greenele-panel"
                    onClick={() => setCategory(tab.id)}
                    className={`min-h-11 px-4 text-[13px] font-semibold tracking-[0.08em] uppercase transition ${
                      selected
                        ? "bg-[#1C3324] text-[#F4EFE2]"
                        : "border border-[#1C3324]/15 bg-[#FBF7EE] text-[#1C3324] hover:border-[#C47A1A] hover:text-[#C47A1A]"
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
            <div id="greenele-panel" role="tabpanel" aria-labelledby={`greenele-tab-${category}`} className="mt-8 grid gap-4 sm:grid-cols-2">
              {visible.map((service, index) => (
                <Reveal
                  key={`${category}-${service.name}`}
                  delay={reduced ? 0 : index * 70}
                  as="article"
                  className="group h-full border border-[#1C3324]/10 bg-[#FBF7EE] p-5 shadow-[0_10px_30px_rgba(28,51,36,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#C47A1A]/70"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center border border-[#C47A1A]/40 bg-[#F4EFE2] text-[#C47A1A] transition group-hover:bg-[#1C3324] group-hover:text-[#E0B15A]">
                      <ServiceIcon name={service.icon} />
                    </span>
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#C47A1A] uppercase">
                      {CATEGORIES.find((tab) => tab.id === service.category)?.label}
                    </span>
                  </div>
                  <h3 className={`${display} mt-5 text-[1.45rem] leading-snug tracking-[-0.03em]`}>{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5A48]">{service.note}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="greenele-notes" className="bg-[#1C3324] text-[#F4EFE2]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E0B15A] uppercase">On Congress Street</p>
              <h2 id="greenele-notes" className={`${display} mt-3 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[0.95] tracking-[-0.04em]`}>
                Serving Portland since 2007.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              <Reveal className="border border-white/10 bg-[#274433] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Founder chef</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EFE2]/72">
                  Chef Dan Sriprasert opened the restaurant in 2007.
                </p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 90} className="border border-white/10 bg-[#274433] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>Lonely Planet</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EFE2]/72">Press coverage from Lonely Planet.</p>
              </Reveal>
              <Reveal delay={reduced ? 0 : 180} className="border border-white/10 bg-[#274433] p-6">
                <p className={`${display} text-3xl tracking-[-0.03em]`}>2025</p>
                <p className="mt-3 text-sm leading-relaxed text-[#F4EFE2]/72">One of its soups won a PETA award in 2025.</p>
              </Reveal>
            </div>
            <Reveal className="mt-8">
              <p className="text-sm leading-relaxed text-[#F4EFE2]/70">Walk-in dining in {lead.serviceArea.join(" · ")}.</p>
            </Reveal>
          </div>
        </section>

        <section aria-labelledby="greenele-consult" className="bg-[#E7DCC4]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-20">
            <Reveal className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C47A1A] uppercase">Call the bistro</p>
              <h2 id="greenele-consult" className={`${display} mt-3 text-[clamp(2.1rem,4.5vw,3.3rem)] leading-[0.96] tracking-[-0.04em]`}>
                Call Green Elephant, or prepare a note.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4A5A48]">
                This preview form does not send a request to a server. Use it to prepare a call, or tap the bistro number.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={TEL} className="inline-flex min-h-12 items-center justify-center bg-[#1C3324] px-5 text-sm font-semibold text-[#F4EFE2]">
                  Call {lead.phone}
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex min-h-12 items-center justify-center border border-[#1C3324]/20 px-5 text-sm font-semibold"
                >
                  Open bistro drawer
                </button>
              </div>
            </Reveal>
            <Reveal delay={reduced ? 0 : 80} className="min-w-0">
              <PreviewConsultForm lead={lead} theme={THEME} compact />
            </Reveal>
          </div>
        </section>

        <section id="contact" aria-labelledby="greenele-contact" className="scroll-mt-24 border-t border-[#1C3324]/10 bg-[#FBF7EE]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <Reveal>
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#C47A1A] uppercase">Portland, ME</p>
              <h2 id="greenele-contact" className={`${display} mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[0.95] tracking-[-0.04em]`}>
                608 Congress Street.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <Reveal>
                <article className="h-full border border-[#1C3324]/10 bg-[#F4EFE2] p-6">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#C47A1A] uppercase">Address</p>
                  <p className={`${display} mt-3 text-2xl leading-snug tracking-[-0.03em]`}>{lead.address}</p>
                  <p className="mt-4 text-sm text-[#4A5A48]">Portland&apos;s Arts District. Walk-in dining.</p>
                </article>
              </Reveal>
              <Reveal delay={reduced ? 0 : 70}>
                <article className="h-full border border-[#1C3324]/10 bg-[#1C3324] p-6 text-[#F4EFE2]">
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E0B15A] uppercase">Phone</p>
                  <a href={TEL} className="mt-3 inline-flex min-h-11 items-center text-2xl font-semibold tracking-tight hover:text-[#E0B15A]">
                    {lead.phone}
                  </a>
                  {lead.hours ? <p className="mt-4 text-sm text-[#F4EFE2]/70">{lead.hours}</p> : null}
                </article>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1C3324] text-[#F4EFE2]">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className={`${display} text-2xl tracking-[-0.03em]`}>Green Elephant Vegetarian Bistro</p>
            <p className="mt-2 text-sm text-[#F4EFE2]/65">Portland, ME · Founder chef Dan Sriprasert</p>
          </div>
          <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-7 text-[#F4EFE2]/60 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center" />
        </div>
        <div className="h-28 md:hidden" aria-hidden />
      </footer>

      <PreviewConsultDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} lead={lead} theme={THEME} title="Bistro note" />
    </div>
  )
}

function LeafMark() {
  return (
    <svg viewBox="0 0 420 420" className="h-full w-full text-[#E0B15A]/28" fill="none" aria-hidden>
      <path d="M210 70c70 40 110 110 90 190-70-10-130-60-150-130 20-30 40-50 60-60Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M210 90c-10 70-8 140 20 210" stroke="currentColor" strokeWidth="1.3" />
      <path d="M168 168c28 8 52 28 70 58" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

function ServiceIcon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    lunch: (
      <>
        <circle cx="12" cy="12" r="7" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    dinner: (
      <>
        <path d="M5 16h14" />
        <path d="M7 16c0-5 2-8 5-8s5 3 5 8" />
      </>
    ),
    online: (
      <>
        <rect x="4" y="6" width="16" height="10" />
        <path d="M8 20h8" />
      </>
    ),
    delivery: <path d="M4 15h11V8H4v7Zm11-4h3l2 3v1h-5v-4Z" />,
    gift: (
      <>
        <rect x="5" y="10" width="14" height="9" />
        <path d="M12 10v9M5 13h14" />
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
.greenele-page { color-scheme: light; }
.greenele-leaf {
  background:
    radial-gradient(circle at 18% 16%, rgba(196,122,26,0.22), transparent 32%),
    linear-gradient(180deg, #1C3324 0%, #274433 100%);
}
.greenele-grain::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  opacity: 0.1;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
`
