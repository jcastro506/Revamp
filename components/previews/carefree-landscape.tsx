import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

const ink = "#1B271C"
const paper = "#F3F0E6"
const soil = "#7A5332"

export function CarefreeLandscapePreview({ lead }: { lead: LeadPreview }) {
  return (
    <div className="min-h-dvh bg-[#F3F0E6] text-[#1B271C] selection:bg-[#DCC9A4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background={ink} foreground={paper} accent={soil} />

      <header className="border-b border-[#1B271C]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="text-[13px] font-semibold tracking-[0.16em] uppercase">
            Carefree Landscape
          </a>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg font-medium tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A5332]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto grid max-w-6xl items-end gap-10 px-5 pt-10 pb-8 sm:px-8 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] md:pt-16 md:pb-12">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#1B271C]/65 uppercase">
              Huber Heights, Ohio{lead.foundedYear ? ` · Since ${lead.foundedYear}` : ""}
            </p>
            <h1 className="mt-4 text-[clamp(3.4rem,15vw,7.4rem)] leading-[0.84] tracking-[-0.045em]">
              Carefree
              <span className="mt-1 block italic">Landscape</span>
            </h1>
            <p className="mt-6 max-w-md text-xl leading-snug text-[#314033] italic md:text-2xl">{lead.tagline}</p>
            <PhoneLink
              phone={lead.phone}
              className="mt-8 flex min-h-14 w-full items-center justify-between bg-[#1B271C] px-5 text-[#F3F0E6] sm:max-w-xs focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A5332]"
            >
              <span>
                <span className="block text-[11px] font-semibold tracking-[0.16em] text-[#F3F0E6]/70 uppercase">
                  {lead.primaryCta}
                </span>
                <span className="mt-1 block text-2xl font-semibold tracking-tight">{lead.phone}</span>
              </span>
            </PhoneLink>
          </div>
          <aside className="border-t border-[#1B271C]/20 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#1B271C]/55 uppercase">Owner-operated</p>
            <p className="mt-2 text-3xl tracking-[-0.03em]">{lead.principal}</p>
            <p className="mt-4 text-sm leading-relaxed text-[#314033]">{lead.address}</p>
            {lead.legalName ? <p className="mt-3 text-sm leading-relaxed text-[#314033]">{lead.legalName}</p> : null}
          </aside>
        </section>

        <section aria-labelledby="carefree-work" className="border-t border-[#1B271C]/15">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:py-16">
            <div>
              <h2 id="carefree-work" className="text-4xl leading-none tracking-[-0.03em] md:text-5xl">
                The work
              </h2>
            </div>
            <ol className="border-t border-[#1B271C]/15">
              {lead.services.map((service, index) => (
                <li
                  key={service}
                  className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 border-b border-[#1B271C]/12 py-3.5"
                >
                  <span className="text-sm tabular-nums text-[#7A5332]">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-lg leading-snug tracking-[-0.02em]">{service}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-label="From the shop" className="bg-[#E6E0D0]">
          <ul className="mx-auto grid max-w-6xl sm:grid-cols-2">
            {lead.differentiators.map((point) => (
              <li key={point} className="border-b border-[#1B271C]/10 px-5 py-6 text-base leading-relaxed sm:px-8">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="carefree-place" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <h2 id="carefree-place" className="text-[11px] font-semibold tracking-[0.2em] text-[#1B271C]/55 uppercase">
            Service area
          </h2>
          <p className="mt-3 max-w-4xl text-[clamp(2.5rem,8vw,4.5rem)] leading-[0.95] tracking-[-0.035em]">
            {lead.serviceArea.join(" · ")}
          </p>
        </section>

        <footer className="bg-[#1B271C] text-[#F3F0E6]">
          <div className="mx-auto max-w-6xl px-5 pt-12 pb-28 sm:px-8 md:pb-12">
            <PhoneLink phone={lead.phone} className="text-4xl tracking-tight underline-offset-4 hover:underline sm:text-5xl">
              {lead.phone}
            </PhoneLink>
            <a href={`mailto:${lead.email}`} className="mt-4 block text-sm break-all text-[#F3F0E6]/80 underline-offset-4 hover:underline">
              {lead.email}
            </a>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#F3F0E6]/80">{lead.address}</p>
            <PreviewCredit slug={lead.slug} className="mt-10 max-w-md text-xs leading-relaxed text-[#F3F0E6]/65" />
          </div>
        </footer>
      </main>
    </div>
  )
}
