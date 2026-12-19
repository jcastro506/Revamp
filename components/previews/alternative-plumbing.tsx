import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { groupLeadServices, phonesNotOnLocations, type LeadPreview } from "@/lib/preview-leads"

const GROUPS = [
  {
    title: "Plumbing",
    names: [
      "New plumbing, service work, sewers, water mains, and winterizing",
      "Water heaters, pressure tanks, faucets, and toilets",
    ],
  },
  {
    title: "Construction",
    names: [
      "New construction, kitchen and bathroom remodels, and finished basements",
      "Decks, home additions, siding, and roofing",
    ],
  },
]

export function AlternativePlumbingPreview({ lead }: { lead: LeadPreview }) {
  const groups = groupLeadServices(lead.services, GROUPS)
  const extraLines = phonesNotOnLocations(lead)

  return (
    <div className="min-h-dvh bg-[#F2F0EA] text-[#1C2420] selection:bg-[#DDD4C4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2420" foreground="#F2F0EA" accent="#8A4B2F" />
      <div className="h-2 bg-[#8A4B2F]" aria-hidden />

      <header className="border-b border-[#1C2420]">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <a href="#content" className="text-[12px] font-semibold tracking-[0.18em] uppercase">
              Alternative
            </a>
            <p className="mt-1 text-sm text-[#3E433C]">Plumbing and Construction</p>
          </div>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg font-medium tracking-tight underline-offset-4 hover:underline md:block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A4B2F]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 md:pt-14">
          <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">{lead.location}</p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.2rem,7vw,4.2rem)] leading-[1.02] tracking-[-0.03em]">
            {lead.businessName}
          </h1>
          <p className="mt-4 max-w-xl text-xl leading-snug text-[#3E433C] italic">{lead.tagline}</p>
          {lead.principal ? (
            <p className="mt-6 text-3xl tracking-[-0.03em]">{lead.principal}</p>
          ) : null}
          <div className="mt-8 grid gap-3 sm:max-w-xl sm:grid-cols-2">
            <PhoneLink
              phone={lead.phone}
              className="flex min-h-16 flex-col justify-center bg-[#1C2420] px-4 py-3 text-[#F2F0EA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A4B2F]"
            >
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F2F0EA]/65 uppercase">
                {lead.phoneLabel ?? "Phone"}
              </span>
              <span className="mt-1 text-2xl font-semibold tracking-tight">{lead.phone}</span>
            </PhoneLink>
            {extraLines.map((line) => (
              <PhoneLink
                key={line.phone}
                phone={line.phone}
                className="flex min-h-16 flex-col justify-center border border-[#1C2420] px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A4B2F]"
              >
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#1C2420]/60 uppercase">{line.label}</span>
                <span className="mt-1 text-2xl font-semibold tracking-tight">{line.phone}</span>
              </PhoneLink>
            ))}
          </div>
        </section>

        <section aria-labelledby="alt-scope" className="border-t border-[#1C2420]/15">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="alt-scope" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
              Two trades
            </h2>
            <div className="mt-8 grid gap-12 md:grid-cols-2">
              {groups.map((group) => (
                <div key={group.title}>
                  <h3 className="border-b border-[#8A4B2F] pb-2 text-2xl tracking-[-0.03em]">{group.title}</h3>
                  <ul className="mt-2">
                    {group.items.map((service) => (
                      <li key={service} className="border-b border-[#1C2420]/10 py-3 text-base leading-snug">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="How the work is led" className="bg-white">
          <ol className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-14">
            {lead.differentiators.map((point, index) => (
              <li key={point} className="grid grid-cols-[2.25rem_1fr] gap-3 border-b border-[#1C2420]/10 py-4 text-base leading-relaxed">
                <span className="text-sm text-[#8A4B2F] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span>{point}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="alt-area" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 id="alt-area" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Service area
          </h2>
          <p className="mt-3 text-[clamp(2.2rem,7vw,4rem)] leading-[0.98] tracking-[-0.035em]">
            {lead.serviceArea.join(" · ")}
          </p>
        </section>

        <footer className="bg-[#1C2420] text-[#F2F0EA]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F2F0EA]/60 uppercase">Phone</p>
              <PhoneLink phone={lead.phone} className="mt-2 inline-flex min-h-11 items-center text-2xl tracking-tight underline-offset-4 hover:underline">
                {lead.phone}
              </PhoneLink>
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F2F0EA]/60 uppercase">Email</p>
              <a href={`mailto:${lead.email}`} className="mt-2 inline-block text-sm break-all text-[#F2F0EA]/85 underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-5 pt-2 pb-28 sm:px-8 md:pb-10">
            <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-relaxed text-[#F2F0EA]/60" />
          </div>
        </footer>
      </main>
    </div>
  )
}
