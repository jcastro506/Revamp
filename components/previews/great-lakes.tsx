import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/chrome"
import { barlowCondensed, newsreader, publicSans } from "@/components/previews/fonts"
import { toTelHref, type BusinessPreview } from "@/lib/previews"

const condensed = barlowCondensed
const serif = newsreader
const sans = publicSans

function ServiceCell({ index, service, featured = false }: { index: string; service: string; featured?: boolean }) {
  return (
    <article className={`flex min-h-36 flex-col justify-between p-5 sm:p-7 ${featured ? "bg-[#083544] text-white" : "bg-white"}`}>
      <span className={`${condensed.className} text-sm tracking-[0.18em] ${featured ? "text-white/70" : "text-[#5C6B73]"}`}>
        {index}
      </span>
      <h3 className={`${condensed.className} mt-6 text-2xl leading-tight font-medium tracking-[-0.02em] text-balance sm:text-[1.7rem]`}>{service}</h3>
    </article>
  )
}

export function GreatLakesPreview({ preview }: { preview: BusinessPreview }) {
  const tel = toTelHref(preview.phone)
  const [residential, commercial, generator, emergency, interior, ...rest] = preview.services
  const credentialBits = [
    preview.foundedYear ? `Est. ${preview.foundedYear}` : null,
    ...(preview.licenses ?? []).map((license) => `${license.jurisdiction} #${license.number}`),
    preview.address ?? null,
  ].filter((bit): bit is string => Boolean(bit))

  return (
    <div className={`${sans.className} min-h-dvh bg-[#F3F6F7] pb-24 text-[#10202B] selection:bg-[#D5E4EA] md:pb-0`}>
      <SkipToContent />
      <StickyCall preview={preview} background="#083544" foreground="#F3F6F7" accent="#7EB4C4" />

      <header className="border-b border-[#D5DEE3] bg-[#F3F6F7]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className={`${condensed.className} text-xl font-medium tracking-[0.08em] uppercase`}>
            Great Lakes
          </a>
          <a
            href={tel}
            className="hidden text-lg font-medium tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#083544]"
          >
            {preview.phone}
          </a>
        </div>
      </header>

      <main id="content">
        <section className="relative overflow-hidden border-b border-[#D5DEE3]">
          <svg aria-hidden="true" viewBox="0 0 800 120" className="pointer-events-none absolute right-0 bottom-0 left-0 h-16 w-full text-[#0E6E8C]/25" fill="none">
            <path d="M0 70c80-28 140-28 220 0s140 28 220 0 140-28 220 0 140 28 220 0" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 90c80-20 140-20 220 0s140 20 220 0 140-20 220 0 140 20 220 0" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <div className="relative mx-auto max-w-6xl px-5 pt-10 pb-12 sm:px-8 md:pt-16 md:pb-16">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#0E6E8C] uppercase">{preview.location}</p>
            <h1 className={`${condensed.className} mt-3 text-[clamp(2.7rem,12vw,6.2rem)] leading-[0.84] font-medium tracking-[-0.03em] uppercase`}>
              Great Lakes
              <span className="block">Electrical</span>
              <span className="block text-[clamp(1.7rem,7.5vw,4.2rem)] text-[#5C6B73]">Contracting, Inc.</span>
            </h1>
            <p className={`${serif.className} mt-6 max-w-xl text-2xl leading-snug text-[#243640] md:text-3xl`}>{preview.tagline}</p>
            <a
              href={tel}
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center bg-[#083544] px-6 py-3.5 text-center text-sm font-semibold tracking-wide text-white sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E6E8C]"
            >
              {preview.primaryCta}
            </a>
          </div>
        </section>

        {credentialBits.length > 0 ? (
          <p className="border-b border-[#D5DEE3] bg-white px-5 py-4 text-sm leading-relaxed text-[#243640] sm:px-8">
            <span className="mx-auto block max-w-6xl">{credentialBits.join("  ·  ")}</span>
          </p>
        ) : null}

        <section aria-labelledby="glec-services" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
          <h2 id="glec-services" className="text-[11px] font-semibold tracking-[0.2em] text-[#5C6B73] uppercase">
            Scope
          </h2>
          {residential && commercial && generator && emergency && interior ? (
            <div className="mt-6 border border-[#D5DEE3] bg-[#D5DEE3]">
              <div className="grid gap-px md:grid-cols-2">
                <ServiceCell index="01  Residential" service={residential} />
                <ServiceCell index="02  Commercial" service={commercial} />
              </div>
              <div className="mt-px">
                <ServiceCell index="03  Generators" service={generator} featured />
              </div>
              <div className="mt-px grid gap-px md:grid-cols-2">
                <ServiceCell index="04  Emergency" service={emergency} />
                <ServiceCell index="05  Interior & exterior" service={interior} />
              </div>
              {rest.map((service) => (
                <div key={service} className="mt-px">
                  <ServiceCell index="Also" service={service} />
                </div>
              ))}
            </div>
          ) : (
            <ul className="mt-6 border-t border-[#D5DEE3]">
              {preview.services.map((service) => (
                <li key={service} className="border-b border-[#D5DEE3] py-4 text-lg">
                  {service}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="border-t border-[#D5DEE3] bg-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:py-16">
            <div>
              <h2 className={`${condensed.className} text-4xl leading-none font-medium tracking-[-0.02em] uppercase`}>
                {preview.serviceArea[0]}
                {preview.serviceArea[1] ? <span className="mt-2 block text-[#0E6E8C]">{preview.serviceArea[1]}</span> : null}
              </h2>
              {preview.serviceArea.length > 2 ? (
                <p className="mt-4 text-sm leading-relaxed text-[#5C6B73]">{preview.serviceArea.slice(2).join(" · ")}</p>
              ) : null}
            </div>
            <ol className="space-y-4">
              {preview.differentiators.map((point, index) => (
                <li key={point} className="grid grid-cols-[2rem_1fr] gap-3 text-sm leading-relaxed">
                  <span className="text-[#0E6E8C]">{String(index + 1).padStart(2, "0")}</span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <footer className="bg-[#083544] text-white">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <a href={tel} className={`${condensed.className} block text-5xl leading-none font-medium tracking-tight sm:text-6xl`}>
              {preview.phone}
            </a>
            <a href={`mailto:${preview.email}`} className="mt-4 inline-block text-sm text-white/80 underline-offset-4 hover:underline">
              {preview.email}
            </a>
            {preview.address ? <p className="mt-2 text-sm text-white/80">{preview.address}</p> : null}
            <PreviewCredit preview={preview} className="mt-10 max-w-md text-xs leading-relaxed text-white/70" />
          </div>
        </footer>
      </main>
    </div>
  )
}
