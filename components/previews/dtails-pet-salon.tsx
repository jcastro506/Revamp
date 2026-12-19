import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"

export function DtailsPetSalonPreview({ lead }: { lead: LeadPreview }) {
  const kennel = lead.differentiators.find((point) => point.toLowerCase().includes("kennel-free"))
  const notes = lead.differentiators.filter((point) => point !== kennel)

  return (
    <div className="min-h-dvh bg-[#F4F6F1] text-[#243028] selection:bg-[#D5E0D4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#243028" foreground="#F4F6F1" accent="#4F6B4A" />

      <header className="border-b border-[#243028]/12">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className={`${display} text-lg tracking-[-0.03em] italic`}>
            D&apos;tails
          </a>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4F6B4A]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 md:pt-16">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#243028]/60 uppercase">Cheney, Washington</p>
          <h1 className={`${display} mt-4 max-w-4xl text-[clamp(2.8rem,10vw,5.4rem)] leading-[0.94] tracking-[-0.035em]`}>
            D&apos;tails Pet Salon
          </h1>
          <p className={`${display} mt-5 max-w-xl text-2xl leading-snug text-[#3C4A40] italic`}>{lead.tagline}</p>
          {lead.hours ? <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3C4A40]">{lead.hours}</p> : null}
          <PhoneLink
            phone={lead.phone}
            className="mt-8 inline-flex min-h-12 items-center border-b border-[#243028] pb-1 text-2xl tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243028]"
          >
            {lead.phone}
          </PhoneLink>
          <p className="mt-2 text-[11px] font-semibold tracking-[0.16em] text-[#243028]/55 uppercase">{lead.primaryCta}</p>
        </section>

        {kennel ? (
          <section className="border-y border-[#243028]/12 bg-[#E7EFE6]/70" aria-label="Kennel-free care">
            <p className={`${display} mx-auto max-w-6xl px-5 py-10 text-2xl leading-snug italic sm:px-8 md:text-3xl`}>
              {kennel}
            </p>
          </section>
        ) : null}

        <section aria-labelledby="dtails-care" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <h2 id="dtails-care" className={`${display} text-4xl tracking-[-0.03em]`}>
            Salon care
          </h2>
          <ul className="mt-6 border-t border-[#243028]/15">
            {lead.services.map((service) => (
              <li key={service} className="border-b border-[#243028]/10 py-4 text-lg leading-snug">
                {service}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="The salon" className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
          <ul className="space-y-4">
            {notes.map((point) => (
              <li key={point} className="text-base leading-relaxed text-[#314037]">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="dtails-area" className="border-t border-[#243028]/12">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="dtails-area" className="text-[11px] font-semibold tracking-[0.2em] text-[#243028]/55 uppercase">
              Service area
            </h2>
            <p className={`${display} mt-4 text-[clamp(2rem,6vw,3.5rem)] leading-[1.05] tracking-[-0.03em]`}>
              {lead.serviceArea.join(" · ")}
            </p>
            {lead.address ? <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#3C4A40]">{lead.address}</p> : null}
          </div>
        </section>

        <footer className="border-t border-[#243028]/12">
          <div className="mx-auto max-w-6xl px-5 pt-12 pb-28 sm:px-8 md:pb-12">
            <a href={`mailto:${lead.email}`} className="text-sm break-all underline-offset-4 hover:underline">
              {lead.email}
            </a>
            <PreviewCredit slug={lead.slug} className="mt-8 max-w-md text-xs leading-relaxed text-[#243028]/65" />
          </div>
        </footer>
      </main>
    </div>
  )
}
