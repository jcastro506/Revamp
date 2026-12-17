export type ShowcaseKind = "client" | "concept"

export type ShowcaseEntry = {
  id: string
  /** Slug in lib/previews.ts. Concept cards link to /preview/[slug]. */
  slug: string
  name: string
  trade: string
  location: string
  kind: ShowcaseKind
  /** Verified outcome copy. Set this only when kind is "client". */
  result?: string
}

/**
 * Public work cards only. The five pilot homepages are private:
 * /preview/[slug] is noindex and is not linked from the site.
 */
export const showcaseEntries: ShowcaseEntry[] = [
  {
    id: "sample-plumbing",
    slug: "sample-plumbing",
    name: "Harbor & Main Plumbing",
    trade: "Plumbing",
    location: "Port Jefferson, NY",
    kind: "concept",
  },
]

export function getShowcaseHeading(entries: readonly ShowcaseEntry[] = showcaseEntries): string {
  const clientCount = entries.filter((entry) => entry.kind === "client").length

  if (clientCount === 0) {
    return "Redesign concepts you can open. Not case studies, and not results we haven’t measured."
  }

  if (clientCount === entries.length) {
    return "Work for local businesses. Open a site and walk it the way a customer would."
  }

  return "A mix of launched sites and redesign concepts. The label on each card says which is which."
}
