import type { ComponentType } from "react"
import { AlternativePlumbingPreview } from "@/components/previews/alternative-plumbing"
import { AtAllenPreview } from "@/components/previews/at-allen"
import { BanddAutoPreview } from "@/components/previews/bandd-auto"
import { CarefreeLandscapePreview } from "@/components/previews/carefree-landscape"
import { CoffeyPlumbingPreview } from "@/components/previews/coffey-plumbing"
import { CollisonsBodyPreview } from "@/components/previews/collisons-body"
import { DetailedByBakerPreview } from "@/components/previews/detailed-by-baker"
import { DtailsPetSalonPreview } from "@/components/previews/dtails-pet-salon"
import { ElectricAndPlumbingPreview } from "@/components/previews/electric-and-plumbing"
import { HairAndNailDepotPreview } from "@/components/previews/hair-and-nail-depot"
import { JimThePlumberPreview } from "@/components/previews/jim-the-plumber"
import { LanierPlumbingPreview } from "@/components/previews/lanier-plumbing"
import { LandscapeDesignsPreview } from "@/components/previews/landscape-designs"
import { NationalBakeryPreview } from "@/components/previews/national-bakery"
import { PotomacBakeryPreview } from "@/components/previews/potomac-bakery"
import { StevensonContractingPreview } from "@/components/previews/stevenson-contracting"
import { StudioBSalonPreview } from "@/components/previews/studio-b-salon"
import { SymphonyCleanersPreview } from "@/components/previews/symphony-cleaners"
import { TarletonOakPreview } from "@/components/previews/tarleton-oak"
import { TomsAutoPreview } from "@/components/previews/toms-auto"
import { TomTaylorElectricPreview } from "@/components/previews/tom-taylor-electric"
import { TriCountyPlumbingPreview } from "@/components/previews/tri-county-plumbing"
import { TwinOaksLandscapePreview } from "@/components/previews/twin-oaks-landscape"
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
  "potomac-bakery-pittsburgh-pa": PotomacBakeryPreview,
  "lanier-plumbing-austin-tx": LanierPlumbingPreview,
  "toms-auto-service-apollo-pa": TomsAutoPreview,
  "symphony-cleaners-new-york-ny": SymphonyCleanersPreview,
  "tri-county-plumbing-gresham-or": TriCountyPlumbingPreview,
  "tarleton-oak-service-center-charlottesville-va": TarletonOakPreview,
  "collisons-body-shop-essex-md": CollisonsBodyPreview,
  "dtails-pet-salon-cheney-wa": DtailsPetSalonPreview,
  "twin-oaks-landscape-group-woodstock-ga": TwinOaksLandscapePreview,
  "alternative-plumbing-construction-saint-helen-mi": AlternativePlumbingPreview,
  "studio-b-salon-shreveport-la": StudioBSalonPreview,
  "the-hair-and-nail-depot-high-springs-fl": HairAndNailDepotPreview,
  "electric-and-plumbing-services-honesdale-pa": ElectricAndPlumbingPreview,
  "b-and-d-auto-repair-hopkinsville-ky": BanddAutoPreview,
  "detailed-by-baker-douglassville-pa": DetailedByBakerPreview,
}

export function LeadPreviewSite({ lead }: { lead: LeadPreview }) {
  const Site = SITES[lead.slug]
  if (!Site) return null
  return <Site lead={lead} />
}
