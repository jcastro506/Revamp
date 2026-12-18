import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { groupLeadServices, type LeadPreview } from "@/lib/preview-leads"

const GROUPS = [
  {
    title: "Accounting",
    names: [
      "Accounting services and financial statements",
      "Audits, reviews, and compilations",
      "Monthly bookkeeping / write-up (in-house and remote access)",
    ],
  },
  {
    title: "Tax",
    names: [
      "Individual and business income tax planning and preparation",
      "Estate and trust tax preparation",
      "IRS and state audit representation",
      "Payroll reporting and sales tax services",
    ],
  },
  {
    title: "Planning",
    names: [
      "QuickBooks setup, support, and training (plus MAS 200)",
      "Business startup services, entity selection, succession planning, and M&A",
      "Estate planning and retirement planning",
    ],
  },
]

export function AtAllenPreview({ lead }: { lead: LeadPreview }) {
  const groups = groupLeadServices(lead.services, GROUPS)

  return (
    <div className="min-h-dvh bg-[#F6F3EC] text-[#1C1915] selection:bg-[#E4D8C8]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C1915" foreground="#F6F3EC" accent="#6E2F2C" />

      <header className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4 sm:px-6">
        <a href="#content" className="text-[11px] font-semibold tracking-[0.22em] uppercase">
          A.T. Allen & Company
        </a>
        <PhoneLink
          phone={lead.phone}
          className="hidden text-sm tracking-wide underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E2F2C]"
        >
          {lead.phone}
        </PhoneLink>
      </header>

      <main id="content">
        <section className="mx-auto max-w-3xl px-5 pt-8 pb-4 text-center sm:px-6 md:pt-14">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase">Raleigh, North Carolina</p>
          <h1 className="mt-5 text-[clamp(3.1rem,12vw,5.8rem)] leading-[0.9] tracking-[-0.03em]">A.T. Allen</h1>
          <p className="mt-3 text-[15px] font-medium tracking-[0.22em] uppercase">& Company, L.L.P.</p>
          <div className="mx-auto mt-6 h-px w-16 bg-[#6E2F2C]" aria-hidden />
          <div className="mx-auto mt-1 h-px w-16 bg-[#6E2F2C]" aria-hidden />
          <p className="mx-auto mt-6 max-w-md text-xl leading-snug text-[#3A342C] italic">{lead.tagline}</p>
          <PhoneLink
            phone={lead.phone}
            className="mt-8 inline-flex min-h-12 items-center justify-center px-2 text-2xl tracking-tight underline decoration-[#6E2F2C] decoration-1 underline-offset-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6E2F2C]"
          >
            {lead.phone}
          </PhoneLink>
          <p className="mt-2 text-[11px] font-semibold tracking-[0.18em] uppercase">{lead.primaryCta}</p>
        </section>

        <section aria-label="The firm" className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
          <ul className="space-y-5 border-t border-[#1C1915]/15 pt-8 text-left">
            {lead.differentiators.map((point) => (
              <li key={point} className="text-lg leading-relaxed text-[#2A261F]">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="allen-services" className="mx-auto max-w-3xl px-5 py-6 sm:px-6 md:py-10">
          <h2 id="allen-services" className="text-center text-[11px] font-semibold tracking-[0.22em] uppercase">
            Client services
          </h2>
          <div className="mt-8 space-y-10 text-left">
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="text-2xl tracking-[-0.03em]">{group.title}</h3>
                <ul className="mt-3 border-t border-[#1C1915]/15">
                  {group.items.map((service) => (
                    <li key={service} className="border-b border-[#1C1915]/10 py-3 text-base leading-snug">
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="allen-office" className="mx-auto max-w-3xl px-5 py-10 text-center sm:px-6">
          <h2 id="allen-office" className="text-[11px] font-semibold tracking-[0.22em] uppercase">
            Main office
          </h2>
          <p className="mt-4 text-lg leading-relaxed">{lead.address}</p>
          <p className="mt-2 text-sm tracking-[0.08em] text-[#3A342C]">{lead.serviceArea.join(" · ")}</p>
        </section>

        <footer className="mx-auto max-w-3xl px-5 pt-2 pb-28 text-center sm:px-6 md:pb-12">
          <div className="mx-auto h-px w-16 bg-[#6E2F2C]" aria-hidden />
          {lead.fax ? <p className="mt-6 text-sm tracking-wide">Fax {lead.fax}</p> : null}
          <a href={`mailto:${lead.email}`} className="mt-3 inline-block text-sm break-all underline-offset-4 hover:underline">
            {lead.email}
          </a>
          <PreviewCredit slug={lead.slug} className="mx-auto mt-8 max-w-md text-xs leading-relaxed text-[#1C1915]/60" />
        </footer>
      </main>
    </div>
  )
}
