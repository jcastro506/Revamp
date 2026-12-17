import Link from "next/link"
import { toTelHref, type BusinessPreview } from "@/lib/previews"
import { SITE_NAME } from "@/lib/site"

function monogram(name: string) {
  const words = name.split(/\s+/).filter((word) => !/^(and|&|the|of|inc\.?|corp\.?)$/i.test(word))
  const letters = words.slice(0, 2).map((word) => word[0] ?? "")
  return letters.join("").toUpperCase() || "R"
}

export function BusinessPreviewSite({ preview }: { preview: BusinessPreview }) {
  const phoneHref = toTelHref(preview.phone)
  const emergencyHref = preview.emergencyPhone ? toTelHref(preview.emergencyPhone) : undefined
  const auditHref = `/audit?ref=${encodeURIComponent(preview.slug)}`

  return (
    <div className="min-h-screen bg-[#F6F5F2] text-[#141413]">
      <div className="sticky top-0 z-50 border-b border-white/10 bg-[#0A0A0B] text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-[13px] leading-snug text-white/80 sm:text-sm">
            {preview.sample ? "Sample redesign concept by" : "Private homepage preview built by"}{" "}
            <span className="font-medium text-white">{SITE_NAME}</span>
          </p>
          <Link
            href={auditHref}
            className="inline-flex w-fit items-center rounded-full bg-white px-3.5 py-2 text-xs font-medium text-[#0A0A0B] transition-colors hover:bg-[#E7E5E4] sm:text-sm"
          >
            Get this for my business
          </Link>
        </div>
      </div>

      <header className="border-b border-[#E4E2DC] bg-[#F6F5F2]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center text-xs font-semibold tracking-wide text-white"
              style={{ backgroundColor: preview.accent }}
            >
              {monogram(preview.businessName)}
            </span>
            <span className="truncate font-sans text-sm font-semibold tracking-[-0.03em] sm:text-base">
              {preview.businessName}
            </span>
          </a>
          <a
            href={phoneHref}
            className="inline-flex shrink-0 items-center rounded-full px-4 py-2.5 text-sm font-medium text-white"
            style={{ backgroundColor: preview.accent }}
          >
            <span className="sm:hidden">Call</span>
            <span className="hidden sm:inline">{preview.phone}</span>
          </a>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-6xl px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16">
          <p className="text-sm font-medium" style={{ color: preview.accent }}>
            {preview.location}
            <span className="text-[#8A8780]"> · {preview.trade}</span>
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] font-normal tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl">
            {preview.tagline}
          </h1>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href={phoneHref}
              className="inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium text-white sm:text-base"
              style={{ backgroundColor: preview.accent }}
            >
              {preview.primaryCta}
            </a>
            <a href={phoneHref} className="text-lg font-medium tracking-[-0.03em] underline-offset-4 hover:underline">
              {preview.phone}
            </a>
          </div>
          {preview.emergencyPhone && emergencyHref ? (
            <p className="mt-4 text-sm text-[#5C5954]">
              Emergency{" "}
              <a href={emergencyHref} className="font-medium text-[#141413] underline-offset-4 hover:underline">
                {preview.emergencyPhone}
              </a>
            </p>
          ) : null}
        </section>

        <section aria-label="What sets them apart" className="border-y border-[#E4E2DC] bg-white">
          <ul className="mx-auto grid max-w-6xl sm:grid-cols-2 lg:grid-cols-3">
            {preview.differentiators.map((point) => (
              <li
                key={point}
                className="border-b border-[#E4E2DC] px-4 py-5 text-sm leading-relaxed text-[#3F3E3A] sm:px-6 lg:[&:nth-last-child(-n+3)]:border-b-0"
              >
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-[11px] font-medium tracking-[0.16em] text-[#8A8780] uppercase">Services</p>
          <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.03em] sm:text-4xl">What they do</h2>
          <ul className="mt-10 border-t border-[#E4E2DC]">
            {preview.services.map((service, index) => (
              <li
                key={service}
                className="grid grid-cols-[2.5rem_1fr] items-baseline gap-4 border-b border-[#E4E2DC] py-5 sm:grid-cols-[4rem_1fr]"
              >
                <span className="font-display text-lg text-[#8A8780]">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-lg tracking-[-0.02em] sm:text-xl">{service}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="border-t border-[#E4E2DC] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="text-[11px] font-medium tracking-[0.16em] text-[#8A8780] uppercase">Service area</p>
            <h2 className="mt-3 font-display text-3xl font-normal tracking-[-0.03em] sm:text-4xl">Where they work</h2>
            <ul className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3">
              {preview.serviceArea.map((place) => (
                <li key={place} className="border-t border-[#E4E2DC] py-4 text-sm text-[#3F3E3A]">
                  {place}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer style={{ backgroundColor: preview.accent }} className="text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-[11px] font-medium tracking-[0.16em] text-white/70 uppercase">Contact</p>
          <h2 className="mt-3 max-w-xl font-display text-4xl font-normal tracking-[-0.03em] text-balance sm:text-5xl">
            {preview.primaryCta}
          </h2>
          <a href={phoneHref} className="mt-8 inline-block text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            {preview.phone}
          </a>
          {preview.emergencyPhone && emergencyHref ? (
            <p className="mt-3 text-sm text-white/80">
              Emergency{" "}
              <a href={emergencyHref} className="text-white underline-offset-4 hover:underline">
                {preview.emergencyPhone}
              </a>
            </p>
          ) : null}
          <dl className="mt-10 grid gap-6 border-t border-white/20 pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] tracking-[0.16em] text-white/60 uppercase">Email</dt>
              <dd className="mt-2 break-all">
                <a href={`mailto:${preview.email}`} className="underline-offset-4 hover:underline">
                  {preview.email}
                </a>
              </dd>
            </div>
            {preview.address ? (
              <div>
                <dt className="text-[11px] tracking-[0.16em] text-white/60 uppercase">Address</dt>
                <dd className="mt-2 leading-relaxed">{preview.address}</dd>
              </div>
            ) : null}
          </dl>
          <p className="mt-12 max-w-md text-sm leading-relaxed text-white/70">
            {preview.sample
              ? `Sample redesign concept prepared by ${SITE_NAME}. ${preview.businessName} is not a real company.`
              : `Homepage concept prepared by ${SITE_NAME}.`}
          </p>
        </div>
      </footer>
    </div>
  )
}
