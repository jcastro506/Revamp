import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

export function TarletonOakPreview({ lead }: { lead: LeadPreview }) {
  return (
    <div className="min-h-dvh bg-[#F6F1E8] text-[#2A241C] selection:bg-[#E4D3C0]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A241C" foreground="#F6F1E8" accent="#8C3D2F" />

      <header className="border-b border-[#2A241C]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="text-sm font-semibold tracking-[0.14em] uppercase">
            Tarleton Oak
          </a>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg font-medium tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C3D2F]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto max-w-6xl px-5 pt-8 pb-6 sm:px-8 md:pt-14">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase">Charlottesville, Virginia</p>
          <h1 className="mt-4 text-[clamp(2.8rem,12vw,5.8rem)] leading-[0.88] tracking-[-0.04em]">
            Tarleton Oak
            <span className="mt-2 block text-[0.38em] tracking-[0.16em] uppercase">Service Center</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-snug text-[#4A4036] italic md:text-2xl">{lead.tagline}</p>
          {lead.principal ? <p className="mt-3 text-base text-[#4A4036]">{lead.principal}</p> : null}
          {lead.established ? <p className="mt-1 text-base text-[#4A4036]">{lead.established}</p> : null}
          {lead.hours ? (
            <p className="mt-6 max-w-xl border-l-2 border-[#8C3D2F] pl-4 text-lg leading-snug">{lead.hours}</p>
          ) : null}
          <PhoneLink
            phone={lead.phone}
            className="mt-8 flex min-h-16 w-full max-w-sm flex-col justify-center bg-[#2A241C] px-4 py-3 text-[#F6F1E8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C3D2F]"
          >
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#F6F1E8]/65 uppercase">
              {lead.phoneLabel ?? "Phone"}
            </span>
            <span className="mt-1 text-2xl font-semibold tracking-tight">{lead.phone}</span>
          </PhoneLink>
        </section>

        <section aria-labelledby="tarleton-work" className="border-t border-[#2A241C]/15">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="tarleton-work" className="text-4xl tracking-[-0.03em]">
              Shop work
            </h2>
            <ol className="mt-6 border-t border-[#2A241C]/15">
              {lead.services.map((service, index) => (
                <li key={service} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-[#2A241C]/12 py-3.5">
                  <span className="text-sm text-[#8C3D2F] tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-lg leading-snug">{service}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-label="The shop" className="bg-[#EFE4D6]">
          <ul className="mx-auto grid max-w-6xl sm:grid-cols-2">
            {lead.differentiators.map((point) => (
              <li key={point} className="border-b border-[#2A241C]/10 px-5 py-5 text-base leading-relaxed sm:px-8">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="tarleton-place" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <h2 id="tarleton-place" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Service area
          </h2>
          <p className="mt-3 text-[clamp(2.4rem,8vw,4.4rem)] leading-none tracking-[-0.04em]">
            {lead.serviceArea.join(" · ")}
          </p>
          {lead.address ? <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#4A4036]">{lead.address}</p> : null}
        </section>

        <footer className="border-t border-[#2A241C]/15">
          <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">Email</p>
            <a href={`mailto:${lead.email}`} className="mt-2 inline-block text-base break-all underline-offset-4 hover:underline">
              {lead.email}
            </a>
          </div>
          <div className="mx-auto max-w-6xl px-5 pb-28 sm:px-8 md:pb-10">
            <PreviewCredit slug={lead.slug} className="max-w-md text-xs leading-relaxed text-[#2A241C]/65" />
          </div>
        </footer>
      </main>
    </div>
  )
}
