import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

export function ElectricAndPlumbingPreview({ lead }: { lead: LeadPreview }) {
  const electrical = lead.services.find((service) => service.toLowerCase().includes("electrical") && !service.toLowerCase().includes("emergency"))
  const plumbing = lead.services.find((service) => service.toLowerCase().includes("plumbing") && !service.toLowerCase().includes("emergency"))
  const emergency = lead.services.find((service) => service.toLowerCase().includes("emergency"))

  return (
    <div className="min-h-dvh bg-[#F3F1EC] text-[#1A1F24] selection:bg-[#E4D2B0]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A1F24" foreground="#F3F1EC" accent="#C4782A" />

      <header className="border-b border-[#1A1F24]">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-4 px-5 py-3.5 text-[11px] font-semibold tracking-[0.16em] uppercase sm:px-8">
          <a href="#content">Honesdale</a>
          <span>{lead.hours ?? lead.location}</span>
          <PhoneLink
            phone={lead.phone}
            className="hidden underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4782A]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="border-b border-[#1A1F24]">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-14">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">{lead.businessName}</p>
            {lead.principal ? <p className="mt-2 text-sm tracking-[0.08em]">{lead.principal}</p> : null}
            <h1 className="mt-4 text-[clamp(2.6rem,10vw,5.4rem)] leading-[0.9] font-semibold tracking-[-0.045em]">
              Electric
              <span className="mt-1 block text-[0.72em] font-medium tracking-[-0.03em] text-[#1A1F24]/70">and Plumbing</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-snug text-[#2A3138] md:text-xl">{lead.tagline}</p>
            <PhoneLink
              phone={lead.phone}
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center bg-[#1A1F24] px-5 text-sm font-semibold tracking-wide text-[#F3F1EC] sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4782A]"
            >
              {lead.primaryCta}
            </PhoneLink>
          </div>
        </section>

        <section className="bg-[#1A1F24] text-[#F3F1EC]" aria-label="24-hour line">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-7 sm:px-8 md:flex-row md:items-end md:justify-between">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#F3F1EC]/70 uppercase">
              {lead.hours ?? "Call the shop"}
            </p>
            <PhoneLink
              phone={lead.phone}
              className="text-4xl font-semibold tracking-tight underline-offset-4 hover:underline sm:text-5xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4782A]"
            >
              {lead.phone}
            </PhoneLink>
          </div>
          <div className="h-[3px] bg-[#C4782A]" aria-hidden />
        </section>

        <section aria-label="Two trades" className="mx-auto grid max-w-6xl md:grid-cols-2">
          {electrical ? (
            <article className="border-b border-[#1A1F24]/15 px-5 py-10 sm:px-8 md:border-r md:border-b-0">
              <h2 className="text-[11px] font-semibold tracking-[0.2em] uppercase">Electrical</h2>
              <p className="mt-4 text-2xl leading-snug tracking-[-0.03em]">{electrical}</p>
            </article>
          ) : null}
          {plumbing ? (
            <article className="border-b border-[#1A1F24]/15 px-5 py-10 sm:px-8">
              <h2 className="text-[11px] font-semibold tracking-[0.2em] uppercase">Plumbing</h2>
              <p className="mt-4 text-2xl leading-snug tracking-[-0.03em]">{plumbing}</p>
            </article>
          ) : null}
        </section>

        {emergency ? (
          <section className="border-t border-[#1A1F24]/15 bg-white" aria-label="Emergency response">
            <p className="mx-auto max-w-6xl px-5 py-8 text-lg leading-relaxed sm:px-8">{emergency}</p>
          </section>
        ) : null}

        <section aria-label="The contractor" className="border-t border-[#1A1F24]">
          <ul className="mx-auto max-w-6xl">
            {lead.differentiators.map((point, index) => (
              <li key={point} className="grid gap-2 border-b border-[#1A1F24]/10 px-5 py-5 sm:grid-cols-[7rem_1fr] sm:px-8">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#1A1F24]/50 uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="eps-places" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 id="eps-places" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Listed addresses
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {(lead.locations ?? []).map((place) => (
              <article key={place.label} className="border-t border-[#1A1F24] pt-4">
                <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase">{place.label}</h3>
                <p className="mt-2 text-lg leading-snug">{place.address}</p>
              </article>
            ))}
          </div>
          <h2 id="eps-area" className="mt-10 text-[11px] font-semibold tracking-[0.2em] uppercase">
            Service area
          </h2>
          <p className="mt-3 text-[clamp(2rem,6vw,3.4rem)] leading-[1.05] tracking-[-0.03em]">{lead.serviceArea.join(" · ")}</p>
        </section>

        <footer className="border-t border-[#1A1F24] bg-[#1A1F24] text-[#F3F1EC]">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <a href={`mailto:${lead.email}`} className="text-sm break-all underline-offset-4 hover:underline">
              {lead.email}
            </a>
            <PreviewCredit slug={lead.slug} className="mt-8 max-w-md text-xs leading-relaxed text-[#F3F1EC]/60" />
          </div>
          <div className="pb-28 md:pb-0" />
        </footer>
      </main>
    </div>
  )
}
