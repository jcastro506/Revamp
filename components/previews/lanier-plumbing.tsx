import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

export function LanierPlumbingPreview({ lead }: { lead: LeadPreview }) {
  return (
    <div className="min-h-dvh bg-[#F3F1EC] text-[#1C2A32] selection:bg-[#D5E0E4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1C2A32" foreground="#F3F1EC" accent="#2F6F7E" />
      <div className="h-1.5 bg-[#2F6F7E]" aria-hidden />

      <header className="border-b border-[#1C2A32]/15">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <a href="#content" className="text-[12px] font-semibold tracking-[0.18em] uppercase">
              Lanier Plumbing
            </a>
            <p className="mt-1 text-sm text-[#3E4E56]">{lead.location}</p>
          </div>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg font-medium tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F7E]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto grid max-w-6xl gap-8 px-5 pt-10 pb-8 sm:px-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:items-end md:pt-14">
          <p className="text-[clamp(5.2rem,20vw,8.8rem)] leading-[0.8] tracking-[-0.06em] tabular-nums">{lead.foundedYear}</p>
          <div className="border-t-2 border-[#1C2A32] pt-5">
            <h1 className="text-[clamp(2rem,6vw,3.4rem)] leading-[1.02] tracking-[-0.03em]">{lead.businessName}</h1>
            <p className="mt-4 max-w-md text-xl leading-snug text-[#3E4E56] italic">{lead.tagline}</p>
            <PhoneLink
              phone={lead.phone}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-[#1C2A32] px-5 text-sm font-semibold tracking-wide text-[#F3F1EC] sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F7E]"
            >
              {lead.primaryCta}
            </PhoneLink>
          </div>
        </section>

        <section aria-labelledby="lanier-work" className="border-t border-[#1C2A32]/15">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="lanier-work" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
              The work
            </h2>
            <ol className="mt-6 border-t border-[#1C2A32]/15">
              {lead.services.map((service, index) => (
                <li key={service} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-[#1C2A32]/10 py-3.5">
                  <span className="text-sm text-[#2F6F7E] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-lg leading-snug">{service}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-label="How the shop works" className="bg-white">
          <ul className="mx-auto grid max-w-6xl sm:grid-cols-2">
            {lead.differentiators.map((point) => (
              <li key={point} className="border-b border-[#1C2A32]/10 px-5 py-6 text-base leading-relaxed sm:px-8">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="lanier-area" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <h2 id="lanier-area" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Service area
          </h2>
          <p className="mt-3 text-[clamp(2.4rem,8vw,4.4rem)] leading-[0.95] tracking-[-0.035em]">
            {lead.serviceArea.join(" · ")}
          </p>
          {lead.address ? <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#3E4E56]">{lead.address}</p> : null}
        </section>

        <footer className="bg-[#1C2A32] text-[#F3F1EC]">
          <div className="mx-auto max-w-6xl px-5 pt-12 pb-28 sm:px-8 md:pb-12">
            <PhoneLink phone={lead.phone} className="text-4xl tracking-tight underline-offset-4 hover:underline sm:text-5xl">
              {lead.phone}
            </PhoneLink>
            <a href={`mailto:${lead.email}`} className="mt-4 block text-sm break-all text-[#F3F1EC]/80 underline-offset-4 hover:underline">
              {lead.email}
            </a>
            {lead.address ? <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#F3F1EC]/80">{lead.address}</p> : null}
            <PreviewCredit slug={lead.slug} className="mt-10 max-w-md text-xs leading-relaxed text-[#F3F1EC]/65" />
          </div>
        </footer>
      </main>
    </div>
  )
}
