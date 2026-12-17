export type PreviewNiche = "home-services" | "restaurant" | "dental" | "general"

export type PreviewService = {
  title: string
  description: string
}

export type PreviewHighlight = {
  quote: string
  name: string
  detail: string
}

export type PreviewContact = {
  phone: string
  email: string
  address: string
  hours: string
}

export type BusinessPreview = {
  slug: string
  businessName: string
  niche: PreviewNiche
  city: string
  area: string
  tagline: string
  description: string
  services: PreviewService[]
  highlights: PreviewHighlight[]
  contact: PreviewContact
  /** Dark or mid hex used for buttons and highlights, e.g. "#0c4a6e". */
  accent: string
  trustPoints: string[]
}

export type NicheCopy = {
  label: string
  navCta: string
  primaryCta: string
  secondaryCta: string
  servicesEyebrow: string
  servicesTitle: string
  highlightsEyebrow: string
  highlightsTitle: string
  contactEyebrow: string
  contactTitle: string
  callout: string
}

const nicheCopy: Record<PreviewNiche, NicheCopy> = {
  "home-services": {
    label: "Home services",
    navCta: "Call now",
    primaryCta: "Request service",
    secondaryCta: "See services",
    servicesEyebrow: "Services",
    servicesTitle: "The jobs we show up for",
    highlightsEyebrow: "Reviews",
    highlightsTitle: "Neighbors who called us",
    contactEyebrow: "Service area",
    contactTitle: "Need someone today?",
    callout: "Most repairs are scheduled the same day you call.",
  },
  restaurant: {
    label: "Restaurant",
    navCta: "Reserve",
    primaryCta: "Reserve a table",
    secondaryCta: "See the menu",
    servicesEyebrow: "The menu",
    servicesTitle: "What people come back for",
    highlightsEyebrow: "Guests",
    highlightsTitle: "From the dining room",
    contactEyebrow: "Visit",
    contactTitle: "Come hungry",
    callout: "Walk-ins are welcome. Weekends go faster with a reservation.",
  },
  dental: {
    label: "Dental",
    navCta: "Book",
    primaryCta: "Book a visit",
    secondaryCta: "Our care",
    servicesEyebrow: "Care",
    servicesTitle: "Dentistry that feels calm",
    highlightsEyebrow: "Patients",
    highlightsTitle: "From the people we treat",
    contactEyebrow: "The practice",
    contactTitle: "New patients are welcome",
    callout: "New patients are usually seen within a week.",
  },
  general: {
    label: "Local business",
    navCta: "Contact",
    primaryCta: "Get in touch",
    secondaryCta: "What we do",
    servicesEyebrow: "Services",
    servicesTitle: "How we can help",
    highlightsEyebrow: "Reviews",
    highlightsTitle: "What locals say",
    contactEyebrow: "Contact",
    contactTitle: "Let’s talk",
    callout: "Locally owned, and easy to reach.",
  },
}

const previews: BusinessPreview[] = [
  {
    slug: "sample-plumbing",
    businessName: "Harbor & Main Plumbing",
    niche: "home-services",
    city: "Port Jefferson, NY",
    area: "the North Shore of Long Island",
    tagline: "Same-day plumbing for homes that can’t wait.",
    description:
      "Leaks, water heaters, slow drains, and the Saturday-night surprises. A licensed crew that shows up, explains the price before the work starts, and leaves the place cleaner than we found it.",
    services: [
      {
        title: "Emergency repairs",
        description:
          "Burst pipes, overflowing fixtures, and no-hot-water calls. We answer and roll a truck the same day.",
      },
      {
        title: "Water heaters",
        description:
          "Repair or replacement for tank and tankless units, sized for the house you actually live in.",
      },
      {
        title: "Drain cleaning",
        description:
          "Kitchen stacks, main lines, and the slow tub that has been “fine” for a year.",
      },
      {
        title: "Fixtures and remodels",
        description:
          "Faucets, toilets, showers, and the rough-in before the tile goes up.",
      },
    ],
    highlights: [
      {
        quote:
          "They were here two hours after I called about a leaking water heater. Clear price, no mess left behind.",
        name: "Denise P.",
        detail: "Port Jefferson",
      },
      {
        quote:
          "We booked them for a kitchen remodel. They coordinated with our contractor and hit every date.",
        name: "Andre L.",
        detail: "Setauket",
      },
      {
        quote:
          "Finally someone who explained the options instead of pushing the most expensive one.",
        name: "Chris M.",
        detail: "Stony Brook",
      },
    ],
    contact: {
      phone: "(631) 555-0142",
      email: "hello@harborandmain.example",
      address: "Serving Port Jefferson, Setauket, and the North Shore",
      hours: "Mon–Sat, 7am–7pm · Emergencies 24/7",
    },
    accent: "#0c4a6e",
    trustPoints: ["Licensed and insured", "Same-day visits", "Upfront pricing"],
  },
]

const previewsBySlug = new Map(previews.map((preview) => [preview.slug, preview]))

export function getNicheCopy(niche: PreviewNiche): NicheCopy {
  return nicheCopy[niche]
}

export function getPreview(slug: string): BusinessPreview | undefined {
  return previewsBySlug.get(slug.trim().toLowerCase())
}

export function getPreviewSlugs(): string[] {
  return previews.map((preview) => preview.slug)
}

/** Keep preview attribution to a plain slug before it lands in a lead email. */
export function sanitizePreviewRef(value: unknown): string | null {
  if (typeof value !== "string") return null
  const ref = value.trim().toLowerCase()
  if (!ref || ref.length > 80) return null
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(ref)) return null
  return ref
}
