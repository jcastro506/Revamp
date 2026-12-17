import type { ComponentType } from "react"
import { DentistDemo, DentistPoster } from "@/components/demos/dentist"
import { ElectricianDemo, ElectricianPoster } from "@/components/demos/electrician"
import { LandscaperDemo, LandscaperPoster } from "@/components/demos/landscaper"
import { PlumberDemo, PlumberPoster } from "@/components/demos/plumber"
import { RestaurantDemo, RestaurantPoster } from "@/components/demos/restaurant"
import { SalonDemo, SalonPoster } from "@/components/demos/salon"

/**
 * Ryvia's demo sites: one fictional business per kind of customer, each
 * designed on its own. Real prospects' previews live at /preview/[slug].
 */
export type Demo = {
  slug: string
  name: string
  kind: string
  description: string
  Page: ComponentType
  Poster: ComponentType
}

export const DEMOS: Demo[] = [
  { slug: "plumber", name: "Harbor & Main Plumbing", kind: "Plumber", description: "Same-day plumbing on Long Island’s North Shore.", Page: PlumberDemo, Poster: PlumberPoster },
  { slug: "hair-salon", name: "Bella Studio", kind: "Hair salon", description: "Hair, color and nails in Huntington Village.", Page: SalonDemo, Poster: SalonPoster },
  { slug: "electrician", name: "Brightline Electric", kind: "Electrician", description: "Panels, EV chargers and generators.", Page: ElectricianDemo, Poster: ElectricianPoster },
  { slug: "restaurant", name: "Nonna’s Kitchen", kind: "Restaurant", description: "Handmade pasta and Sunday sauce, every night.", Page: RestaurantDemo, Poster: RestaurantPoster },
  { slug: "dentist", name: "Northshore Family Dental", kind: "Dentist", description: "Gentle dentistry for the whole family.", Page: DentistDemo, Poster: DentistPoster },
  { slug: "landscaper", name: "Greenway Landscapes", kind: "Landscaper", description: "Design, build and care for North Shore yards.", Page: LandscaperDemo, Poster: LandscaperPoster },
]

export function getDemo(slug: string) {
  return DEMOS.find((d) => d.slug === slug)
}

/** Real client sites, shown first. */
export type ClientSite = { name: string; kind: string; url: string; image: string }

export const CLIENTS: ClientSite[] = [
  { name: "A.Studio Day Spa", kind: "Day spa", url: "https://www.astudiodayspa.com/", image: "/work/astudio.jpg" },
]
