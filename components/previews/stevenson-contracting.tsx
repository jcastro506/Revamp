import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

export function StevensonContractingPreview({ lead }: { lead: LeadPreview }) {
  return (
    <div className="min-h-dvh bg-[#E6E4DF] text-[#14181C] selection:bg-[#D5D0C6]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#14181C" foreground="#E6E4DF" accent="#C47B1A" />

      <header className="border-b border-[#14181C]">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-4 px-5 py-3.5 font-sans text-[11px] font-semibold tracking-[0.16em] uppercase sm:px-8">
          <a href="#content">Stevenson</a>
          <span>{lead.location}</span>
          <PhoneLink
            phone={lead.phone}
            className="hidden underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C47B1A]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="border-b border-[#14181C]">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-14">
            <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase">
              {lead.legalName ?? lead.businessName}
            </p>
            <p className="mt-2 font-sans text-[11px] font-semibold tracking-[0.18em] uppercase">
              {lead.principal ? `${lead.principal.replace(" ", "\u00A0")} · ` : ""}
              Over 30 years
            </p>
            <h1 className="mt-4 font-sans text-[clamp(3rem,12vw,6.5rem)] leading-[0.86] font-semibold tracking-[-0.045em] uppercase">
              Stevenson
              <span className="mt-1 block text-[0.46em] font-medium tracking-[0.12em] text-[#14181C]/70">
                Contracting
              </span>
            </h1>
            <p className="mt-6 max-w-xl font-sans text-lg leading-snug text-[#2A3138] md:text-xl">{lead.tagline}</p>
            <PhoneLink
              phone={lead.phone}
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center bg-[#14181C] px-5 font-sans text-sm font-semibold tracking-wide text-[#E6E4DF] sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C47B1A]"
            >
              {lead.primaryCta}
            </PhoneLink>
          </div>
        </section>

        <section className="bg-[#14181C] text-[#E6E4DF]" aria-label="Emergency line">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-7 sm:px-8 md:flex-row md:items-end md:justify-between">
            <p className="font-sans text-[11px] font-semibold tracking-[0.2em] text-[#E6E4DF]/70 uppercase">
              24/7 emergency roofing repair
            </p>
            <PhoneLink
              phone={lead.phone}
              className="font-sans text-4xl font-semibold tracking-tight underline-offset-4 hover:underline sm:text-5xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C47B1A]"
            >
              {lead.phone}
            </PhoneLink>
          </div>
          <div className="h-[3px] bg-[#C47B1A]" aria-hidden />
        </section>

        <section aria-labelledby="stevenson-systems" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <h2 id="stevenson-systems" className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase">
            Roof systems
          </h2>
          <ol className="mt-4 border-t border-[#14181C]">
            {lead.services.map((service, index) => (
              <li
                key={service}
                className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 border-b border-[#14181C]/20 py-4 font-sans"
              >
                <span className="text-xs font-semibold text-[#14181C]/50 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-lg leading-snug font-medium tracking-[-0.02em]">{service}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="Credentials" className="border-t border-[#14181C] bg-white">
          <ul className="mx-auto max-w-6xl">
            {lead.differentiators.map((point, index) => (
              <li
                key={point}
                className="grid gap-2 border-b border-[#14181C]/10 px-5 py-5 font-sans sm:grid-cols-[7rem_1fr] sm:px-8"
              >
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#14181C]/50 uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="stevenson-area" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <h2 id="stevenson-area" className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase">
            Service area
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {lead.serviceArea.map((place) => (
              <li key={place} className="border-t border-[#14181C] pt-3 font-sans text-xl font-medium tracking-[-0.02em]">
                {place}
              </li>
            ))}
          </ul>
        </section>

        <footer className="border-t border-[#14181C] bg-[#14181C] text-[#E6E4DF]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 font-sans sm:px-8 md:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E6E4DF]/55 uppercase">Office</p>
              <p className="mt-2 text-sm leading-relaxed">{lead.address}</p>
            </div>
            {lead.fax ? (
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E6E4DF]/55 uppercase">Fax</p>
                <p className="mt-2 text-lg">{lead.fax}</p>
              </div>
            ) : null}
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E6E4DF]/55 uppercase">Email</p>
              <a href={`mailto:${lead.email}`} className="mt-2 inline-block text-sm break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-5 pb-28 sm:px-8 md:pb-10">
            <PreviewCredit slug={lead.slug} className="max-w-md font-sans text-xs leading-relaxed text-[#E6E4DF]/60" />
          </div>
        </footer>
      </main>
    </div>
  )
}
