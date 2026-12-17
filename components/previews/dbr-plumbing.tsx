import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/chrome"
import { plexSans, plexSerif } from "@/components/previews/fonts"
import { toTelHref, type BusinessPreview } from "@/lib/previews"

const sans = plexSans
const serif = plexSerif

function CropMarks() {
  const mark = "pointer-events-none absolute h-3.5 w-3.5 border-[#1C2320]"
  return (
    <>
      <span className={`${mark} top-3 left-3 border-t border-l`} />
      <span className={`${mark} top-3 right-3 border-t border-r`} />
      <span className={`${mark} bottom-3 left-3 border-b border-l`} />
      <span className={`${mark} right-3 bottom-3 border-r border-b`} />
    </>
  )
}

export function DbrPreview({ preview }: { preview: BusinessPreview }) {
  const tel = toTelHref(preview.phone)

  return (
    <div
      className={`${sans.className} min-h-dvh bg-[#F2F3F0] pb-24 text-[#1C2320] selection:bg-[#D5E6E0] md:pb-0`}
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(28,35,32,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,35,32,0.045) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
    >
      <SkipToContent />
      <StickyCall preview={preview} background="#143F36" foreground="#F2F3F0" accent="#D7E4DE" />

      <header className="border-b border-[#1C2320]/20 bg-[#F2F3F0]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className="text-sm font-medium tracking-[0.14em] uppercase">
            DBR
          </a>
          <a
            href={tel}
            className="hidden font-medium tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#143F36]"
          >
            {preview.phone}
          </a>
        </div>
      </header>

      <main id="content" className="mx-auto max-w-6xl px-5 py-8 sm:px-8 md:py-12">
        <section className="relative border border-[#1C2320]/70 bg-[#F7F7F4] px-5 py-10 sm:px-8 md:py-14">
          <CropMarks />
          <div className="flex flex-wrap items-baseline justify-between gap-3 text-[11px] font-medium tracking-[0.16em] uppercase">
            <span>{preview.legalName ?? preview.businessName}</span>
            <span>{preview.location}</span>
          </div>
          <h1 className={`${serif.className} mt-8 max-w-4xl text-[clamp(2.4rem,6.4vw,4.8rem)] leading-[1.02] font-normal tracking-[-0.03em] text-balance`}>
            {preview.tagline}
          </h1>
          <p className="mt-6 text-sm tracking-[0.12em] text-[#4E5A54] uppercase">{preview.businessName}</p>
          <a
            href={tel}
            className="mt-8 inline-flex min-h-12 w-full items-center justify-center bg-[#143F36] px-5 py-3.5 text-center text-sm font-medium text-[#F2F3F0] sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C2320]"
          >
            {preview.primaryCta}
          </a>
        </section>

        <section aria-labelledby="dbr-scope" className="mt-8 border border-[#1C2320]/70 bg-[#F7F7F4]">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#1C2320]/20 px-5 py-3 sm:px-6">
            <h2 id="dbr-scope" className="text-[11px] font-medium tracking-[0.18em] uppercase">
              Scope of work
            </h2>
            <span className="text-[11px] tracking-[0.14em] text-[#4E5A54] uppercase">{preview.trade}</span>
          </div>
          <ol>
            {preview.services.map((service, index) => (
              <li key={service} className="grid grid-cols-[3rem_1fr] items-baseline gap-3 border-b border-[#1C2320]/15 px-5 py-4 last:border-b-0 sm:px-6">
                <span className="font-mono text-xs text-[#143F36]">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-snug">{service}</span>
              </li>
            ))}
          </ol>
        </section>

        <section aria-label="Notes" className="mt-8 grid gap-px border border-[#1C2320]/70 bg-[#1C2320]/70 md:grid-cols-2">
          {preview.differentiators.map((point, index) => (
            <article key={point} className="bg-[#F7F7F4] px-5 py-5 sm:px-6">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#143F36] uppercase">Note {String(index + 1).padStart(2, "0")}</p>
              <p className={`${serif.className} mt-2 text-xl leading-snug`}>{point}</p>
            </article>
          ))}
        </section>

        <section aria-labelledby="dbr-area" className="mt-8 border border-[#1C2320]/70 bg-[#F7F7F4] px-5 py-6 sm:px-6">
          <h2 id="dbr-area" className="text-[11px] font-medium tracking-[0.18em] uppercase">
            Service area
          </h2>
          <p className="mt-3 text-lg leading-snug">{preview.serviceArea.join(" · ")}</p>
          {preview.address ? <p className="mt-4 text-sm text-[#4E5A54]">{preview.address}</p> : null}
        </section>

        <footer className="mt-8 border border-[#143F36] bg-[#143F36] px-5 py-10 text-[#F2F3F0] sm:px-6">
          <a href={tel} className={`${serif.className} block text-4xl leading-none tracking-tight sm:text-5xl`}>
            {preview.phone}
          </a>
          <a href={`mailto:${preview.email}`} className="mt-4 inline-block text-sm text-[#D7E4DE] underline-offset-4 hover:underline">
            {preview.email}
          </a>
          <PreviewCredit preview={preview} className="mt-8 max-w-md text-xs leading-relaxed text-[#D7E4DE]/80" />
        </footer>
      </main>
    </div>
  )
}
