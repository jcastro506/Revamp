import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

export function TomTaylorElectricPreview({ lead }: { lead: LeadPreview }) {
  const oldHomes = lead.differentiators.find((point) => point.startsWith("Expert at old homes"))
  const notes = lead.differentiators.filter((point) => point !== oldHomes)

  return (
    <div className="min-h-dvh bg-[#F4F0E8] text-[#1E1A16] selection:bg-[#E4D2B0]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1E1A16" foreground="#F4F0E8" accent="#8A6232" />

      <header className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <a href="#content" className="text-[12px] font-semibold tracking-[0.18em] uppercase">
          Syracuse, New York
        </a>
        <PhoneLink
          phone={lead.phone}
          className="hidden text-lg tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6232]"
        >
          {lead.phone}
        </PhoneLink>
      </header>

      <main id="content">
        <section className="mx-auto max-w-3xl px-5 pt-6 pb-4 sm:px-8 md:pt-10">
          <div className="h-px w-16 bg-[#8A6232]" aria-hidden />
          <h1 className="mt-6 text-[clamp(3.1rem,12vw,5.6rem)] leading-[0.9] tracking-[-0.04em]">
            Tom Taylor
            <span className="mt-1 block text-[0.42em] tracking-[0.14em] uppercase not-italic">Electric</span>
          </h1>
          <p className="mt-8 max-w-md text-[clamp(1.6rem,5vw,2.15rem)] leading-snug tracking-[-0.03em] text-balance">
            {lead.tagline}
          </p>
          <PhoneLink
            phone={lead.phone}
            className="mt-8 inline-flex min-h-14 items-center border border-[#1E1A16] px-5 text-2xl tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6232]"
          >
            {lead.phone}
          </PhoneLink>
          <p className="mt-3 text-sm text-[#5C534A]">{lead.primaryCta}</p>
        </section>

        {oldHomes ? (
          <section className="mx-auto max-w-3xl px-5 py-10 sm:px-8" aria-label="Old homes">
            <p className="max-w-lg border-l border-[#8A6232] pl-5 text-2xl leading-snug tracking-[-0.03em] md:text-3xl">
              {oldHomes}
            </p>
          </section>
        ) : null}

        <section aria-labelledby="tom-work" className="mx-auto max-w-3xl px-5 py-6 sm:px-8 md:py-10">
          <h2 id="tom-work" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            The work
          </h2>
          <ol className="mt-4">
            {lead.services.map((service, index) => (
              <li key={service} className="grid grid-cols-[2.25rem_1fr] gap-3 border-t border-[#1E1A16]/15 py-5">
                <span className="text-sm text-[#8A6232] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-xl leading-snug tracking-[-0.02em]">{service}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="Particulars" className="mx-auto max-w-3xl px-5 py-8 sm:px-8">
          <ul className="space-y-4 border-t border-[#1E1A16] pt-6">
            {notes.map((point) => (
              <li key={point} className="text-base leading-relaxed text-[#3C342C]">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="tom-place" className="mx-auto max-w-3xl px-5 py-10 sm:px-8">
          <h2 id="tom-place" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Service area
          </h2>
          <p className="mt-3 text-4xl tracking-[-0.03em] md:text-5xl">{lead.serviceArea.join(" · ")}</p>
          <p className="mt-6 text-sm leading-relaxed text-[#5C534A]">{lead.address}</p>
        </section>

        <footer className="mx-auto max-w-3xl px-5 pt-4 pb-28 sm:px-8 md:pb-12">
          <a href={`mailto:${lead.email}`} className="text-sm break-all underline-offset-4 hover:underline">
            {lead.email}
          </a>
          <PreviewCredit slug={lead.slug} className="mt-8 max-w-md text-xs leading-relaxed text-[#5C534A]" />
        </footer>
      </main>
    </div>
  )
}
