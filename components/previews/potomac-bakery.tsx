import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { phonesNotOnLocations, type LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"

export function PotomacBakeryPreview({ lead }: { lead: LeadPreview }) {
  const extraLines = phonesNotOnLocations(lead)

  return (
    <div className="min-h-dvh bg-[#F7F1E6] text-[#3A2418] selection:bg-[#E8D3C0]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#3A2418" foreground="#F7F1E6" accent="#9A3B32" />

      <header className="border-b border-[#3A2418]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className={`${display} text-xl tracking-[-0.03em] italic`}>
            Potomac
          </a>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg font-medium tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3B32]"
          >
            Dormont {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 md:pt-16">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase">
            Pittsburgh · Since {lead.foundedYear}
          </p>
          <h1 className={`${display} mt-3 text-[clamp(3.6rem,16vw,7.2rem)] leading-[0.82] tracking-[-0.04em] italic`}>
            Potomac
            <span className="mt-1 block text-[0.42em] tracking-[0.18em] uppercase not-italic">Bakery</span>
          </h1>
          <div className="mt-5 h-px w-20 bg-[#9A3B32]" aria-hidden />
          <p className={`${display} mt-6 max-w-xl text-2xl leading-snug italic md:text-3xl`}>{lead.tagline}</p>
          <PhoneLink
            phone={lead.phone}
            className="mt-8 flex min-h-16 w-full max-w-sm flex-col justify-center bg-[#9A3B32] px-5 text-[#F7F1E6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3A2418]"
          >
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F7F1E6]/75 uppercase">{lead.primaryCta}</span>
            <span className="mt-1 text-2xl font-semibold tracking-tight">{lead.phone}</span>
          </PhoneLink>
        </section>

        <section aria-labelledby="potomac-case" className="border-t border-[#3A2418]/12">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="potomac-case" className={`${display} text-4xl italic tracking-[-0.03em] md:text-5xl`}>
              From the bakery
            </h2>
            <ol className="mt-8 border-t border-[#3A2418]/15">
              {lead.services.map((service, index) => (
                <li key={service} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-[#3A2418]/10 py-4">
                  <span className="text-sm text-[#9A3B32] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-lg leading-snug">{service}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="potomac-shops" className="bg-[#EFE3D2]">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="potomac-shops" className={`${display} text-4xl italic tracking-[-0.03em]`}>
              Two shops
            </h2>
            {lead.hours ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5A4034]">{lead.hours}</p> : null}
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {(lead.locations ?? []).map((place, index) => (
                <article
                  key={place.label}
                  className={`flex flex-col p-5 ${index === 0 ? "bg-[#3A2418] text-[#F7F1E6]" : "bg-[#F7F1E6]"}`}
                >
                  <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase">{place.label}</h3>
                  <p className="mt-3 text-base leading-relaxed">{place.address}</p>
                  {place.phone ? (
                    <PhoneLink
                      phone={place.phone}
                      className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold tracking-tight underline-offset-4 hover:underline"
                    >
                      {place.phone}
                    </PhoneLink>
                  ) : null}
                </article>
              ))}
            </div>
            {extraLines.map((line) => (
              <p key={line.phone} className="mt-4 text-sm">
                {line.label} {line.phone}
              </p>
            ))}
          </div>
        </section>

        <section aria-label="The bakery" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <ul className="max-w-2xl space-y-4">
            {lead.differentiators.map((point) => (
              <li key={point} className="text-lg leading-relaxed">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="potomac-area" className="border-t border-[#3A2418]/12">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <h2 id="potomac-area" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
              Around the counter
            </h2>
            <p className={`${display} mt-3 text-3xl leading-snug italic tracking-[-0.03em] md:text-4xl`}>
              {lead.serviceArea.join(" · ")}
            </p>
          </div>
        </section>

        <footer className="border-t border-[#3A2418]/15">
          <div className="mx-auto max-w-6xl px-5 pt-10 pb-28 sm:px-8 md:pb-10">
            {lead.fax ? (
              <p className="text-sm">
                Dormont fax {lead.fax}
              </p>
            ) : null}
            <a href={`mailto:${lead.email}`} className="mt-3 inline-block text-sm break-all underline-offset-4 hover:underline">
              {lead.email}
            </a>
            <PreviewCredit slug={lead.slug} className="mt-8 max-w-md text-xs leading-relaxed text-[#3A2418]/65" />
          </div>
        </footer>
      </main>
    </div>
  )
}
