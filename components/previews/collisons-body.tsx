import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { phonesNotOnLocations, type LeadPreview } from "@/lib/preview-leads"

export function CollisonsBodyPreview({ lead }: { lead: LeadPreview }) {
  const extraLines = phonesNotOnLocations(lead)
  const paint = lead.services.find((service) => service.toLowerCase().includes("custom paint"))
  const rest = lead.services.filter((service) => service !== paint)

  return (
    <div className="min-h-dvh bg-[#E8E4DC] text-[#16181A] selection:bg-[#D8CFC4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#16181A" foreground="#E8E4DC" accent="#B42318" />

      <header className="border-b border-[#16181A]">
        <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-4 px-5 py-3.5 text-[11px] font-semibold tracking-[0.16em] uppercase sm:px-8">
          <a href="#content">Collison&apos;s</a>
          <span>{lead.location}</span>
          <PhoneLink
            phone={lead.phone}
            className="hidden underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B42318]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="border-b border-[#16181A]">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 md:py-14">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase">Essex, Maryland</p>
            <h1 className="mt-4 text-[clamp(2.8rem,12vw,6.2rem)] leading-[0.86] font-semibold tracking-[-0.045em] uppercase">
              Collison&apos;s
              <span className="mt-1 block text-[0.42em] font-medium tracking-[0.12em] text-[#16181A]/70">Body Shop</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-snug text-[#2A3138] md:text-xl">{lead.tagline}</p>
            {lead.established ? <p className="mt-3 max-w-xl text-base leading-relaxed text-[#2A3138]">{lead.established}</p> : null}
            {lead.hours ? <p className="mt-5 text-sm leading-relaxed">{lead.hours}</p> : null}
            <div className="mt-8 grid gap-3 sm:max-w-xl sm:grid-cols-2">
              <PhoneLink
                phone={lead.phone}
                className="flex min-h-16 flex-col justify-center bg-[#16181A] px-4 py-3 text-[#E8E4DC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B42318]"
              >
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#E8E4DC]/65 uppercase">Shop</span>
                <span className="mt-1 text-2xl font-semibold tracking-tight">{lead.phone}</span>
              </PhoneLink>
              {extraLines.map((line) => (
                <PhoneLink
                  key={line.phone}
                  phone={line.phone}
                  className="flex min-h-16 flex-col justify-center border border-[#16181A] px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B42318]"
                >
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#16181A]/60 uppercase">{line.label}</span>
                  <span className="mt-1 text-2xl font-semibold tracking-tight">{line.phone}</span>
                </PhoneLink>
              ))}
            </div>
          </div>
        </section>

        {paint ? (
          <section className="bg-[#16181A] text-[#E8E4DC]" aria-label="Custom paint">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E8E4DC]/70 uppercase">Custom paint</p>
              <p className="mt-3 max-w-3xl text-2xl leading-snug tracking-[-0.03em] md:text-3xl">{paint}</p>
            </div>
            <div className="h-[3px] bg-[#B42318]" aria-hidden />
          </section>
        ) : null}

        <section aria-labelledby="collison-work" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <h2 id="collison-work" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Collision work
          </h2>
          <ol className="mt-4 border-t border-[#16181A]">
            {rest.map((service, index) => (
              <li key={service} className="grid grid-cols-[2.5rem_1fr] items-baseline gap-3 border-b border-[#16181A]/20 py-4">
                <span className="text-xs font-semibold text-[#16181A]/50 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-snug font-medium tracking-[-0.02em]">{service}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="The shop" className="border-t border-[#16181A] bg-white">
          <ul className="mx-auto max-w-6xl">
            {lead.differentiators.map((point, index) => (
              <li key={point} className="grid gap-2 border-b border-[#16181A]/10 px-5 py-5 sm:grid-cols-[7rem_1fr] sm:px-8">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#16181A]/50 uppercase">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-base leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="collison-area" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <h2 id="collison-area" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Service area
          </h2>
          <p className="mt-4 text-[clamp(2rem,6vw,3.4rem)] leading-[1.05] tracking-[-0.03em]">{lead.serviceArea.join(" · ")}</p>
        </section>

        <footer className="border-t border-[#16181A] bg-[#16181A] text-[#E8E4DC]">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8E4DC]/55 uppercase">Shop</p>
              {lead.address ? <p className="mt-2 text-sm leading-relaxed">{lead.address}</p> : null}
            </div>
            {lead.fax ? (
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8E4DC]/55 uppercase">Fax</p>
                <p className="mt-2 text-lg">{lead.fax}</p>
              </div>
            ) : null}
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#E8E4DC]/55 uppercase">Email</p>
              <a href={`mailto:${lead.email}`} className="mt-2 inline-block text-sm break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-5 pb-28 sm:px-8 md:pb-10">
            <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-relaxed text-[#E8E4DC]/60" />
          </div>
        </footer>
      </main>
    </div>
  )
}
