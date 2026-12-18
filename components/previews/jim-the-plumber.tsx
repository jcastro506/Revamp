import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { phonesNotOnLocations, type LeadPreview } from "@/lib/preview-leads"

export function JimThePlumberPreview({ lead }: { lead: LeadPreview }) {
  const license = lead.differentiators.find((point) => point.startsWith("OH Lic"))
  const promises = lead.differentiators.filter((point) => point !== license)
  const extraLines = phonesNotOnLocations(lead)

  return (
    <div className="min-h-dvh bg-[#F7F2EC] text-[#2C211C] selection:bg-[#E7D3C4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2C211C" foreground="#F7F2EC" accent="#C4552A" />

      <header className="border-b border-[#2C211C]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="text-sm font-semibold tracking-[0.14em] uppercase">
            {lead.legalName ?? lead.businessName}
          </a>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg font-medium tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4552A]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto max-w-6xl px-5 pt-8 pb-6 sm:px-8 md:pt-14">
          <div className="flex items-start justify-between gap-4">
            <p className="pt-2 text-[11px] font-semibold tracking-[0.2em] uppercase">Cincinnati, Ohio</p>
            {license ? (
              <p className="border border-[#2C211C] px-3 py-2 text-center text-[12px] font-semibold tracking-[0.12em]">
                {license}
              </p>
            ) : null}
          </div>
          <h1 className="mt-4 text-[clamp(5.5rem,28vw,11rem)] leading-[0.78] tracking-[-0.055em]">Jim</h1>
          <p className="mt-2 text-lg font-medium tracking-[0.22em] uppercase">The Plumber</p>
          <p className="mt-6 max-w-xl text-xl leading-snug text-[#4A3B34] italic md:text-2xl">{lead.tagline}</p>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-[#4A3B34]">
            He left a larger plumbing firm in 2004.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:max-w-xl">
            <PhoneLink
              phone={lead.phone}
              className="flex min-h-16 flex-col justify-center bg-[#2C211C] px-4 py-3 text-[#F7F2EC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4552A]"
            >
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F7F2EC]/65 uppercase">
                {lead.phoneLabel ?? "Phone"}
              </span>
              <span className="mt-1 text-2xl font-semibold tracking-tight">{lead.phone}</span>
            </PhoneLink>
            {extraLines.map((line) => (
              <PhoneLink
                key={line.phone}
                phone={line.phone}
                className="flex min-h-16 flex-col justify-center border border-[#2C211C] px-4 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4552A]"
              >
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#2C211C]/60 uppercase">{line.label}</span>
                <span className="mt-1 text-2xl font-semibold tracking-tight">{line.phone}</span>
              </PhoneLink>
            ))}
          </div>
          <p className="mt-3 text-sm text-[#4A3B34]">{lead.primaryCta}</p>
        </section>

        <section aria-labelledby="jim-work" className="border-t border-[#2C211C]/15">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="jim-work" className="text-4xl tracking-[-0.03em]">
              What he does
            </h2>
            <ol className="mt-6 border-t border-[#2C211C]/15">
              {lead.services.map((service, index) => (
                <li key={service} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-[#2C211C]/12 py-3.5">
                  <span className="text-sm text-[#C4552A] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-lg leading-snug">{service}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-label="Before the work starts" className="bg-[#EFE4D8]">
          <ul className="mx-auto grid max-w-6xl sm:grid-cols-2">
            {promises.map((point) => (
              <li key={point} className="border-b border-[#2C211C]/10 px-5 py-5 text-base leading-relaxed sm:px-8">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="jim-place" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <h2 id="jim-place" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Service area
          </h2>
          <p className="mt-3 text-[clamp(2.6rem,8vw,4.75rem)] leading-none tracking-[-0.04em]">
            {lead.serviceArea.join(" · ")}
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#4A3B34]">{lead.address}</p>
        </section>

        <footer className="border-t border-[#2C211C]/15">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:px-8 sm:grid-cols-3">
            {lead.fax ? (
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">Fax</p>
                <p className="mt-2 text-lg">{lead.fax}</p>
              </div>
            ) : null}
            <div className="sm:col-span-2">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">Email</p>
              <a href={`mailto:${lead.email}`} className="mt-2 inline-block text-base break-all underline-offset-4 hover:underline">
                {lead.email}
              </a>
            </div>
          </div>
          <div className="mx-auto max-w-6xl px-5 pb-28 sm:px-8 md:pb-10">
            <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-relaxed text-[#2C211C]/65" />
          </div>
        </footer>
      </main>
    </div>
  )
}
