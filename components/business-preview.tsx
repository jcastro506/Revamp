import {
  ArrowRight,
  Clock,
  Droplets,
  Mail,
  MapPin,
  Phone,
  Smile,
  Store,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { getNicheCopy, type BusinessPreview, type PreviewNiche } from "@/lib/previews"
import { SITE_NAME } from "@/lib/site"

const nicheIcons: Record<PreviewNiche, LucideIcon> = {
  "home-services": Droplets,
  restaurant: UtensilsCrossed,
  dental: Smile,
  general: Store,
}

function monogram(name: string) {
  const words = name.split(/\s+/).filter((word) => !/^(and|&|the|of)$/i.test(word))
  return words
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase()
}

function toTel(phone: string) {
  const digits = phone.replace(/\D/g, "")
  const withCountry = digits.length === 10 ? `1${digits}` : digits
  return `tel:+${withCountry}`
}

function accentForeground(hex: string): "#ffffff" | "#142028" {
  const raw = hex.replace("#", "")
  if (!/^[0-9a-fA-F]{6}$/.test(raw)) return "#ffffff"
  const r = parseInt(raw.slice(0, 2), 16)
  const g = parseInt(raw.slice(2, 4), 16)
  const b = parseInt(raw.slice(4, 6), 16)
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance > 0.62 ? "#142028" : "#ffffff"
}

export function BusinessPreviewSite({ preview }: { preview: BusinessPreview }) {
  const copy = getNicheCopy(preview.niche)
  const NicheIcon = nicheIcons[preview.niche]
  const onAccent = accentForeground(preview.accent)
  const phoneHref = toTel(preview.contact.phone)
  const auditHref = `/audit?ref=${encodeURIComponent(preview.slug)}`

  return (
    <div className="min-h-screen bg-[#f6f3ee] text-[#142028]">
      <div className="sticky top-0 z-50 border-b border-white/10 bg-neutral-950 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
            <p className="min-w-0 flex-1 text-[13px] leading-snug text-white/85 sm:text-sm">
              Free homepage redesign concept by{" "}
              <span className="font-semibold text-white">{SITE_NAME}</span>
            </p>
            <Link
              href={auditHref}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-black transition hover:bg-neutral-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-sm"
            >
              Get this for my business
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
        </div>
      </div>

      <header className="border-b border-black/5 bg-[#f6f3ee]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <a href="#top" className="flex min-w-0 items-center gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold"
                style={{ backgroundColor: preview.accent, color: onAccent }}
                aria-hidden="true"
              >
                {monogram(preview.businessName)}
              </span>
              <span className="truncate text-base font-semibold tracking-tight sm:text-lg">
                {preview.businessName}
              </span>
            </a>

            <nav className="hidden items-center gap-6 text-sm font-medium text-[#142028]/75 md:flex">
              <a href="#services" className="hover:text-[#142028]">
                {copy.servicesEyebrow}
              </a>
              <a href="#reviews" className="hover:text-[#142028]">
                {copy.highlightsEyebrow}
              </a>
              <a href="#contact" className="hover:text-[#142028]">
                Contact
              </a>
            </nav>

            <a
              href={phoneHref}
              className="inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ backgroundColor: preview.accent, color: onAccent, outlineColor: preview.accent }}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span className="sm:hidden">{copy.navCta}</span>
              <span className="hidden sm:inline">{preview.contact.phone}</span>
            </a>
          </div>
        </header>

      <main id="top">
        <section
          className="pb-16 pt-12 sm:pb-20 sm:pt-16"
          style={{
            backgroundImage: `radial-gradient(900px 420px at 100% 0%, ${preview.accent}1f, transparent 60%)`,
          }}
        >
          <div className="mx-auto grid max-w-6xl items-end gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
            <div>
              <p
                className="mb-4 inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: preview.accent }}
              >
                <NicheIcon className="h-4 w-4" aria-hidden="true" />
                {preview.city}
                <span className="font-medium text-[#142028]/45">· {copy.label}</span>
              </p>
              <h1 className="max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl md:text-6xl">
                {preview.tagline}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#142028]/75 sm:text-xl">
                {preview.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ backgroundColor: preview.accent, color: onAccent, outlineColor: preview.accent }}
                >
                  {copy.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center rounded-full border border-black/10 bg-white px-6 py-3.5 text-base font-semibold text-[#142028] hover:border-black/20"
                >
                  {copy.secondaryCta}
                </a>
              </div>
              <p className="mt-6 max-w-xl text-sm font-medium text-[#142028]/70">{copy.callout}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {preview.trustPoints.map((point) => (
                  <li
                    key={point}
                    className="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-[#142028]/80 ring-1 ring-black/5"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <aside className="hidden rounded-3xl bg-white p-6 ring-1 ring-black/5 lg:block">
              <p className="text-xs font-bold tracking-widest uppercase" style={{ color: preview.accent }}>
                {copy.navCta}
              </p>
              <a href={phoneHref} className="mt-3 block text-2xl font-bold tracking-tight">
                {preview.contact.phone}
              </a>
              <p className="mt-4 text-sm leading-relaxed text-[#142028]/70">{preview.contact.hours}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#142028]/70">{preview.contact.address}</p>
            </aside>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 border-t border-black/5 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-sm font-bold tracking-widest uppercase" style={{ color: preview.accent }}>
              {copy.servicesEyebrow}
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              {copy.servicesTitle}
            </h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {preview.services.map((service) => (
                <article key={service.title} className="rounded-3xl bg-white p-6 ring-1 ring-black/5 sm:p-8">
                  <h3 className="text-xl font-semibold tracking-tight">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-[#142028]/70">{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-20 border-t border-black/5 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-sm font-bold tracking-widest uppercase" style={{ color: preview.accent }}>
              {copy.highlightsEyebrow}
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              {copy.highlightsTitle}
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {preview.highlights.map((highlight) => (
                <figure key={highlight.name} className="flex h-full flex-col rounded-3xl bg-[#f6f3ee] p-6">
                  <blockquote className="flex-1 text-base leading-relaxed text-[#142028]/85">
                    “{highlight.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm">
                    <div className="font-semibold">{highlight.name}</div>
                    <div className="text-[#142028]/55">{highlight.detail}</div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className="rounded-[2rem] px-6 py-10 sm:px-10 sm:py-14"
            style={{ backgroundColor: preview.accent, color: onAccent }}
          >
            <p className="text-sm font-bold tracking-widest uppercase opacity-80">{copy.contactEyebrow}</p>
            <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              {copy.contactTitle}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed opacity-85 sm:text-lg">
              Serving {preview.area}. Call or email — a real person answers.
            </p>
            <a
              href={phoneHref}
              className="mt-8 inline-flex items-center gap-2 text-3xl font-bold tracking-tight sm:text-4xl"
            >
              <Phone className="h-7 w-7" aria-hidden="true" />
              {preview.contact.phone}
            </a>
            <dl className="mt-10 grid gap-6 border-t border-white/20 pt-8 sm:grid-cols-3">
              <div>
                <dt className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase opacity-70">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  Email
                </dt>
                <dd className="mt-2 break-all font-medium">
                  <a href={`mailto:${preview.contact.email}`} className="underline-offset-4 hover:underline">
                    {preview.contact.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase opacity-70">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Area
                </dt>
                <dd className="mt-2 font-medium leading-relaxed">{preview.contact.address}</dd>
              </div>
              <div>
                <dt className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase opacity-70">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Hours
                </dt>
                <dd className="mt-2 font-medium leading-relaxed">{preview.contact.hours}</dd>
              </div>
            </dl>
          </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div>
            <div className="font-semibold">{preview.businessName}</div>
            <div className="mt-1 text-sm text-[#142028]/60">{preview.city}</div>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#142028]/55">
            This is a free homepage concept by {SITE_NAME}, prepared as a sample. {preview.businessName} is not a live client site.
          </p>
        </div>
      </footer>
    </div>
  )
}
