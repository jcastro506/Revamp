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

export const showcaseEntries: ShowcaseEntry[] = [
  {
    id: "ace-plumbing-toledo-oh",
    slug: "ace-plumbing-toledo-oh",
    name: "Ace Plumbing",
    trade: "Plumbing",
    location: "Toledo, OH",
    kind: "concept",
  },
  {
    id: "ty-electric-rochester-ny",
    slug: "ty-electric-rochester-ny",
    name: "TY Electric Corp.",
    trade: "Electrical",
    location: "Rochester, NY",
    kind: "concept",
  },
  {
    id: "great-lakes-electrical-toledo-oh",
    slug: "great-lakes-electrical-toledo-oh",
    name: "Great Lakes Electrical Contracting, Inc.",
    trade: "Electrical",
    location: "Toledo, OH",
    kind: "concept",
  },
  {
    id: "dbr-plumbing-syracuse-ny",
    slug: "dbr-plumbing-syracuse-ny",
    name: "DBR Plumbing & Mechanical",
    trade: "Plumbing",
    location: "Syracuse, NY",
    kind: "concept",
  },
  {
    id: "drain-brain-ithaca-ny",
    slug: "drain-brain-ithaca-ny",
    name: "The Drain Brain",
    trade: "Plumbing, Drain & Septic",
    location: "Ithaca, NY",
    kind: "concept",
  },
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
