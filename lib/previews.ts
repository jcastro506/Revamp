import { leadPreviews } from "@/lib/preview-leads"

export type BusinessPreview = {
  slug: string
  businessName: string
  trade: string
  location: string
  tagline: string
  phone: string
  emergencyPhone?: string
  email: string
  address?: string
  services: string[]
  serviceArea: string[]
  /** Verified points only. The preview template renders these and nothing else as trust copy. */
  differentiators: string[]
  primaryCta: string
  /** Dark hex for buttons. White text sits on it. */
  accent: string
  /** Fictional demonstration. Real pilot previews omit this. */
  sample?: boolean
}

const previews: BusinessPreview[] = [
  {
    slug: "sample-plumbing",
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
    businessName: "Ace Plumbing",
    trade: "Plumbing",
    location: "Toledo, OH",
    tagline: "Your plumber of choice in Northwest Ohio & Southeast Michigan",
    phone: "419.461.1944",
    email: "sales@aceplumbingusa.com",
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
      "Free estimates before any work",
      "Residential and commercial",
      "BBB accredited",
      "100% satisfaction commitment",
    ],
    primaryCta: "Call for a free, no-hassle quote",
    accent: "#0E3A4C",
  },
  {
    slug: "ty-electric-rochester-ny",
    businessName: "TY Electric Corp.",
    trade: "Electrical",
    location: "Rochester, NY",
    tagline: "Family owned and operated since 1970. Master electrician.",
    phone: "(585) 423-6300",
    emergencyPhone: "(585) 277-5259",
    email: "vickid@tyelectric.com",
    address: "1465 Mt. Read Blvd., Rochester, NY 14606",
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
    accent: "#1C2744",
  },
  {
    slug: "great-lakes-electrical-toledo-oh",
    businessName: "Great Lakes Electrical Contracting, Inc.",
    trade: "Electrical",
    location: "Toledo, OH",
    tagline: "Quality residential, commercial & generator electrical services since 1987",
    phone: "419-480-1235",
    email: "greg@glecinc.com",
    address: "440 Arco Dr, Toledo, OH 43607",
    services: [
      "Residential electrical services",
      "Commercial electrical services",
      "Generator installation & service (authorized Generac PowerPro dealer)",
      "24/7 emergency electrical service",
      "Interior & exterior electrical",
    ],
    serviceArea: ["Northwestern Ohio", "Southeastern Michigan"],
    differentiators: [
      "Family owned since 1987",
      "Licensed & insured in Ohio (#16434) and Michigan (#6107835)",
      "Authorized Generac PowerPro dealer",
      "Free estimates",
      "24/7 emergency service",
    ],
    primaryCta: "Call 24/7 for an estimate",
    accent: "#16324F",
  },
  {
    slug: "dbr-plumbing-syracuse-ny",
    businessName: "DBR Plumbing & Mechanical",
    trade: "Plumbing",
    location: "Syracuse, NY",
    tagline: "Locally owned plumbing & mechanical experts for over 35 years",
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
      "Locally owned for over 35 years",
      "Same day service",
      "Emergency service 7 days a week (call by 10:00 PM)",
      "Master Plumber's License #403",
    ],
    primaryCta: "Call (315) 474-8554 today",
    accent: "#1A3330",
  },
  {
    slug: "drain-brain-ithaca-ny",
    businessName: "The Drain Brain",
    trade: "Plumbing, Drain & Septic",
    location: "Ithaca, NY",
    tagline: "Locally owned & operated, serving Ithaca and Tompkins County since 1991",
    phone: "(607) 273-8311",
    email: "info@thedrainbrain.com",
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
      "Serving the Finger Lakes since 1991",
      "24/7 emergency service",
      "Free estimates",
      "Senior discounts",
      "Written warranty on drain and plumbing work",
    ],
    primaryCta: "Call (607) 273-8311 for a free estimate",
    accent: "#243044",
  },
]

const catalog = [...previews, ...leadPreviews]
const previewsBySlug = new Map(catalog.map((preview) => [preview.slug, preview]))

export function getPreview(slug: string): BusinessPreview | undefined {
  return previewsBySlug.get(slug.trim().toLowerCase())
}

export function getPreviewSlugs(): string[] {
  return catalog.map((preview) => preview.slug)
}

export function toTelHref(phone: string): string {
  const digits = phone.replace(/\D/g, "")
  if (digits.length === 10) return `tel:+1${digits}`
  if (digits.length === 11 && digits.startsWith("1")) return `tel:+${digits}`
  return `tel:+${digits}`
}

/** Keep preview attribution to a plain slug before it lands in a lead email. */
export function sanitizePreviewRef(value: unknown): string | null {
  if (typeof value !== "string") return null
  const ref = value.trim().toLowerCase()
  if (!ref || ref.length > 80) return null
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(ref)) return null
  return ref
}
