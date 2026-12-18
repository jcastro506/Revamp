import type { ComponentType } from "react"
import { AtAllenPreview } from "@/components/previews/at-allen"
import { CarefreeLandscapePreview } from "@/components/previews/carefree-landscape"
import { CoffeyPlumbingPreview } from "@/components/previews/coffey-plumbing"
import { JimThePlumberPreview } from "@/components/previews/jim-the-plumber"
import { LandscapeDesignsPreview } from "@/components/previews/landscape-designs"
import { NationalBakeryPreview } from "@/components/previews/national-bakery"
import { StevensonContractingPreview } from "@/components/previews/stevenson-contracting"
import { TomTaylorElectricPreview } from "@/components/previews/tom-taylor-electric"
import type { LeadPreview } from "@/lib/preview-leads"

const SITES: Record<string, ComponentType<{ lead: LeadPreview }>> = {
  "carefree-landscape-huber-heights-oh": CarefreeLandscapePreview,
  "landscape-designs-mcfarland-wi": LandscapeDesignsPreview,
  "jim-coffey-son-plumbing-heating-jackson-mi": CoffeyPlumbingPreview,
  "jim-the-plumber-cincinnati-oh": JimThePlumberPreview,
  "tom-taylor-electric-syracuse-ny": TomTaylorElectricPreview,
  "stevenson-contracting-orefield-pa": StevensonContractingPreview,
  "at-allen-cpa-raleigh-nc": AtAllenPreview,
  "national-bakery-deli-milwaukee-wi": NationalBakeryPreview,
}

export function LeadPreviewSite({ lead }: { lead: LeadPreview }) {
  const Site = SITES[lead.slug]
  if (!Site) return null
  return <Site lead={lead} />
}
