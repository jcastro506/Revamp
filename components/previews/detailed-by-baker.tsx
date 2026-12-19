import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"

export function DetailedByBakerPreview({ lead }: { lead: LeadPreview }) {
  const ceramic = lead.services.find((service) => service.toLowerCase().includes("ceramic"))
  const rest = lead.services.filter((service) => service !== ceramic)

  return (
    <div className="min-h-dvh bg-[#F4F2EE] text-[#141414] selection:bg-[#E4D8C4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#141414" foreground="#F4F2EE" accent="#8A7348" />

      <header className="border-b border-[#141414]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className={`${display} text-lg tracking-[-0.03em] italic`}>
            Baker
          </a>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A7348]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 md:pt-16">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Douglassville, Pennsylvania{lead.foundedYear ? ` · Since ${lead.foundedYear}` : ""}
          </p>
          <h1 className={`${display} mt-4 text-[clamp(3rem,12vw,6.4rem)] leading-[0.88] tracking-[-0.04em]`}>
            Detailed
            <span className="mt-1 block italic">by Baker</span>
          </h1>
          <p className={`${display} mt-6 max-w-xl text-2xl leading-snug text-[#3A342C] italic`}>{lead.tagline}</p>
          {lead.established ? <p className="mt-3 max-w-xl text-base leading-relaxed text-[#3A342C]">{lead.established}</p> : null}
          {lead.hours ? <p className="mt-4 text-sm leading-relaxed">{lead.hours}</p> : null}
          <PhoneLink
            phone={lead.phone}
            className="mt-8 flex min-h-14 w-full max-w-sm flex-col justify-center bg-[#141414] px-5 text-[#F4F2EE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A7348]"
          >
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F4F2EE]/70 uppercase">{lead.primaryCta}</span>
            <span className="mt-1 text-2xl font-semibold tracking-tight">{lead.phone}</span>
          </PhoneLink>
        </section>

        {ceramic ? (
          <section className="border-y border-[#141414]/12 bg-[#141414] text-[#F4F2EE]" aria-label="Ceramic coatings">
            <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F4F2EE]/65 uppercase">Finish work</p>
              <p className={`${display} mt-3 max-w-3xl text-3xl leading-snug italic md:text-4xl`}>{ceramic}</p>
            </div>
          </section>
        ) : null}

        <section aria-labelledby="baker-work" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 id="baker-work" className={`${display} text-4xl tracking-[-0.03em]`}>
            The studio
          </h2>
          <ul className="mt-6 border-t border-[#141414]/15">
            {rest.map((service) => (
              <li key={service} className="border-b border-[#141414]/10 py-4 text-lg leading-snug">
                {service}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="The business" className="bg-[#EBE6DC]">
          <ul className="mx-auto grid max-w-6xl sm:grid-cols-2">
            {lead.differentiators.map((point) => (
              <li key={point} className="border-b border-[#141414]/10 px-5 py-6 text-base leading-relaxed sm:px-8">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="baker-area" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <h2 id="baker-area" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Service area
          </h2>
          <p className={`${display} mt-3 text-[clamp(2.2rem,7vw,4rem)] leading-[0.98] tracking-[-0.035em]`}>
            {lead.serviceArea.join(" · ")}
          </p>
          {lead.address ? <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#3A342C]">{lead.address}</p> : null}
        </section>

        <footer className="border-t border-[#141414]/15">
          <div className="mx-auto max-w-6xl px-5 pt-10 pb-28 sm:px-8 md:pb-10">
            <a href={`mailto:${lead.email}`} className="text-sm break-all underline-offset-4 hover:underline">
              {lead.email}
            </a>
            <PreviewCredit slug={lead.slug} className="mt-8 max-w-md text-xs leading-relaxed text-[#141414]/65" />
          </div>
        </footer>
      </main>
    </div>
  )
}
