import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

export function TomsAutoPreview({ lead }: { lead: LeadPreview }) {
  return (
    <div className="min-h-dvh bg-[#F2F0EA] text-[#1A1C1E] selection:bg-[#E4D3B0]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1C1E" foreground="#F2F0EA" accent="#C4841D" />

      <header className="border-b border-[#1A1C1E]">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-4 px-5 py-3.5 text-[11px] font-semibold tracking-[0.16em] uppercase sm:px-8">
          <a href="#content">Tom&apos;s Auto</a>
          <span>{lead.location}</span>
          <PhoneLink
            phone={lead.phone}
            className="hidden underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4841D]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="border-b border-[#1A1C1E]">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-14">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">
              Since {lead.foundedYear} · Apollo, Pennsylvania
            </p>
            <h1 className="mt-4 text-[clamp(2.8rem,11vw,5.8rem)] leading-[0.88] font-semibold tracking-[-0.045em] uppercase">
              Tom&apos;s
              <span className="mt-1 block text-[0.42em] font-medium tracking-[0.12em] text-[#1A1C1E]/70">
                Auto Service
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-snug text-[#3A3D40] md:text-xl">{lead.tagline}</p>
            {lead.hours ? (
              <p className="mt-5 inline-block border border-[#1A1C1E] px-4 py-3 text-sm leading-relaxed">{lead.hours}</p>
            ) : null}
            <PhoneLink
              phone={lead.phone}
              className="mt-8 flex min-h-12 w-full items-center justify-center bg-[#1A1C1E] px-5 text-sm font-semibold tracking-wide text-[#F2F0EA] sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4841D]"
            >
              {lead.primaryCta}
            </PhoneLink>
          </div>
        </section>

        <section className="bg-[#1A1C1E] text-[#F2F0EA]" aria-label="Shop phone">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-7 sm:px-8 md:flex-row md:items-end md:justify-between">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F2F0EA]/70 uppercase">Shop line</p>
            <PhoneLink
              phone={lead.phone}
              className="text-4xl font-semibold tracking-tight underline-offset-4 hover:underline sm:text-5xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4841D]"
            >
              {lead.phone}
            </PhoneLink>
          </div>
          <div className="h-[3px] bg-[#C4841D]" aria-hidden />
        </section>

        <section aria-labelledby="toms-work" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <h2 id="toms-work" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Shop work
          </h2>
          <ol className="mt-4 border-t border-[#1A1C1E]">
            {lead.services.map((service, index) => (
              <li key={service} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 border-b border-[#1A1C1E]/20 py-4">
                <span className="text-xs font-semibold text-[#1A1C1E]/50 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-snug font-medium tracking-[-0.02em]">{service}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="The shop" className="border-t border-[#1A1C1E] bg-white">
          <ul className="mx-auto max-w-6xl">
            {lead.differentiators.map((point, index) => (
              <li key={point} className="grid gap-2 border-b border-[#1A1C1E]/10 px-5 py-5 sm:grid-cols-[7rem_1fr] sm:px-8">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#1A1C1E]/50 uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="toms-area" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <h2 id="toms-area" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Service area
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {lead.serviceArea.map((place) => (
              <li key={place} className="border-t border-[#1A1C1E] pt-3 text-xl font-medium tracking-[-0.02em]">
                {place}
              </li>
            ))}
          </ul>
          {lead.address ? <p className="mt-8 max-w-sm text-sm leading-relaxed text-[#3A3D40]">{lead.address}</p> : null}
        </section>

        <footer className="border-t border-[#1A1C1E] bg-[#1A1C1E] text-[#F2F0EA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F2F0EA]/55 uppercase">Shop</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed">{lead.address}</p> : null}
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F2F0EA]/55 uppercase">Email</p>
              <a href={`mailto:${lead.email}`} className="mt-2 inline-block text-sm break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-5 pb-28 sm:px-8 md:pb-10">
            <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-relaxed text-[#F2F0EA]/60" />
          </div>
        </footer>
      </main>
    </div>
  )
}
