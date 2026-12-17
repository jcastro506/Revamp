export type PreviewPhone = {
  label: string
  phone: string
}

export type PreviewLicense = {
  jurisdiction: string
  number: string
}

/**
 * Bespoke homepage designs. "sample" keeps the shared concept template.
 * The five pilot leads each have their own layout.
 */
export type PreviewDesign = "sample" | "ace" | "ty-electric" | "great-lakes" | "dbr" | "drain-brain"

export type BusinessPreview = {
  slug: string
  design: PreviewDesign
  businessName: string
  /** Legal name when it differs from the public name. */
  legalName?: string
  trade: string
  location: string
  tagline: string
  phone: string
  /** Set when the source names the primary line, e.g. "Ithaca". */
  phoneLabel?: string
  emergencyPhone?: string
  extraPhones?: PreviewPhone[]
  email: string
  address?: string
  services: string[]
  serviceArea: string[]
  /**
   * Verified points only, in the source's wording.
   * Pages render these and do not add reviews, ratings, awards, or stats.
   */
  differentiators: string[]
  primaryCta: string
  /** Used by the shared sample template. Bespoke pages carry their own palette. */
  accent: string
  /** Calendar year only when the source states one. */
  foundedYear?: number
  /** Established fact that is not already the tagline or a differentiator. */
  establishedNote?: string
  /** License numbers only when the source states them. */
  licenses?: PreviewLicense[]
  /** Fictional demonstration. Real pilot previews omit this. */
  sample?: boolean
}

const previews: BusinessPreview[] = [
  {
    slug: "sample-plumbing",
    design: "sample",
    businessName: "Harbor & Main Plumbing",
    trade: "Plumbing",
    location: "Port Jefferson, NY",
    tagline: "Same-day plumbing for homes that can’t wait.",
    phone: "(631) 555-0142",
    email: "hello@harborandmain.example",
    services: ["Emergency repairs", "Water heaters", "Drain cleaning", "Fixtures and remodels"],
    serviceArea: ["Port Jefferson", "Setauket", "Stony Brook", "North Shore of Long Island"],
    differentiators: ["Licensed and insured", "Same-day visits", "Upfront pricing"],
    primaryCta: "Call for a same-day visit",
    accent: "#0C4A6E",
    sample: true,
  },
  {
    slug: "ace-plumbing-toledo-oh",
    design: "ace",
    businessName: "Ace Plumbing",
    trade: "Plumbing",
    location: "Toledo, OH",
    tagline: "Your plumber of choice in Northwest Ohio & Southeast Michigan",
    phone: "419.461.1944",
    extraPhones: [{ label: "Also listed", phone: "419.476.1223" }],
    email: "sales@aceplumbingusa.com",
    establishedNote:
      "Josh Barfield, Master Plumber, has been taking care of families' plumbing needs for over 13 years.",
    services: [
      "Drain & sewer cleaning",
      "Water heaters",
      "Sump pumps & backup sump pumps",
      "Bathroom remodeling",
      "Faucets, fixtures & toilets",
      "Pipe thawing",
      "Gas line repairs",
    ],
    serviceArea: [
      "Toledo",
      "Sylvania",
      "Perrysburg",
      "Maumee",
      "Oregon",
      "Point Place",
      "Rossford",
      "Bowling Green",
      "Southeast Michigan",
    ],
    differentiators: [
      "Master plumber-led",
      "FREE estimates before any work",
      "Residential and commercial",
      "BBB accreditation seal displayed",
      "Stands 100% behind its work",
    ],
    primaryCta: "Call for a free, no-hassle quote",
    accent: "#1C2433",
  },
  {
    slug: "ty-electric-rochester-ny",
    design: "ty-electric",
    businessName: "TY Electric Corp.",
    trade: "Electrical",
    location: "Rochester, NY",
    tagline: "Family owned and operated since 1970. Master electrician.",
    phone: "(585) 423-6300",
    emergencyPhone: "(585) 277-5259",
    email: "vickid@tyelectric.com",
    address: "1465 Mt. Read Blvd., Rochester, NY 14606",
    foundedYear: 1970,
    services: [
      "Electrical repairs (wiring, outlets, switches, panels)",
      "Residential, commercial & industrial electrical",
      "Interior wiring & rewiring",
      "Lighting installation, maintenance & retrofits",
      "Generators",
      "24/7 emergency service",
      "Certificate of occupancy inspections",
    ],
    serviceArea: ["Rochester, NY area"],
    differentiators: [
      "Family owned since 1970",
      "Master electrician",
      "Free estimates",
      "Same day service",
      "Fully insured and bonded",
      "All work guaranteed",
    ],
    primaryCta: "Call for a free estimate",
    accent: "#161616",
  },
  {
    slug: "great-lakes-electrical-toledo-oh",
    design: "great-lakes",
    businessName: "Great Lakes Electrical Contracting, Inc.",
    trade: "Electrical",
    location: "Toledo, OH",
    tagline: "Providing quality electrical services for over a quarter century",
    phone: "419-480-1235",
    email: "greg@glecinc.com",
    address: "440 Arco Dr, Toledo, OH 43607",
    foundedYear: 1987,
    licenses: [
      { jurisdiction: "Ohio", number: "16434" },
      { jurisdiction: "Michigan", number: "6107835" },
    ],
    services: [
      "Residential electrical services",
      "Commercial electrical services",
      "Generator installation & service (authorized Generac PowerPro dealer)",
      "24/7 emergency electrical service",
      "Interior & exterior electrical",
    ],
    serviceArea: ["Northwestern Ohio", "Southeastern Michigan"],
    differentiators: [
      "Family owned, established 1987",
      "Licensed and insured in Ohio and Michigan",
      "Free estimates",
      "24/7 emergency service",
      "No job too big or too small",
    ],
    primaryCta: "Contact us / Call 24/7",
    accent: "#083544",
  },
  {
    slug: "dbr-plumbing-syracuse-ny",
    design: "dbr",
    businessName: "DBR Plumbing & Mechanical",
    legalName: "DBR Plumbing Inc.",
    trade: "Plumbing",
    location: "Syracuse, NY",
    tagline: "Solutions looking for a place to happen",
    phone: "(315) 474-8554",
    email: "info@dbrplumbing.com",
    address: "1516 Erie Blvd E, Syracuse, NY 13210",
    services: [
      "Plumbing repair",
      "Water heaters & sump pumps",
      "Sewer & drain",
      "Construction plumbing",
      "Excavation",
      "Same day & emergency service",
    ],
    serviceArea: ["Syracuse, NY", "Onondaga and surrounding counties"],
    differentiators: [
      "Locally owned, over 35 years",
      "Same day service",
      "Emergency service if called in by 10:00 PM, 7 days a week",
      "Master Plumber's License #403",
    ],
    primaryCta: "Contact us today / Call (315) 474-8554",
    accent: "#143F36",
  },
  {
    slug: "drain-brain-ithaca-ny",
    design: "drain-brain",
    businessName: "The Drain Brain",
    legalName: "The Drain Brain Co.",
    trade: "Plumbing, drain & septic services",
    location: "Ithaca, NY",
    tagline: "Locally owned & operated, serving Ithaca and Tompkins County since 1991",
    phone: "(607) 273-8311",
    phoneLabel: "Ithaca",
    extraPhones: [
      { label: "Cortland", phone: "(607) 753-1533" },
      { label: "Elmira", phone: "(607) 739-8311" },
    ],
    email: "info@thedrainbrain.com",
    foundedYear: 1991,
    services: [
      "Sewer & drain cleaning",
      "Plumbing",
      "Septic tank locating & certification",
      "Septic system maintenance",
      "Video pipe inspection",
      "Grease trap cleaning",
      "Frozen pipe service",
      "Hydro-jetting",
    ],
    serviceArea: [
      "Ithaca",
      "Cortland",
      "Tully",
      "Elmira",
      "Corning",
      "Bath",
      "Trumansburg",
      "Seneca Falls",
      "Waverly",
      "Watkins Glen",
    ],
    differentiators: [
      "Since 1991",
      "24 hour emergency service, 7 days a week",
      "Free estimates",
      "Senior discounts",
      "Written warranty on drain and plumbing work",
    ],
    primaryCta: "Request a quote / Call (607) 273-8311",
    accent: "#1A3328",
  },
]

const previewsBySlug = new Map(previews.map((preview) => [preview.slug, preview]))

export function getPreview(slug: string): BusinessPreview | undefined {
  return previewsBySlug.get(slug.trim().toLowerCase())
}

export function getPreviewSlugs(): string[] {
  return previews.map((preview) => preview.slug)
}

export function toTelHref(phone: string): string {
  const digits = phone.replace(/\D/g, "")
  if (digits.length === 10) return `tel:+1${digits}`
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`
  return `tel:+${digits}`
}

/** Primary line, then emergency and any other listed numbers. */
export function previewPhones(preview: BusinessPreview): PreviewPhone[] {
  return [
    { label: preview.phoneLabel ?? "Phone", phone: preview.phone },
    ...(preview.emergencyPhone ? [{ label: "Emergency line", phone: preview.emergencyPhone }] : []),
    ...(preview.extraPhones ?? []),
  ]
}

/** Keep preview attribution to a plain slug before it lands in a lead email. */
export function sanitizePreviewRef(value: unknown): string | null {
  if (typeof value !== "string") return null
  const ref = value.trim().toLowerCase()
  if (!ref || ref.length > 80) return null
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(ref)) return null
  return ref
}
