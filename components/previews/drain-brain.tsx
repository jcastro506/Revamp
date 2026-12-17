import { PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/chrome"
import { literata, sourceSans } from "@/components/previews/fonts"
import { previewPhones, toTelHref, type BusinessPreview } from "@/lib/previews"

const display = literata
const sans = sourceSans

const GROUPS: { title: string; names: string[] }[] = [
  {
    title: "Drain and sewer",
    names: [
      "Sewer & drain cleaning",
      "Hydro-jetting",
      "Video pipe inspection",
      "Grease trap cleaning",
      "Frozen pipe service",
    ],
  },
  {
    title: "Septic",
    names: ["Septic tank locating & certification", "Septic system maintenance"],
  },
  {
    title: "Plumbing",
    names: ["Plumbing"],
  },
]

function serviceGroups(services: string[]) {
  const known = new Set(GROUPS.flatMap((group) => group.names))
  const grouped = GROUPS.map((group) => ({
    title: group.title,
    items: services.filter((service) => group.names.includes(service)),
  })).filter((group) => group.items.length > 0)
  const rest = services.filter((service) => !known.has(service))
  if (rest.length > 0) grouped.push({ title: "Also", items: rest })
  return grouped
}

export function DrainBrainPreview({ preview }: { preview: BusinessPreview }) {
  const tel = toTelHref(preview.phone)
  const phones = previewPhones(preview)
  const groups = serviceGroups(preview.services)

  return (
    <div className={`${sans.className} min-h-dvh bg-[#F4F1EA] pb-24 text-[#1B241C] selection:bg-[#E4D3C4] md:pb-0`}>
      <SkipToContent />
      <StickyCall preview={preview} background="#1A3328" foreground="#F4F1EA" accent="#C4A48A" />

      <header className="border-b border-[#1B241C]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className={`${display.className} text-lg tracking-[-0.03em]`}>
            {preview.businessName}
          </a>
          <a
            href={tel}
            className="hidden text-lg font-semibold tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A3328]"
          >
            {preview.phone}
          </a>
        </div>
      </header>

      <main id="content">
        <section className="relative overflow-hidden">
          <svg aria-hidden="true" viewBox="0 0 200 200" className="pointer-events-none absolute -top-6 right-0 hidden h-56 w-56 text-[#2F5D45]/20 md:block md:h-72 md:w-72" fill="none">
            <ellipse cx="120" cy="80" rx="70" ry="28" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="120" cy="80" rx="48" ry="18" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="120" cy="80" rx="26" ry="9" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <div className="relative mx-auto max-w-6xl px-5 pt-10 pb-8 sm:px-8 md:pt-16">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#7A4630] uppercase">
              {preview.location}
              {preview.foundedYear ? ` · Since ${preview.foundedYear}` : ""}
            </p>
            {preview.legalName ? (
              <p className="mt-1 text-[11px] tracking-[0.14em] text-[#4A564C] uppercase">{preview.legalName}</p>
            ) : null}
            <h1 className={`${display.className} mt-4 max-w-3xl text-[clamp(3rem,8vw,6rem)] leading-[0.9] font-medium tracking-[-0.04em]`}>
              The Drain
              <span className="block italic">Brain</span>
            </h1>
            <p className={`${display.className} mt-5 max-w-xl text-xl leading-snug text-[#314237] italic md:text-2xl`}>{preview.tagline}</p>
          </div>
        </section>

        <section aria-label="Phone lines" className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
          <ul className="grid border border-[#1B241C]/15 bg-[#FBF9F4] sm:grid-cols-3">
            {phones.map((line, index) => (
              <li key={line.phone} className={`px-4 py-5 ${index > 0 ? "border-t border-[#1B241C]/15 sm:border-t-0 sm:border-l" : ""}`}>
                <div className="text-[11px] font-semibold tracking-[0.18em] text-[#7A4630] uppercase">{line.label}</div>
                <a
                  href={toTelHref(line.phone)}
                  className={`${display.className} mt-2 block text-2xl leading-none tracking-tight underline-offset-4 hover:underline ${index === 0 ? "text-[#1A3328]" : ""}`}
                >
                  {line.phone}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={tel}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center bg-[#1A3328] px-6 py-3.5 text-center text-sm font-semibold text-[#F4F1EA] sm:w-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A4630]"
          >
            {preview.primaryCta}
          </a>
        </section>

        <section aria-labelledby="drain-services" className="border-t border-[#1B241C]/15 bg-[#E7F0EA]/50">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
            <h2 id="drain-services" className={`${display.className} text-4xl tracking-[-0.03em]`}>
              In the field
            </h2>
            <div className="mt-8 grid gap-10 md:grid-cols-3">
              {groups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#2F5D45] uppercase">{group.title}</h3>
                  <ul className="mt-3 space-y-3 border-t border-[#1B241C]/15 pt-3">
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

        <section aria-labelledby="drain-towns" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-16">
          <h2 id="drain-towns" className="text-[11px] font-semibold tracking-[0.18em] text-[#7A4630] uppercase">
            Service area
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 md:grid-cols-5">
            {preview.serviceArea.map((place, index) => (
              <li key={place} className={`${display.className} border-t border-[#1B241C]/15 pt-2 text-lg leading-tight`}>
                <span className="mr-2 font-sans text-[10px] tracking-[0.14em] text-[#7A4630]">{String(index + 1).padStart(2, "0")}</span>
                {place}
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-[#1B241C]/15 bg-[#1A3328] text-[#F4F1EA]">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {preview.differentiators.map((point) => (
                <li key={point} className="text-sm leading-relaxed text-[#E4D3C4]">
                  {point}
                </li>
              ))}
            </ul>
            <a href={`mailto:${preview.email}`} className="mt-10 inline-block text-sm underline-offset-4 hover:underline">
              {preview.email}
            </a>
            <PreviewCredit preview={preview} className="mt-8 max-w-md text-xs leading-relaxed text-[#E4D3C4]/80" />
          </div>
        </section>
      </main>
    </div>
  )
}
