import type { BusinessPreview } from "@/lib/previews"

export type LeadPhone = {
  label: string
  phone: string
}

export type LeadLocation = {
  label: string
  address: string
  phone?: string
  phoneLabel?: string
}

/**
 * Private homepage concepts for leads 6–13.
 * Extra fields stay off the shared BusinessPreview type so the other
 * preview branch can keep editing that type on its own.
 */
export type LeadPreview = BusinessPreview & {
  legalName?: string
  phoneLabel?: string
  extraPhones?: LeadPhone[]
  /** Shown as text. Never rendered as a tel: link. */
  fax?: string
  locations?: LeadLocation[]
  /** Calendar year only when the source states one. */
  foundedYear?: number
  /** Named person only when the source states one. */
  principal?: string
}

const leads: LeadPreview[] = [
  {
    slug: "carefree-landscape-huber-heights-oh",
    businessName: "Carefree Landscape",
    legalName: "Carefree Landscape Maintenance Co.",
    trade: "Landscaping",
    location: "Huber Heights, OH",
    tagline: "Providing Carefree service since 1980.",
    phone: "(937) 237-0817",
    phoneLabel: "Phone",
    email: "carefreeland@aol.com",
    address: "5540 Fishburg Rd., Huber Heights, OH 45424",
    foundedYear: 1980,
    principal: "Dan Dimiduk",
    services: [
      "Lot clearing",
      "Pavers",
      "Sodding and mulching",
      "Planting trees, shrubs and flowers",
      "Earthwork",
      "Gravel driveways",
      "Seeding",
      "Retaining walls",
      "Lawns",
      "Drainage",
    ],
    serviceArea: ["Huber Heights, Ohio"],
    differentiators: [
      "In business since 1980",
      "Owner-operated by Dan Dimiduk",
      "Owns a Bobcat skid steer with a tree shear for light wood lot clearing and grading",
      "Solar thermal greenhouse and sustainable technology research through Shangri-La Research",
    ],
    primaryCta: "Call (937) 237-0817",
    accent: "#1B271C",
  },
  {
    slug: "landscape-designs-mcfarland-wi",
    businessName: "Landscape Designs, Inc.",
    trade: "Landscape design and nursery",
    location: "McFarland, WI",
    tagline: "Custom residential landscapes for Madison, Dane County, and southern Wisconsin.",
    phone: "(608) 233-4215",
    phoneLabel: "Office",
    extraPhones: [
      { label: "Nursery manager", phone: "608-490-1820" },
      { label: "Lecture reservations", phone: "608-209-3436" },
    ],
    email: "LDi@landscapedesigns.bz",
    address: "3290 Elvehjem Road, McFarland, WI 53558",
    locations: [
      {
        label: "Office",
        address: "5434 Dahlen Drive, Madison, WI 53705",
        phone: "(608) 233-4215",
      },
      {
        label: "Nursery",
        address: "3290 Elvehjem Road, McFarland, WI 53558",
        phone: "608-490-1820",
        phoneLabel: "Nursery manager",
      },
    ],
    foundedYear: 1997,
    principal: "Steve Lesch",
    services: [
      "Custom residential landscape design and installation",
      "Entrances, patios and walks",
      "Timber, natural stone and modular concrete retaining walls",
      "Brick and paver installations",
      "Aquatic features, ponds and waterfalls",
      "Theme, rock, zen and oriental (Japanese/Chinese) gardens",
      "Trees, shrubs and perennials",
      "12-volt landscape and garden lighting",
      "Digitally recorded landscape consultations",
      "Plant nursery (about 15,000 perennials and woody ornamentals grown annually)",
    ],
    serviceArea: ["Madison", "Dane County", "Southern Wisconsin"],
    differentiators: [
      "Founded in 1997; owner designing residential landscapes since 1973",
      "One of the first certified Nightscapers in Wisconsin (certified 1983)",
      "Grows its own nursery stock",
      "Guarantees plants it installs for one year",
      "Free lecture series at the nursery",
      "Publishes plant newsletters and care guides",
    ],
    primaryCta: "Call the office",
    accent: "#243028",
  },
  {
    slug: "jim-coffey-son-plumbing-heating-jackson-mi",
    businessName: "Jim Coffey & Son Plumbing and Heating",
    legalName: "Jim Coffey & Son Plumbing and Heating, LLC",
    trade: "Plumbing and heating",
    location: "Jackson, MI",
    tagline: "Plumbing and heating since 1955.",
    phone: "517-764-7575",
    phoneLabel: "Phone",
    fax: "517-764-9695",
    email: "coffeyplumbing@sbcglobal.net",
    address: "2035 Brooklyn Road, Jackson, Michigan 49203",
    foundedYear: 1955,
    services: [
      "Repair leaks",
      "Water heater change out",
      "Tankless water heaters",
      "Sump pumps and pressure tanks",
      "New construction plumbing",
      "Remodels and replumbing homes",
      "Replace toilets, tubs/showers and sinks",
      "Hydronic heating",
      "Boiler installation and change out",
      "Medical gas lines",
      "Back-flow prevention",
      "Air line systems",
      "Sewer/water line excavation",
    ],
    serviceArea: [
      "Jackson County",
      "Calhoun County",
      "Ingham County",
      "Lenawee County",
      "Washtenaw County",
    ],
    differentiators: [
      "Since 1955",
      "Fully licensed and insured; all technicians are Master Plumbers or Journeymen",
      "Free estimates",
      "Quick response time",
      "Full service: industrial, commercial and residential",
      "Member of the Home Builders Association of Jackson Michigan and the Jackson Commercial Contractors Association",
      "Authorized dealer for Kohler, American Standard, Mansfield, Delta and Moen",
    ],
    primaryCta: "Call for a free estimate",
    accent: "#1A1C19",
  },
  {
    slug: "jim-the-plumber-cincinnati-oh",
    businessName: "Jim the Plumber",
    legalName: "Jim The Plumber LLC",
    trade: "Plumbing",
    location: "Cincinnati, OH",
    tagline: "Plumbing service and repairs in Cincinnati.",
    phone: "513-731-0602",
    phoneLabel: "Phone",
    extraPhones: [{ label: "Alternate", phone: "513-315-2805" }],
    fax: "513-731-3269",
    email: "jimtheplumber45212@yahoo.com",
    address: "6168 Fairway Dr, Cincinnati, OH 45212",
    services: [
      "Plumbing service and repairs",
      "Water heater replacement (standard or tankless)",
      "Faucet repair or replacement",
      "Drain cleaning (conventional or high pressure jet)",
      "Sewer line cleaning and inspection",
      "Water line replacement",
      "Tile and stone installation / complete remodeling",
      "Drain and vent line installation and replacement",
      "Complete or partial plumbing replacement",
      "Sump pump and battery backup systems",
      "Kitchen and bathroom remodeling",
    ],
    serviceArea: ["Cincinnati, Ohio"],
    differentiators: [
      "OH Lic #44846",
      "Free consultations",
      "Award-winning service",
      "Satisfaction guarantee",
      "Complete cost given before any work is done",
      "No subs or temps are used",
      "Accepts all major credit cards and checks",
      "$20 off next service when mentioning the ad",
    ],
    primaryCta: "Call for a free consultation",
    accent: "#2C211C",
  },
  {
    slug: "tom-taylor-electric-syracuse-ny",
    businessName: "Tom Taylor Electric",
    trade: "Electrical",
    location: "Syracuse, NY",
    tagline: "Fair and friendly - for your home or business.",
    phone: "(315) 218-6790",
    phoneLabel: "Phone",
    email: "tomtaylorelectric@gmail.com",
    address: "915 Cumberland Ave., Syracuse, NY 13210",
    services: [
      "Full service electrical installations and repair",
      "Residential electrical service",
      "Light commercial electrical service",
      "Old home electrical servicing",
    ],
    serviceArea: ["Syracuse, New York"],
    differentiators: [
      "29 years experience",
      "Expert at old homes and the special care they require",
      "Insured by local provider, Central Co-Operative of Baldwinsville, NY",
      "Fair and friendly - for your home or business",
    ],
    primaryCta: "Call (315) 218-6790",
    accent: "#1E1A16",
  },
  {
    slug: "stevenson-contracting-orefield-pa",
    businessName: "Stevenson Contracting",
    legalName: "Stevenson Contracting, LLC",
    trade: "Commercial roofing",
    location: "Orefield, PA",
    tagline: "Commercial and industrial roofing, with over 30 years in the field.",
    phone: "610-390-9510",
    phoneLabel: "24/7",
    fax: "610-530-7079",
    email: "bruce@stevensoncontracting.net",
    address: "2534 PA Route 309, Orefield, PA 18069",
    principal: "Bruce Stevenson",
    services: [
      "Commercial and industrial new roofs and reroofs",
      "Roof repairs and roof restoration",
      "Low and No Odor Modified Roof Systems",
      "Single-ply, built-up, rubber, metal, and shingle roofing systems",
      "Roof coating systems",
      "Preventative roofing maintenance programs and inspections",
      "24/7 emergency roofing repair service",
    ],
    serviceArea: ["Lehigh Valley, PA", "Pennsylvania (PA)", "New Jersey (NJ)", "New York (NY)", "Maryland (MD)"],
    differentiators: [
      "Over 30 years of commercial and industrial roofing experience",
      "Approved applicator for major manufacturers: Polyglass, GAF, Firestone, Versico, JP Stevens, RPM, and ER Systems",
      "30-year warranties available",
      "Licensed, insured, bonded, and member of National Roofing Contractors Association (NRCA)",
      "24/7 emergency repair service (610-390-9510)",
      "Free consultation, roof evaluation, and estimate",
    ],
    primaryCta: "Call for a free roof evaluation",
    accent: "#14181C",
  },
  {
    slug: "at-allen-cpa-raleigh-nc",
    businessName: "A.T. Allen & Company, L.L.P.",
    trade: "CPA and accounting",
    location: "Raleigh, NC",
    tagline: "An independent CPA partnership serving Raleigh since 1926.",
    phone: "919-781-7550",
    phoneLabel: "Office",
    fax: "919-781-7525",
    email: "administrator@atallencpa.com",
    address: "2245 Gateway Access Point, Suite 201, Raleigh, NC 27607",
    foundedYear: 1926,
    services: [
      "Accounting services and financial statements",
      "Audits, reviews, and compilations",
      "Monthly bookkeeping / write-up (in-house and remote access)",
      "Individual and business income tax planning and preparation",
      "Estate and trust tax preparation",
      "IRS and state audit representation",
      "Payroll reporting and sales tax services",
      "QuickBooks setup, support, and training (plus MAS 200)",
      "Business startup services, entity selection, succession planning, and M&A",
      "Estate planning and retirement planning",
    ],
    serviceArea: ["Raleigh, NC"],
    differentiators: [
      "Founded in 1926 — serving the Raleigh community for 100 years",
      "Operated continuously as an independent partnership",
      "Full-service CPA firm serving both individuals and businesses with close, personal attention",
      "Both in-house and remote-access bookkeeping and QuickBooks training",
    ],
    primaryCta: "Call the office",
    accent: "#1C1915",
  },
  {
    slug: "national-bakery-deli-milwaukee-wi",
    businessName: "National Bakery & Deli",
    trade: "Bakery and deli",
    location: "Milwaukee, WI",
    tagline: "Scratch-baked in Milwaukee since 1925.",
    phone: "(414) 672-1620",
    phoneLabel: "Milwaukee",
    extraPhones: [
      { label: "Brookfield (West)", phone: "(262) 827-4097" },
      { label: "Greendale (South)", phone: "(414) 423-4620" },
    ],
    email: "bakery@NationalBakery.com",
    address: "3200 S. 16th St., Milwaukee, WI 53215",
    locations: [
      {
        label: "Milwaukee",
        address: "3200 S. 16th St., Milwaukee, WI 53215",
        phone: "(414) 672-1620",
      },
      {
        label: "Brookfield (West)",
        address: "13820 W. Greenfield Ave., Brookfield, WI 53005",
        phone: "(262) 827-4097",
      },
      {
        label: "Greendale (South)",
        address: "5637 Broad St., Greendale, WI 53219",
        phone: "(414) 423-4620",
      },
    ],
    foundedYear: 1925,
    services: [
      "Scratch-baked breads, hard rolls, buns, and seasonal loaves",
      "Custom special-occasion, birthday, graduation, and wedding cakes",
      "Tortes, pies, cupcakes, cookies, donuts, danishes, coffee cakes, and seasonal paczki",
      "Full-service deli (including Badger Ham) for dine-in or carry-out",
      "Three Milwaukee-area retail locations (Milwaukee, Brookfield, Greendale)",
    ],
    serviceArea: ["Milwaukee, WI", "Brookfield, WI", "Greendale, WI", "Greater Milwaukee area, WI"],
    differentiators: [
      "101 years in business — founded in 1925 in Milwaukee by Louis Wisniewski",
      "Voted 2025 Best Bakery by the Wisconsin Bakers Association",
      "Three convenient locations across Milwaukee, Brookfield, and Greendale",
      "Daily special: 6 free hard rolls with the purchase of 1 lb of Badger Ham every day",
    ],
    primaryCta: "Call the Milwaukee bakery",
    accent: "#2A1C14",
  },
]

const leadsBySlug = new Map(leads.map((lead) => [lead.slug, lead]))

export const leadPreviews: readonly LeadPreview[] = leads

export function getLeadPreview(slug: string): LeadPreview | undefined {
  return leadsBySlug.get(slug.trim().toLowerCase())
}

export function groupLeadServices(
  services: readonly string[],
  groups: readonly { title: string; names: readonly string[] }[],
) {
  const used = new Set<string>()
  const grouped: { title: string; items: string[] }[] = []

  for (const group of groups) {
    const items = services.filter((service) => group.names.includes(service) && !used.has(service))
    for (const item of items) used.add(item)
    if (items.length > 0) grouped.push({ title: group.title, items })
  }

  const rest = services.filter((service) => !used.has(service))
  if (rest.length > 0) grouped.push({ title: "Also", items: rest })
  return grouped
}

/** Extra numbers that are not already printed on a location card. */
export function phonesNotOnLocations(lead: LeadPreview): LeadPhone[] {
  const placed = new Set(
    (lead.locations ?? []).flatMap((location) => (location.phone ? [location.phone] : [])),
  )
  return (lead.extraPhones ?? []).filter((line) => !placed.has(line.phone))
}
