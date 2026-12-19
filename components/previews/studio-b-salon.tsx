import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"

export function StudioBSalonPreview({ lead }: { lead: LeadPreview }) {
  return (
    <div className="min-h-dvh bg-[#F8F5F0] text-[#1C1816] selection:bg-[#E8D5D4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C1816" foreground="#F8F5F0" accent="#6B3038" />

      <header className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4 sm:px-6">
        <a href="#content" className="text-[11px] font-semibold tracking-[0.22em] uppercase">
          Studio B
        </a>
        <PhoneLink
          phone={lead.phone}
          className="hidden text-sm tracking-wide underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B3038]"
        >
          {lead.phone}
        </PhoneLink>
      </header>

      <main id="content">
        <section className="mx-auto max-w-3xl px-5 pt-8 pb-4 text-center sm:px-6 md:pt-14">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase">Shreveport, Louisiana</p>
          <h1 className={`${display} mt-5 text-[clamp(3.4rem,14vw,6.2rem)] leading-[0.88] tracking-[-0.03em]`}>Studio B</h1>
          <p className="mt-3 text-[15px] font-medium tracking-[0.22em] uppercase">Salon</p>
          <div className="mx-auto mt-6 h-px w-16 bg-[#6B3038]" aria-hidden />
          <p className={`${display} mx-auto mt-6 max-w-md text-xl leading-snug text-[#3A342C] italic`}>{lead.tagline}</p>
          {lead.hours ? <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-[#3A342C]">{lead.hours}</p> : null}
          <PhoneLink
            phone={lead.phone}
            className="mt-8 inline-flex min-h-12 items-center justify-center px-2 text-2xl tracking-tight underline decoration-[#6B3038] decoration-1 underline-offset-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B3038]"
          >
            {lead.phone}
          </PhoneLink>
          <p className="mt-2 text-[11px] font-semibold tracking-[0.18em] uppercase">{lead.primaryCta}</p>
        </section>

        <section aria-labelledby="studiob-services" className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
          <h2 id="studiob-services" className="text-center text-[11px] font-semibold tracking-[0.22em] uppercase">
            In the chair
          </h2>
          <ul className="mt-6 border-t border-[#1C1816]/15">
            {lead.services.map((service) => (
              <li key={service} className="border-b border-[#1C1816]/10 py-4 text-center text-lg leading-snug">
                {service}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="The salon" className="mx-auto max-w-3xl px-5 py-6 sm:px-6">
          <ul className="space-y-4 border-t border-[#1C1816]/15 pt-8 text-center">
            {lead.differentiators.map((point) => (
              <li key={point} className="text-lg leading-relaxed text-[#2A261F]">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="studiob-place" className="mx-auto max-w-3xl px-5 py-10 text-center sm:px-6">
          <h2 id="studiob-place" className="text-[11px] font-semibold tracking-[0.22em] uppercase">
            The salon
          </h2>
          {lead.address ? <p className="mt-4 text-lg leading-relaxed">{lead.address}</p> : null}
          <p className="mt-2 text-sm tracking-[0.08em] text-[#3A342C]">{lead.serviceArea.join(" · ")}</p>
        </section>

        <footer className="mx-auto max-w-3xl px-5 pt-2 pb-28 text-center sm:px-6 md:pb-12">
          <div className="mx-auto h-px w-16 bg-[#6B3038]" aria-hidden />
          <a href={`mailto:${lead.email}`} className="mt-6 inline-block text-sm break-all underline-offset-4 hover:underline">
            {lead.email}
          </a>
          <PreviewCredit slug={lead.slug} className="mx-auto mt-8 max-w-md text-xs leading-relaxed text-[#1C1816]/60" />
        </footer>
      </main>
    </div>
  )
}
