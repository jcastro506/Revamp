import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { groupLeadServices, phonesNotOnLocations, type LeadPreview } from "@/lib/preview-leads"

const GROUPS = [
  {
    title: "Design and stone",
    names: [
      "Custom residential landscape design and installation",
      "Entrances, patios and walks",
      "Timber, natural stone and modular concrete retaining walls",
      "Brick and paver installations",
    ],
  },
  {
    title: "Gardens and light",
    names: [
      "Aquatic features, ponds and waterfalls",
      "Theme, rock, zen and oriental (Japanese/Chinese) gardens",
      "12-volt landscape and garden lighting",
      "Digitally recorded landscape consultations",
    ],
  },
  {
    title: "Plants and nursery",
    names: [
      "Trees, shrubs and perennials",
      "Plant nursery (about 15,000 perennials and woody ornamentals grown annually)",
    ],
  },
]

function Stem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 200" className={className} fill="none" aria-hidden>
      <path d="M60 190C58 130 64 90 58 18" stroke="currentColor" strokeWidth="1" />
      <path d="M59 150C36 142 18 124 12 96" stroke="currentColor" strokeWidth="1" />
      <path d="M60 118C86 108 104 86 110 58" stroke="currentColor" strokeWidth="1" />
      <path d="M58 78C40 68 26 48 24 26" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

export function LandscapeDesignsPreview({ lead }: { lead: LeadPreview }) {
  const groups = groupLeadServices(lead.services, GROUPS)
  const extraLines = phonesNotOnLocations(lead)

  return (
    <div className="min-h-dvh bg-[#F6F3EE] text-[#243028] selection:bg-[#D5E0D4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#243028" foreground="#F6F3EE" accent="#8AA084" />

      <header className="border-b border-[#243028]/12">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="text-lg tracking-[-0.03em] italic">
            Landscape Designs
          </a>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243028]"
          >
            {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="relative mx-auto max-w-6xl px-5 pt-10 pb-6 sm:px-8 md:pt-16">
          <Stem className="pointer-events-none absolute top-6 right-4 hidden h-48 w-28 text-[#243028]/25 md:block" />
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#243028]/60 uppercase">
            McFarland nursery · Madison office
          </p>
          <h1 className="mt-4 max-w-4xl text-[clamp(2.5rem,7.4vw,5rem)] leading-[0.96] tracking-[-0.035em] text-balance">
            {lead.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3C4A40]">
            Founded in {lead.foundedYear}. {lead.principal} has been designing residential landscapes since 1973.
          </p>
          <PhoneLink
            phone={lead.phone}
            className="mt-8 inline-flex min-h-12 items-center border-b border-[#243028] pb-1 text-2xl tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243028]"
          >
            {lead.phone}
          </PhoneLink>
          <p className="mt-2 text-[11px] font-semibold tracking-[0.16em] text-[#243028]/55 uppercase">{lead.primaryCta}</p>
        </section>

        <section aria-label="Office and nursery" className="mx-auto grid max-w-6xl border-t border-[#243028]/12 md:grid-cols-2">
          {(lead.locations ?? []).map((place) => (
            <article key={place.label} className="border-b border-[#243028]/12 px-5 py-6 sm:px-8 md:odd:border-r">
              <h2 className="text-[11px] font-semibold tracking-[0.18em] text-[#243028]/55 uppercase">{place.label}</h2>
              <p className="mt-3 max-w-xs text-lg leading-snug">{place.address}</p>
              {place.phone ? (
                <PhoneLink
                  phone={place.phone}
                  className="mt-4 inline-flex min-h-11 items-center text-xl tracking-tight underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {place.phone}
                </PhoneLink>
              ) : null}
              {place.phoneLabel ? (
                <p className="mt-1 text-[11px] font-semibold tracking-[0.16em] text-[#243028]/55 uppercase">{place.phoneLabel}</p>
              ) : null}
            </article>
          ))}
          {extraLines.map((line) => (
            <article key={line.phone} className="border-b border-[#243028]/12 px-5 py-6 sm:px-8 md:col-span-2">
              <h2 className="text-[11px] font-semibold tracking-[0.18em] text-[#243028]/55 uppercase">{line.label}</h2>
              <PhoneLink
                phone={line.phone}
                className="mt-3 inline-flex min-h-11 items-center text-xl tracking-tight underline-offset-4 hover:underline"
              >
                {line.phone}
              </PhoneLink>
            </article>
          ))}
        </section>

        <section aria-labelledby="ldi-practice" className="border-t border-[#243028]/12 bg-[#E7EFE6]/60">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="ldi-practice" className="text-4xl tracking-[-0.03em]">
              The practice
            </h2>
            <div className="mt-8 grid gap-10 md:grid-cols-3">
              {groups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#3E5A42] uppercase">{group.title}</h3>
                  <ul className="mt-3 space-y-3 border-t border-[#243028]/15 pt-3">
                    {group.items.map((service) => (
                      <li key={service} className="text-base leading-snug">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-label="Notes from the nursery" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <ul className="grid gap-px bg-[#243028]/12 sm:grid-cols-2 lg:grid-cols-3">
            {lead.differentiators.map((point) => (
              <li key={point} className="bg-[#F6F3EE] py-5 pr-6 text-sm leading-relaxed text-[#314037]">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="ldi-area" className="border-t border-[#243028]/12">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="ldi-area" className="text-[11px] font-semibold tracking-[0.2em] text-[#243028]/55 uppercase">
              Service area
            </h2>
            <p className="mt-4 text-[clamp(2rem,6vw,3.5rem)] leading-[1.05] tracking-[-0.03em]">
              {lead.serviceArea.join(" · ")}
            </p>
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
