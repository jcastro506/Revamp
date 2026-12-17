import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/chrome"
import { fraunces, outfit } from "@/components/previews/fonts"
import { previewPhones, toTelHref, type BusinessPreview } from "@/lib/previews"

const display = fraunces
const sans = outfit

const ink = "#1C2433"
const paper = "#F3EEE4"
const copper = "#8C4E2A"

export function AcePreview({ preview }: { preview: BusinessPreview }) {
  const tel = toTelHref(preview.phone)
  const phones = previewPhones(preview)

  return (
    <div className={`${sans.className} min-h-dvh bg-[#F3EEE4] pb-24 text-[#1C2433] selection:bg-[#E7D3C4] md:pb-0`}>
      <SkipToContent />
      <StickyCall preview={preview} background={ink} foreground={paper} accent={copper} />

      <header className="border-b border-[#1C2433]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className={`${display.className} text-lg tracking-[-0.03em]`}>
            {preview.businessName}
          </a>
          <a
            href={tel}
            className="hidden text-lg font-medium tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C2433]"
          >
            {preview.phone}
          </a>
        </div>
      </header>

      <main id="content">
        <section className="relative overflow-hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 240 200"
            className="pointer-events-none absolute -right-6 top-6 h-36 w-44 text-[#8C4E2A]/25 md:h-64 md:w-72"
            fill="none"
          >
            <path d="M24 36h96a28 28 0 0 1 28 28v96" stroke="currentColor" strokeWidth="10" />
            <path d="M148 160h68" stroke="currentColor" strokeWidth="10" />
            <circle cx="24" cy="36" r="7" fill="currentColor" />
          </svg>
          <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-14 sm:px-8 md:pt-20 md:pb-20">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#8C4E2A] uppercase">
              {preview.trade} · {preview.location}
            </p>
            <h1
              className={`${display.className} mt-4 max-w-4xl text-[clamp(3.4rem,10vw,7rem)] leading-[0.88] font-medium tracking-[-0.045em]`}
            >
              Ace
              <span className="block italic font-normal">Plumbing</span>
            </h1>
            <p className={`${display.className} mt-6 max-w-xl text-2xl leading-snug font-normal text-[#3E4A63] italic md:text-3xl`}>
              {preview.tagline}
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
              <a
                href={tel}
                className="inline-flex min-h-12 items-center justify-center bg-[#1C2433] px-6 py-3.5 text-center text-sm font-medium tracking-wide text-[#F3EEE4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C4E2A]"
              >
                {preview.primaryCta}
              </a>
              <a
                href={`mailto:${preview.email}`}
                className="text-sm underline decoration-[#8C4E2A] underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {preview.email}
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="ace-services" className="border-t border-[#1C2433]/15">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:py-20">
            <div>
              <h2 id="ace-services" className={`${display.className} text-4xl leading-none font-medium tracking-[-0.04em] md:text-5xl`}>
                The work
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#3E4A63]">{preview.location}</p>
            </div>
            <ol className="border-t border-[#1C2433]/15">
              {preview.services.map((service, index) => (
                <li key={service} className="grid grid-cols-[3.25rem_1fr] items-baseline gap-3 border-b border-[#1C2433]/15 py-4">
                  <span className={`${display.className} text-xl text-[#8C4E2A]`}>{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-lg leading-snug tracking-[-0.02em]">{service}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-label="How Ace Plumbing works" className="border-t border-[#1C2433]/15 bg-[#E9E1D2]">
          <ul className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-5">
            {preview.differentiators.map((point) => (
              <li key={point} className="border-b border-[#1C2433]/10 px-5 py-6 text-sm leading-relaxed sm:px-6 lg:border-b-0 lg:border-r lg:last:border-r-0">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="ace-area" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <h2 id="ace-area" className="text-[11px] font-semibold tracking-[0.22em] text-[#8C4E2A] uppercase">
            Service area
          </h2>
          <p className={`${display.className} mt-4 text-2xl leading-snug tracking-[-0.03em] text-balance md:text-4xl`}>
            {preview.serviceArea.join(" · ")}
          </p>
          {preview.establishedNote ? (
            <p className="mt-10 max-w-xl border-l-2 border-[#8C4E2A] pl-4 text-base leading-relaxed text-[#3E4A63]">
              {preview.establishedNote}
            </p>
          ) : null}
        </section>

        <section className="bg-[#1C2433] text-[#F3EEE4]">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
            <h2 className={`${display.className} max-w-xl text-4xl leading-tight font-medium tracking-[-0.04em] md:text-6xl`}>
              {preview.primaryCta}
            </h2>
            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-16">
              {phones.map((line) => (
                <div key={line.phone}>
                  <div className="text-[11px] font-semibold tracking-[0.18em] text-[#E7D3C4] uppercase">{line.label}</div>
                  <a
                    href={toTelHref(line.phone)}
                    className="mt-2 block text-3xl font-medium tracking-tight underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7D3C4]"
                  >
                    {line.phone}
                  </a>
                </div>
              ))}
            </div>
            <a href={`mailto:${preview.email}`} className="mt-8 inline-block text-sm text-[#E7D3C4] underline-offset-4 hover:underline">
              {preview.email}
            </a>
            <PreviewCredit preview={preview} className="mt-12 max-w-md text-xs leading-relaxed text-[#E7D3C4]/80" />
          </div>
        </section>
      </main>
    </div>
  )
}
