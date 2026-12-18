import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { groupLeadServices, type LeadPreview } from "@/lib/preview-leads"

const GROUPS = [
  {
    title: "Plumbing",
    names: [
      "Repair leaks",
      "Water heater change out",
      "Tankless water heaters",
      "Sump pumps and pressure tanks",
      "New construction plumbing",
      "Remodels and replumbing homes",
      "Replace toilets, tubs/showers and sinks",
      "Back-flow prevention",
      "Sewer/water line excavation",
    ],
  },
  {
    title: "Heating and lines",
    names: [
      "Hydronic heating",
      "Boiler installation and change out",
      "Medical gas lines",
      "Air line systems",
    ],
  },
]

export function CoffeyPlumbingPreview({ lead }: { lead: LeadPreview }) {
  const groups = groupLeadServices(lead.services, GROUPS)

  return (
    <div className="min-h-dvh bg-[#F4F1EA] text-[#1A1C19] selection:bg-[#DDD4C4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1C19" foreground="#F4F1EA" accent="#8C1D1D" />
      <div className="h-2 bg-[#8C1D1D]" aria-hidden />

      <header className="border-b border-[#1A1C19]">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <a href="#content" className="text-[12px] font-semibold tracking-[0.18em] uppercase">
              Jim Coffey & Son
            </a>
            <p className="mt-1 text-sm text-[#3E433C]">Plumbing and Heating</p>
          </div>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-right text-lg font-medium tracking-tight underline-offset-4 hover:underline md:block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C1D1D]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto grid max-w-6xl gap-8 px-5 pt-10 pb-8 sm:px-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-end md:pt-14 md:pb-12">
          <p className="text-[clamp(5.5rem,22vw,9.5rem)] leading-[0.8] tracking-[-0.06em] tabular-nums">
            {lead.foundedYear}
          </p>
          <div className="border-t-2 border-[#1A1C19] pt-5">
            <h1 className="text-[clamp(2rem,6vw,3.4rem)] leading-[1.02] tracking-[-0.03em]">
              {lead.legalName ?? lead.businessName}
            </h1>
            <p className="mt-4 max-w-md text-xl leading-snug text-[#3E433C] italic">{lead.tagline}</p>
            <p className="mt-3 text-sm tracking-[0.12em] text-[#3E433C] uppercase">{lead.location}</p>
            <PhoneLink
              phone={lead.phone}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-[#1A1C19] px-5 text-sm font-semibold tracking-wide text-[#F4F1EA] sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C1D1D]"
            >
              {lead.primaryCta}
            </PhoneLink>
          </div>
        </section>

        <section aria-labelledby="coffey-scope" className="border-t border-[#1A1C19]/15">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="coffey-scope" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
              Shop work
            </h2>
            <div className="mt-8 grid gap-12 md:grid-cols-2">
              {groups.map((group) => (
                <div key={group.title}>
                  <h3 className="border-b border-[#8C1D1D] pb-2 text-2xl tracking-[-0.03em]">{group.title}</h3>
                  <ul className="mt-2">
                    {group.items.map((service) => (
                      <li key={service} className="border-b border-[#1A1C19]/10 py-3 text-base leading-snug">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="coffey-counties" className="bg-white">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-14">
            <h2 id="coffey-counties" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
              Counties
            </h2>
            <ul className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {lead.serviceArea.map((place) => (
                <li key={place} className="text-lg tracking-[-0.02em] sm:text-xl">
                  {place}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-label="How the shop works" className="border-t border-[#1A1C19]/15">
          <ol className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-14">
            {lead.differentiators.map((point, index) => (
              <li key={point} className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-[#1A1C19]/10 py-4 text-base leading-relaxed">
                <span className="text-sm text-[#8C1D1D] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span>{point}</span>
              </li>
            ))}
          </ol>
        </section>

        <footer className="bg-[#1A1C19] text-[#F4F1EA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F4F1EA]/60 uppercase">Phone</p>
              <PhoneLink phone={lead.phone} className="mt-2 inline-flex min-h-11 items-center text-2xl tracking-tight underline-offset-4 hover:underline">
                {lead.phone}
              </PhoneLink>
            </div>
            {lead.fax ? (
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F4F1EA]/60 uppercase">Fax</p>
                <p className="mt-2 text-2xl tracking-tight">{lead.fax}</p>
              </div>
            ) : null}
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F4F1EA]/60 uppercase">Shop</p>
              <p className="mt-2 text-sm leading-relaxed text-[#F4F1EA]/85">{lead.address}</p>
              <a href={`mailto:${lead.email}`} className="mt-3 inline-block text-sm break-all text-[#F4F1EA]/85 underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-5 pt-2 pb-28 sm:px-8 md:pb-10">
            <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-relaxed text-[#F4F1EA]/60" />
          </div>
        </footer>
      </main>
    </div>
  )
}
