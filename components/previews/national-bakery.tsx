import { PhoneLink, PreviewCredit, SkipToContent, StickyCall } from "@/components/previews/lead-chrome"
import { groupLeadServices, type LeadPreview } from "@/lib/preview-leads"

const GROUPS = [
  {
    title: "From the oven",
    names: [
      "Scratch-baked breads, hard rolls, buns, and seasonal loaves",
      "Tortes, pies, cupcakes, cookies, donuts, danishes, coffee cakes, and seasonal paczki",
    ],
  },
  {
    title: "Cakes",
    names: ["Custom special-occasion, birthday, graduation, and wedding cakes"],
  },
  {
    title: "The deli",
    names: ["Full-service deli (including Badger Ham) for dine-in or carry-out"],
  },
  {
    title: "The shops",
    names: ["Three Milwaukee-area retail locations (Milwaukee, Brookfield, Greendale)"],
  },
]

const display = "[font-family:var(--font-preview),Georgia,serif]"

export function NationalBakeryPreview({ lead }: { lead: LeadPreview }) {
  const groups = groupLeadServices(lead.services, GROUPS)
  const special = lead.differentiators.find((point) => point.startsWith("Daily special"))
  const story = lead.differentiators.filter((point) => point !== special)

  return (
    <div className="min-h-dvh bg-[#FBF6EE] text-[#2A1C14] selection:bg-[#F0D2C4]">
      <SkipToContent />
      <StickyCall phone={lead.phone} name={lead.businessName} background="#2A1C14" foreground="#FBF6EE" accent="#8E2F2A" />

      <header className="border-b border-[#2A1C14]/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#content" className={`${display} text-xl tracking-[-0.03em] italic`}>
            National
          </a>
          <PhoneLink
            phone={lead.phone}
            className="hidden text-lg font-medium tracking-tight underline-offset-4 hover:underline md:inline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E2F2A]"
          >
            Milwaukee {lead.phone}
          </PhoneLink>
        </div>
      </header>

      <main id="content">
        <section className="mx-auto max-w-6xl px-5 pt-10 pb-6 sm:px-8 md:pt-16">
          <p className="text-[11px] font-semibold tracking-[0.22em] uppercase">
            Milwaukee · Since {lead.foundedYear}
          </p>
          <h1 className={`${display} mt-3 text-[clamp(4.2rem,18vw,8rem)] leading-[0.8] tracking-[-0.04em] italic`}>
            National
          </h1>
          <p className="mt-3 text-sm font-semibold tracking-[0.24em] uppercase">Bakery & Deli</p>
          <div className="mt-5 h-px w-24 bg-[#8E2F2A]" aria-hidden />
          <div className="mt-1 h-px w-24 bg-[#8E2F2A]" aria-hidden />
          <p className={`${display} mt-6 max-w-xl text-2xl leading-snug italic md:text-3xl`}>{lead.tagline}</p>
          <PhoneLink
            phone={lead.phone}
            className="mt-8 flex min-h-16 w-full max-w-sm flex-col justify-center bg-[#8E2F2A] px-5 text-[#FBF6EE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2A1C14]"
          >
            <span className="text-[11px] font-semibold tracking-[0.16em] text-[#FBF6EE]/75 uppercase">
              {lead.primaryCta}
            </span>
            <span className="mt-1 text-2xl font-semibold tracking-tight">{lead.phone}</span>
          </PhoneLink>
          {special ? (
            <p className="mt-8 max-w-xl border border-[#8E2F2A] px-5 py-5 text-lg leading-snug">{special}</p>
          ) : null}
        </section>

        <section aria-label="The bakery" className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
          <ul className="max-w-2xl space-y-4">
            {story.map((point) => (
              <li key={point} className="text-lg leading-relaxed">
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="bakery-case" className="border-t border-[#2A1C14]/12">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="bakery-case" className={`${display} text-4xl italic tracking-[-0.03em] md:text-5xl`}>
              In the case
            </h2>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              {groups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[#8E2F2A] uppercase">{group.title}</h3>
                  <ul className="mt-3 border-t border-[#2A1C14]/15">
                    {group.items.map((service) => (
                      <li key={service} className="border-b border-[#2A1C14]/10 py-3 text-base leading-snug">
                        {service}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="bakery-shops" className="bg-[#F3E6D4]">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
            <h2 id="bakery-shops" className={`${display} text-4xl italic tracking-[-0.03em]`}>
              Three shops
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {(lead.locations ?? []).map((place, index) => (
                <article
                  key={place.label}
                  className={`flex flex-col bg-[#FBF6EE] p-5 ${index === 0 ? "md:bg-[#2A1C14] md:text-[#FBF6EE]" : ""}`}
                >
                  <h3 className="text-[11px] font-semibold tracking-[0.16em] uppercase">{place.label}</h3>
                  <p className="mt-3 text-base leading-relaxed">{place.address}</p>
                  {place.phone ? (
                    <PhoneLink
                      phone={place.phone}
                      className="mt-4 inline-flex min-h-11 items-center text-xl font-semibold tracking-tight underline-offset-4 hover:underline"
                    >
                      {place.phone}
                    </PhoneLink>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="bakery-area" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <h2 id="bakery-area" className="text-[11px] font-semibold tracking-[0.2em] uppercase">
            Around the counter
          </h2>
          <p className={`${display} mt-3 text-3xl leading-snug italic tracking-[-0.03em] md:text-4xl`}>
            {lead.serviceArea.join(" · ")}
          </p>
        </section>

        <footer className="border-t border-[#2A1C14]/15">
          <div className="mx-auto max-w-6xl px-5 pt-10 pb-28 sm:px-8 md:pb-10">
            <a href={`mailto:${lead.email}`} className="text-sm break-all underline-offset-4 hover:underline">
              {lead.email}
            </a>
            <PreviewCredit slug={lead.slug} className="mt-8 max-w-md text-xs leading-relaxed text-[#2A1C14]/65" />
          </div>
        </footer>
      </main>
    </div>
  )
}
