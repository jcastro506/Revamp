import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import type { LeadPreview } from "@/lib/preview-leads"

const display = "[font-family:var(--font-preview),Georgia,serif]"

export function SymphonyCleanersPreview({ lead }: { lead: LeadPreview }) {
  const award = lead.differentiators.find((point) => point.startsWith("Recognized as"))
  const notes = lead.differentiators.filter((point) => point !== award)

  return (
    <div className="min-h-dvh bg-[#F7F5F1] text-[#1A2230] selection:bg-[#D9E0EA]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#1A2230" foreground="#F7F5F1" accent="#2C3E5A" />

      <header className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4 sm:px-6">
        <a href="#content" className="text-[11px] font-semibold tracking-[0.22em] uppercase">
          Symphony Cleaners
        </a>
        <PhoneLink
          phone={lead.phone}
          className="hidden text-sm tracking-wide underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2C3E5A]"
        >
          {lead.phone}
        </PhoneLink>
      </header>

      <main id="content">
        <section className="mx-auto max-w-3xl px-5 pt-8 pb-4 text-center sm:px-6 md:pt-14">
          <p className="text-[11px] font-semibold tracking-[0.28em] uppercase">Upper East Side · First Avenue</p>
          <h1 className={`${display} mt-5 text-[clamp(3.1rem,12vw,5.6rem)] leading-[0.9] tracking-[-0.03em]`}>Symphony</h1>
          <p className="mt-3 text-[15px] font-medium tracking-[0.22em] uppercase">Cleaners</p>
          <div className="mx-auto mt-6 h-px w-16 bg-[#2C3E5A]" aria-hidden />
          <p className={`${display} mx-auto mt-6 max-w-md text-xl leading-snug text-[#3A4554] italic`}>{lead.tagline}</p>
          {award ? <p className="mt-5 text-sm tracking-[0.08em] text-[#2C3E5A]">{award}</p> : null}
          <PhoneLink
            phone={lead.phone}
            className="mt-8 inline-flex min-h-12 items-center justify-center px-2 text-2xl tracking-tight underline decoration-[#2C3E5A] decoration-1 underline-offset-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2C3E5A]"
          >
            {lead.phone}
          </PhoneLink>
          <p className="mt-2 text-[11px] font-semibold tracking-[0.18em] uppercase">{lead.primaryCta}</p>
        </section>

        <section aria-labelledby="symphony-care" className="mx-auto max-w-3xl px-5 py-10 sm:px-6">
          <h2 id="symphony-care" className="text-center text-[11px] font-semibold tracking-[0.22em] uppercase">
            Garment care
          </h2>
          <ul className="mt-6 border-t border-[#1A2230]/15">
            {lead.services.map((service) => (
              <li key={service} className="border-b border-[#1A2230]/10 py-3 text-base leading-snug">
                {service}
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="The shop" className="mx-auto max-w-3xl px-5 py-6 sm:px-6">
          <ul className="space-y-5 border-t border-[#1A2230]/15 pt-8">
            {notes.map((point) => (
              <li key={point} className="text-lg leading-relaxed text-[#2A3340]">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="symphony-place" className="mx-auto max-w-3xl px-5 py-10 text-center sm:px-6">
          <h2 id="symphony-place" className="text-[11px] font-semibold tracking-[0.22em] uppercase">
            The shop
          </h2>
          {lead.address ? <p className="mt-4 text-lg leading-relaxed">{lead.address}</p> : null}
          <p className="mt-2 text-sm tracking-[0.08em] text-[#3A4554]">{lead.serviceArea.join(" · ")}</p>
        </section>

        <footer className="mx-auto max-w-3xl px-5 pt-2 pb-28 text-center sm:px-6 md:pb-12">
          <div className="mx-auto h-px w-16 bg-[#2C3E5A]" aria-hidden />
          <a href={`mailto:${lead.email}`} className="mt-6 inline-block text-sm break-all underline-offset-4 hover:underline">
            {lead.email}
          </a>
          <PreviewCredit slug={lead.slug} className="mx-auto mt-8 max-w-md text-xs leading-relaxed text-[#1A2230]/60" />
        </footer>
      </main>
    </div>
  )
}
