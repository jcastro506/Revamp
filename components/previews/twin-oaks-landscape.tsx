import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { groupLeadServices, type LeadPreview } from "@/lib/preview-leads"

const GROUPS = [
  {
    title: "Design",
    names: ["Landscape design and installation", "Ongoing landscape maintenance and seasonal color"],
  },
  {
    title: "Hardscape",
    names: ["Block and timber retaining walls", "Irrigation service and installation"],
  },
  {
    title: "Grounds",
    names: [
      "Pine straw, wheat straw, and natural/colored mulch installation",
      "Core aeration, overseeding, and power washing",
    ],
  },
]

export function TwinOaksLandscapePreview({ lead }: { lead: LeadPreview }) {
  const groups = groupLeadServices(lead.services, GROUPS)

  return (
    <div className="min-h-dvh bg-[#F3F1E8] text-[#243024] selection:bg-[#DCC9A4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#243024" foreground="#F3F1E8" accent="#8A5A32" />

      <header className="border-b border-[#243024]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="text-[13px] font-semibold tracking-[0.16em] uppercase">
            Twin Oaks
          </a>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg font-medium tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A5A32]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto grid max-w-6xl items-end gap-10 px-5 pt-10 pb-8 sm:px-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] md:pt-16">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#243024]/65 uppercase">Woodstock, Georgia</p>
            <h1 className="mt-4 text-[clamp(3.2rem,14vw,6.8rem)] leading-[0.84] tracking-[-0.045em]">
              Twin Oaks
              <span className="mt-1 block italic">Landscape</span>
            </h1>
            <p className="mt-6 max-w-md text-xl leading-snug text-[#314033] italic md:text-2xl">{lead.tagline}</p>
            <PhoneLink
              phone={lead.phone}
              className="mt-8 flex min-h-14 w-full items-center justify-between bg-[#243024] px-5 text-[#F3F1E8] sm:max-w-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A5A32]"
            >
              <span>
                <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#F3F1E8]/70 uppercase">
                  {lead.primaryCta}
                </span>
                <span className="mt-1 block text-2xl font-semibold tracking-tight">{lead.phone}</span>
              </span>
            </PhoneLink>
          </div>
          <aside className="border-t border-[#243024]/20 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#243024]/55 uppercase">Mailing address</p>
            {lead.address ? <p className="mt-2 text-lg leading-snug">{lead.address}</p> : null}
            <p className="mt-4 text-sm leading-relaxed text-[#314033]">{lead.businessName}</p>
          </aside>
        </section>

        <section aria-labelledby="twinoaks-work" className="border-t border-[#243024]/15 bg-[#E6E0D0]/70">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="twinoaks-work" className="text-4xl leading-none tracking-[-0.03em] md:text-5xl">
              The work
            </h2>
            <div className="mt-8 grid gap-10 md:grid-cols-3">
              {groups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#8A5A32] uppercase">{group.title}</h3>
                  <ul className="mt-3 space-y-3 border-t border-[#243024]/15 pt-3">
                    {group.items.map((service) => (
                      <li key={service} className="text-base leading-snug">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="The company" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <ul className="grid gap-6 sm:grid-cols-2">
            {lead.differentiators.map((point) => (
              <li key={point} className="border-t border-[#243024]/20 pt-4 text-base leading-relaxed">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="twinoaks-area" className="border-t border-[#243024]/15">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
            <h2 id="twinoaks-area" className="text-[11px] font-semibold tracking-[0.2em] text-[#243024]/55 uppercase">
              Service area
            </h2>
            <p className="mt-3 max-w-4xl text-[clamp(2.3rem,8vw,4.4rem)] leading-[0.95] tracking-[-0.035em]">
              {lead.serviceArea.join(" · ")}
            </p>
          </div>
        </section>

        <footer className="bg-[#243024] text-[#F3F1E8]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F3F1E8]/60 uppercase">Phone</p>
              <PhoneLink phone={lead.phone} className="mt-2 inline-flex min-h-11 items-center text-2xl tracking-tight underline-offset-4 hover:underline">
                {lead.phone}
              </PhoneLink>
            </div>
            {lead.fax ? (
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F3F1E8]/60 uppercase">Fax</p>
                <p className="mt-2 text-2xl tracking-tight">{lead.fax}</p>
              </div>
            ) : null}
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#F3F1E8]/60 uppercase">Email</p>
              <a href={`mailto:${lead.email}`} className="mt-2 inline-block text-sm break-all text-[#F3F1E8]/85 underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-5 pb-28 sm:px-8 md:pb-10">
            <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-relaxed text-[#F3F1E8]/65" />
          </div>
        </footer>
      </main>
    </div>
  )
}
