import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/chrome"
import { newsreader, publicSans } from "@/components/previews/fonts"
import { previewPhones, toTelHref, type BusinessPreview } from "@/lib/previews"

const display = newsreader
const sans = publicSans

export function TyElectricPreview({ preview }: { preview: BusinessPreview }) {
  const tel = toTelHref(preview.phone)
  const phones = previewPhones(preview)

  return (
    <div className={`${sans.className} min-h-dvh bg-[#F6F3EE] pb-24 text-[#161616] selection:bg-[#F3D7A1] md:pb-0`}>
      <SkipToContent />
      <StickyCall preview={preview} background="#161616" foreground="#F6F3EE" accent="#C4841D" />
      <div className="h-2 bg-[#161616]" aria-hidden="true" />

      <header className="border-b border-[#161616]">
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase">Electrical · Rochester, NY</p>
            <a href="#content" className="mt-1 block text-sm font-semibold tracking-tight">
              {preview.businessName}
            </a>
          </div>
          <a
            href={tel}
            className="hidden text-right text-lg font-semibold tracking-tight underline-offset-4 hover:underline md:block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {preview.phone}
          </a>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-end md:py-16">
          <div>
            {preview.foundedYear ? (
              <p
                className={`${display.className} text-[clamp(5.5rem,18vw,9.5rem)] leading-[0.8] font-medium tracking-[-0.06em] text-[#161616]`}
              >
                {preview.foundedYear}
              </p>
            ) : null}
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#5C564E]">
              {preview.address}
            </p>
          </div>
          <div className="border-t-4 border-[#C4841D] pt-6">
            <h1 className={`${display.className} text-5xl leading-[0.95] font-medium tracking-[-0.04em] md:text-6xl`}>
              {preview.businessName}
            </h1>
            <p className={`${display.className} mt-4 max-w-md text-xl leading-snug italic md:text-2xl`}>{preview.tagline}</p>
            <a
              href={tel}
              className="mt-8 inline-flex min-h-12 w-full items-center justify-center bg-[#161616] px-6 py-3.5 text-center text-sm font-semibold tracking-wide text-[#F6F3EE] sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C4841D]"
            >
              {preview.primaryCta}
            </a>
          </div>
        </section>

        <section aria-label="Phone lines" className="border-y border-[#161616]">
          <ul className="mx-auto grid max-w-6xl md:grid-cols-2">
            {phones.map((line) => (
              <li key={line.phone} className="flex items-baseline justify-between gap-4 border-b border-[#161616]/15 px-5 py-5 last:border-b-0 sm:px-8 md:border-b-0 md:border-r md:last:border-r-0">
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">{line.label}</span>
                <a href={toTelHref(line.phone)} className="text-xl font-semibold tracking-tight underline-offset-4 hover:underline">
                  {line.phone}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="ty-services" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#161616] pb-3">
            <h2 id="ty-services" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
              Services
            </h2>
            <p className="text-[11px] tracking-[0.16em] text-[#5C564E] uppercase">{preview.location}</p>
          </div>
          <ol>
            {preview.services.map((service, index) => (
              <li key={service} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-[#161616]/15 py-4 text-base leading-snug md:grid-cols-[4rem_1fr] md:text-lg">
                <span className="font-mono text-sm text-[#8A5A10]">{String(index + 1).padStart(2, "0")}</span>
                <span>{service}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="ty-area" className="border-t border-[#161616] bg-white">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-2 md:py-16">
            <div>
              <h2 id="ty-area" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
                Service area
              </h2>
              <p className={`${display.className} mt-4 text-4xl leading-none tracking-[-0.03em] md:text-5xl`}>
                {preview.serviceArea.join(" · ")}
              </p>
            </div>
            <div>
              <h2 className="text-[11px] font-semibold tracking-[0.2em] uppercase">Details</h2>
              <ul className="mt-4 border-t border-[#161616]">
                {preview.differentiators.map((point) => (
                  <li key={point} className="border-b border-[#161616]/15 py-3 text-sm leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <footer className="border-t border-[#161616]">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
            <a href={`mailto:${preview.email}`} className="text-sm underline-offset-4 hover:underline">
              {preview.email}
            </a>
            <PreviewCredit preview={preview} className="mt-8 max-w-md text-xs leading-relaxed text-[#5C564E]" />
          </div>
        </footer>
      </main>
    </div>
  )
}
