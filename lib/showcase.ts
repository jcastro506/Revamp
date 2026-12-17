export type ShowcaseKind = "client" | "concept"

export type ShowcaseEntry = {
  id: string
  tab: string
  name: string
  kind: ShowcaseKind
  /** Verified outcome copy. Set this only when kind is "client". */
  result?: string
  before: string
  after: string
}

export const showcaseEntries: ShowcaseEntry[] = [
  {
    id: "plumbing",
    tab: "Home Services",
    name: "Reliable Plumbing & Heating",
    kind: "concept",
    before: "/before-plumbing.png",
    after: "/after-plumbing.png",
  },
  {
    id: "restaurant",
    tab: "Restaurant",
    name: "Mama Rosa's Trattoria",
    kind: "concept",
    before: "/before-restaurant.png",
    after: "/after-restaurant.png",
  },
  {
    id: "dental",
    tab: "Dental",
    name: "Bright Smile Family Dentistry",
    kind: "concept",
    before: "/before-dental.png",
    after: "/after-dental.png",
  },
]

export function getShowcaseHeading(entries: readonly ShowcaseEntry[] = showcaseEntries): string {
  const clientCount = entries.filter((entry) => entry.kind === "client").length

  if (clientCount === 0) {
    return "Sample redesign concepts. Drag the slider to see the transformation."
  }

  if (clientCount === entries.length) {
    return "Real local businesses. Drag the slider to see the transformation."
  }

  return "Drag the slider to see the transformation."
}
