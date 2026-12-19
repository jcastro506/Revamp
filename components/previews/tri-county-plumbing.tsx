import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

export function TriCountyPlumbingPreview({ lead }: { lead: LeadPreview }) {
  const license = lead.differentiators.find((point) => point.startsWith("Dual-state"))
  const notes = lead.differentiators.filter((point) => point !== license)

  return (
    <div className="min-h-dvh bg-[#EEF1EE] text-[#1E2C28] selection:bg-[#D5DDD6]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1E2C28" foreground="#EEF1EE" accent="#6B4A32" />

      <header className="border-b border-[#1E2C28]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="text-[13px] font-semibold tracking-[0.16em] uppercase">
            Tri County Plumbing
          </a>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg font-medium tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B4A32]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 md:pt-16">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#1E2C28]/65 uppercase">
            Gresham, Oregon{lead.foundedYear ? ` · Since ${lead.foundedYear}` : ""}
          </p>
          <h1 className="mt-4 text-[clamp(2.8rem,11vw,5.6rem)] leading-[0.9] tracking-[-0.04em]">
            Tri County
            <span className="mt-1 block italic">Plumbing</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-snug text-[#31403A] italic md:text-2xl">{lead.tagline}</p>
          <PhoneLink
            phone={lead.phone}
            className="mt-8 flex min-h-14 w-full items-center justify-between bg-[#1E2C28] px-5 text-[#EEF1EE] sm:max-w-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B4A32]"
          >
            <span>
              <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#EEF1EE]/70 uppercase">{lead.primaryCta}</span>
              <span className="mt-1 block text-2xl font-semibold tracking-tight">{lead.phone}</span>
            </span>
          </PhoneLink>
        </section>

        {license ? (
          <section aria-label="Licenses" className="border-y border-[#1E2C28]/15 bg-[#E3E8E3]">
            <div className="mx-auto grid max-w-6xl gap-px md:grid-cols-2">
              <article className="bg-[#EEF1EE] px-5 py-8 sm:px-8">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">Oregon</p>
                <p className="mt-3 text-2xl tracking-[-0.03em]">CCB 60779</p>
                <p className="mt-1 text-lg text-[#31403A]">ORPLG 26-423PB</p>
              </article>
              <article className="bg-[#EEF1EE] px-5 py-8 sm:px-8">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">Washington</p>
                <p className="mt-3 text-2xl tracking-[-0.03em]">601.909.367</p>
              </article>
            </div>
            <p className="mx-auto max-w-6xl px-5 pb-8 text-sm leading-relaxed text-[#31403A] sm:px-8">{license}</p>
          </section>
        ) : null}

        <section aria-labelledby="tricounty-work" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <h2 id="tricounty-work" className="text-4xl leading-none tracking-[-0.03em]">
            The work
          </h2>
          <ol className="mt-6 border-t border-[#1E2C28]/15">
            {lead.services.map((service, index) => (
              <li key={service} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 border-b border-[#1E2C28]/12 py-3.5">
                <span className="text-sm tabular-nums text-[#6B4A32]">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-snug tracking-[-0.02em]">{service}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="The company" className="bg-[#E3E8E3]">
          <ul className="mx-auto grid max-w-6xl sm:grid-cols-2">
            {notes.map((point) => (
              <li key={point} className="border-b border-[#1E2C28]/10 px-5 py-6 text-base leading-relaxed sm:px-8">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="tricounty-area" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <h2 id="tricounty-area" className="text-[11px] font-semibold tracking-[0.2em] text-[#1E2C28]/55 uppercase">
            Service area
          </h2>
          <p className="mt-3 max-w-4xl text-[clamp(2.2rem,7vw,4rem)] leading-[0.98] tracking-[-0.035em]">
            {lead.serviceArea.join(" · ")}
          </p>
        </section>

        <footer className="bg-[#1E2C28] text-[#EEF1EE]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#EEF1EE]/60 uppercase">Phone</p>
              <PhoneLink phone={lead.phone} className="mt-2 inline-flex min-h-11 items-center text-2xl tracking-tight underline-offset-4 hover:underline">
                {lead.phone}
              </PhoneLink>
            </div>
            {lead.fax ? (
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#EEF1EE]/60 uppercase">Fax</p>
                <p className="mt-2 text-2xl tracking-tight">{lead.fax}</p>
              </div>
            ) : null}
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#EEF1EE]/60 uppercase">Office</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed text-[#EEF1EE]/85">{lead.address}</p> : null}
              <a href={`mailto:${lead.email}`} className="mt-3 inline-block text-sm break-all text-[#EEF1EE]/85 underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-5 pt-2 pb-28 sm:px-8 md:pb-10">
            <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-relaxed text-[#EEF1EE]/60" />
          </div>
        </footer>
      </main>
    </div>
  )
}
