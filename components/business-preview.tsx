import Link from "next/link"
import { Reveal } from "@/components/home/reveal"
import { ServiceIcon } from "@/components/preview/service-icon"
import { TradeArt } from "@/components/preview/trade-art"
import { AcePreview } from "@/components/previews/ace-plumbing"
import { DbrPreview } from "@/components/previews/dbr-plumbing"
import { DrainBrainPreview } from "@/components/previews/drain-brain"
import { GreatLakesPreview } from "@/components/previews/great-lakes"
import { TyElectricPreview } from "@/components/previews/ty-electric"
import { monogram, previewTheme, shortName } from "@/lib/preview-theme"
import { toTelHref, type BusinessPreview } from "@/lib/previews"
import { SITE_NAME } from "@/lib/site"

function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SamplePreview({ preview }: { preview: BusinessPreview }) {
  const theme = previewTheme(preview)
  const name = shortName(preview.businessName)
  const phoneHref = toTelHref(preview.phone)
  const emergencyHref = preview.emergencyPhone ? toTelHref(preview.emergencyPhone) : undefined
  const auditHref = `/audit?ref=${encodeURIComponent(preview.slug)}`
  const electrical = theme.kind === "electrical"
  // Electricians get a tight, bold sans; plumbers and drain crews a warm serif.
  const display = electrical
    ? "font-sans font-semibold tracking-[-0.045em]"
    : "[font-family:var(--font-preview),serif] font-normal tracking-[-0.03em]"

  return (
    <div className="min-h-screen pb-20 md:pb-0" style={{ background: theme.paper, color: "#121315" }}>
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-black/[0.06] backdrop-blur-xl" style={{ background: `${theme.paper}D9` }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[13px] font-semibold tracking-wide text-white shadow-lg"
              style={{ background: theme.ink, boxShadow: `0 8px 24px -8px ${theme.ink}` }}
            >
              {monogram(preview.businessName)}
            </span>
            <span className="truncate text-[15px] font-semibold tracking-[-0.02em]">{name}</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-black/65 md:flex">
            <a href="#services" className="hover:text-black">Services</a>
            <a href="#why" className="hover:text-black">Why us</a>
            <a href="#areas" className="hover:text-black">Service area</a>
            <a href="#contact" className="hover:text-black">Contact</a>
          </nav>
          <a
            href={phoneHref}
            className="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
            style={{ background: theme.ink }}
          >
            <PhoneIcon />
            <span className="hidden sm:inline">{preview.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="px-3 pt-3 sm:px-4 sm:pt-4">
          <div
            className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] text-white sm:rounded-[36px]"
            style={{ background: `radial-gradient(120% 90% at 85% 40%, ${theme.glow}2E, transparent 55%), ${theme.ink}` }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.7) 1px, transparent 1px)",
                backgroundSize: "56px 56px",
                maskImage: "radial-gradient(70% 70% at 70% 40%, #000, transparent)",
              }}
            />
            <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-6 pt-14 pb-10 sm:px-10 md:grid-cols-[1.15fr_0.85fr] md:gap-10 md:pt-24 md:pb-24">
              <div>
                <Reveal y={14}>
                  <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[13px] text-white/85 backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: theme.glow, boxShadow: `0 0 10px ${theme.glow}` }} />
                    {preview.trade} · {preview.location}
                  </p>
                </Reveal>
                <Reveal delay={0.08}>
                  <h1 className={`mt-6 text-[2.6rem] leading-[1.02] text-balance sm:text-6xl lg:text-[4.4rem] ${display}`}>
                    {preview.tagline}
                  </h1>
                </Reveal>
                <Reveal delay={0.16}>
                  <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={phoneHref}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-4 text-[15px] font-semibold text-black transition hover:brightness-110"
                      style={{ background: theme.glow, boxShadow: `0 12px 40px -10px ${theme.glow}` }}
                    >
                      <PhoneIcon />
                      {preview.primaryCta}
                    </a>
                    <a
                      href="#services"
                      className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-4 text-[15px] font-medium text-white/90 transition hover:border-white/50"
                    >
                      See services
                    </a>
                  </div>
                </Reveal>
                <Reveal delay={0.24}>
                  <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/80">
                    {preview.differentiators.slice(0, 3).map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0" style={{ color: theme.glow }} aria-hidden>
                          <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                        </svg>
                        {point}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
              <Reveal delay={0.1} className="relative mx-auto w-full max-w-[300px] md:max-w-[460px]">
                <TradeArt kind={theme.kind} glow={theme.glow} className="w-full" />
              </Reveal>
            </div>
          </div>
        </section>

        {/* Service area marquee */}
        {preview.serviceArea.length > 2 ? (
          <div className="overflow-hidden py-8 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" aria-hidden>
            <div className="marquee flex w-max gap-10 whitespace-nowrap">
              {[...preview.serviceArea, ...preview.serviceArea].map((place, i) => (
                <span key={i} className={`flex items-center gap-10 text-2xl text-black/45 ${display}`}>
                  {place}
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: theme.ink, opacity: 0.4 }} />
                </span>
              ))}
            </div>
          </div>
        ) : (
          <div className="h-10" />
        )}

        {/* Services */}
        <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 md:py-24">
          <Reveal>
            <h2 className={`max-w-2xl text-4xl leading-[1.05] text-balance sm:text-5xl ${display}`}>
              What we can fix, install and take care of.
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {preview.services.map((service, i) => (
              <Reveal as="li" key={service} delay={(i % 3) * 0.06} y={18} className="h-full">
                <div className="group relative flex h-full items-center gap-4 overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-5 transition duration-500 sm:block sm:p-7 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-2xl transition duration-500 group-hover:opacity-100"
                    style={{ background: `${theme.glow}55` }}
                  />
                  <span
                    className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white"
                    style={{ background: theme.ink }}
                  >
                    <ServiceIcon name={service} />
                  </span>
                  <div className="relative">
                    <p className="hidden text-[11px] font-semibold tracking-[0.18em] text-black/50 sm:mt-8 sm:block">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-sans text-[17px] leading-snug font-semibold tracking-[-0.02em] sm:mt-2 sm:text-xl">{service}</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Why us */}
        <section id="why" className="scroll-mt-24 px-3 sm:px-4">
          <div className="mx-auto grid max-w-[1400px] gap-12 overflow-hidden rounded-[28px] bg-white px-6 py-16 sm:rounded-[36px] sm:px-10 md:grid-cols-2 md:px-16 md:py-24">
            <Reveal>
              <h2 className={`text-4xl leading-[1.05] text-balance sm:text-5xl ${display}`}>
                Why people call <span style={{ color: theme.ink }}>{name}</span> first.
              </h2>
              <a
                href={phoneHref}
                className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
                style={{ background: theme.ink }}
              >
                <PhoneIcon />
                {preview.phone}
              </a>
            </Reveal>
            <ul className="divide-y divide-black/[0.07] border-y border-black/[0.07]">
              {preview.differentiators.map((point, i) => (
                <Reveal as="li" key={point} delay={i * 0.05} y={12} className="flex items-start gap-4 py-5">
                    <span
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                      style={{ background: `${theme.glow}40`, color: theme.ink }}
                    >
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                        <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </span>
                    <span className="text-lg leading-snug tracking-[-0.01em] text-black/80">{point}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* Service area */}
        <section id="areas" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 md:py-24">
          <Reveal>
            <h2 className={`text-4xl leading-[1.05] sm:text-5xl ${display}`}>Where we work</h2>
          </Reveal>
          <ul className="mt-10 flex flex-wrap gap-3">
            {preview.serviceArea.map((place, i) => (
              <Reveal as="li" key={place} delay={i * 0.03} y={10} className="rounded-full border border-black/10 bg-white px-5 py-3 text-[15px] text-black/80">
                {place}
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Call band */}
        <section id="contact" className="scroll-mt-24 px-3 pb-3 sm:px-4 sm:pb-4">
          <div
            className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] px-6 py-16 text-white sm:rounded-[36px] sm:px-10 md:py-24"
            style={{ background: `radial-gradient(90% 120% at 10% 100%, ${theme.glow}33, transparent 60%), ${theme.ink}` }}
          >
            <div className="mx-auto max-w-6xl">
              <Reveal>
                <h2 className={`max-w-2xl text-4xl leading-[1.05] text-balance sm:text-6xl ${display}`}>{/\d/.test(preview.primaryCta) ? "Ready when you are." : `${preview.primaryCta}.`}</h2>
                <a
                  href={phoneHref}
                  className={`mt-8 inline-block text-5xl leading-none tracking-[-0.03em] sm:text-7xl ${display}`}
                  style={{ color: theme.glow }}
                >
                  {preview.phone}
                </a>
              </Reveal>
              <dl className="mt-14 grid gap-8 border-t border-white/15 pt-8 text-[15px] sm:grid-cols-3">
                {preview.emergencyPhone && emergencyHref ? (
                  <div>
                    <dt className="text-xs font-medium tracking-[0.16em] text-white/65 uppercase">Emergency line</dt>
                    <dd className="mt-2">
                      <a href={emergencyHref} className="hover:underline">{preview.emergencyPhone}</a>
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="text-xs font-medium tracking-[0.16em] text-white/65 uppercase">Email</dt>
                  <dd className="mt-2 break-all">
                    <a href={`mailto:${preview.email}`} className="hover:underline">{preview.email}</a>
                  </dd>
                </div>
                {preview.address ? (
                  <div>
                    <dt className="text-xs font-medium tracking-[0.16em] text-white/65 uppercase">Visit</dt>
                    <dd className="mt-2 leading-relaxed">{preview.address}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </div>
        </section>

        <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm text-black/55 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} {preview.businessName}</span>
          <span>
            {preview.sample ? `${preview.businessName} is a fictional example. ` : ""}Homepage concept by{" "}
            <Link href="/" className="font-medium text-black/80 underline-offset-4 hover:underline">
              {SITE_NAME}
            </Link>
          </span>
        </footer>
      </main>

      {/* Concept tag: small, so the page reads as their site, but never mistaken for it. */}
      <Link
        href={auditHref}
        className="fixed right-4 bottom-[88px] z-50 inline-flex items-center gap-2 rounded-full bg-black/85 py-2 pr-4 pl-2 text-[12px] text-white shadow-2xl backdrop-blur transition hover:bg-black md:right-auto md:bottom-5 md:left-5"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-bold text-black">R</span>
        Concept by {SITE_NAME} · Get one
      </Link>

      {/* Phones: the call button stays under the thumb. */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/90 p-3 backdrop-blur-xl md:hidden">
        <a
          href={phoneHref}
          className="flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-[15px] font-semibold text-white"
          style={{ background: theme.ink }}
        >
          <PhoneIcon />
          Call {preview.phone}
        </a>
      </div>
    </div>
  )
}

export function BusinessPreviewSite({ preview }: { preview: BusinessPreview }) {
  switch (preview.design) {
    case "ace":
      return <AcePreview preview={preview} />
    case "ty-electric":
      return <TyElectricPreview preview={preview} />
    case "great-lakes":
      return <GreatLakesPreview preview={preview} />
    case "dbr":
      return <DbrPreview preview={preview} />
    case "drain-brain":
      return <DrainBrainPreview preview={preview} />
    default:
      return <SamplePreview preview={preview} />
  }
}
