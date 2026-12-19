import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"

export function HairAndNailDepotPreview({ lead }: { lead: LeadPreview }) {
  const hair = lead.services.find((service) => service.toLowerCase().includes("hair"))
  const nails = lead.services.find((service) => service.toLowerCase().includes("nail") || service.toLowerCase().includes("manicure"))
  const rest = lead.services.filter((service) => service !== hair && service !== nails)

  return (
    <div className="min-h-dvh bg-[#F7F3EC] text-[#2A221C] selection:bg-[#E8D3C4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A221C" foreground="#F7F3EC" accent="#A24B32" />

      <header className="border-b border-[#2A221C]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className={`${display} text-lg tracking-[-0.03em] italic`}>
            The Depot
          </a>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A24B32]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 md:pt-16">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            High Springs, Florida{lead.foundedYear ? ` · Since ${lead.foundedYear}` : ""}
          </p>
          <h1 className={`${display} mt-4 max-w-4xl text-[clamp(2.6rem,9vw,5rem)] leading-[0.94] tracking-[-0.035em]`}>
            The Hair and Nail Depot
          </h1>
          <p className={`${display} mt-5 max-w-xl text-2xl leading-snug text-[#4A3B34] italic`}>{lead.tagline}</p>
          {lead.established ? <p className="mt-3 max-w-xl text-base leading-relaxed text-[#4A3B34]">{lead.established}</p> : null}
          <PhoneLink
            phone={lead.phone}
            className="mt-8 flex min-h-14 w-full max-w-sm flex-col justify-center bg-[#A24B32] px-5 text-[#F7F3EC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A221C]"
          >
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F7F3EC]/75 uppercase">{lead.primaryCta}</span>
            <span className="mt-1 text-2xl font-semibold tracking-tight">{lead.phone}</span>
          </PhoneLink>
        </section>

        <section aria-label="Hair and nails" className="border-y border-[#2A221C]/12">
          <div className="mx-auto grid max-w-6xl md:grid-cols-2">
            {hair ? (
              <article className="border-b border-[#2A221C]/12 px-5 py-8 sm:px-8 md:border-r md:border-b-0">
                <h2 className={`${display} text-4xl italic tracking-[-0.03em]`}>Hair</h2>
                <p className="mt-4 text-lg leading-snug">{hair}</p>
              </article>
            ) : null}
            {nails ? (
              <article className="px-5 py-8 sm:px-8">
                <h2 className={`${display} text-4xl italic tracking-[-0.03em]`}>Nails</h2>
                <p className="mt-4 text-lg leading-snug">{nails}</p>
              </article>
            ) : null}
          </div>
        </section>

        {rest.length > 0 ? (
          <section aria-label="The salon" className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
            <ul className="space-y-3">
              {rest.map((service) => (
                <li key={service} className="text-lg leading-snug">
                  {service}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {lead.hours ? (
          <section aria-labelledby="depot-hours" className="bg-[#EFE4D6]">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
              <h2 id="depot-hours" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
                Hours
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed">{lead.hours}</p>
            </div>
          </section>
        ) : null}

        <section aria-label="Main Street" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <ul className="grid gap-6 sm:grid-cols-2">
            {lead.differentiators.map((point) => (
              <li key={point} className="border-t border-[#2A221C]/20 pt-4 text-base leading-relaxed">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="depot-area" className="border-t border-[#2A221C]/12">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <h2 id="depot-area" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
              Service area
            </h2>
            <p className={`${display} mt-3 text-3xl leading-snug italic tracking-[-0.03em] md:text-4xl`}>
              {lead.serviceArea.join(" · ")}
            </p>
            {lead.address ? <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#4A3B34]">{lead.address}</p> : null}
          </div>
        </section>

        <footer className="border-t border-[#2A221C]/15">
          <div className="mx-auto max-w-6xl px-5 pt-10 pb-28 sm:px-8 md:pb-10">
            <a href={`mailto:${lead.email}`} className="text-sm break-all underline-offset-4 hover:underline">
              {lead.email}
            </a>
            <PreviewCredit slug={lead.slug} className="mt-8 max-w-md text-xs leading-relaxed text-[#2A221C]/65" />
          </div>
        </footer>
      </main>
    </div>
  )
}
