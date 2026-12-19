import type { ComponentType } from "react"
import { AcePlumbingPreview } from "@/components/previews/ace-plumbing"
import { DbrPlumbingPreview } from "@/components/previews/dbr-plumbing"
import { DrainBrainPreview } from "@/components/previews/drain-brain"
import { GreatLakesElectricalPreview } from "@/components/previews/great-lakes-electrical"
import { TyElectricPreview } from "@/components/previews/ty-electric"
import type { BusinessPreview } from "@/lib/previews"
import type { LeadPreview } from "@/lib/preview-leads"

const PILOTS: Record<string, { Site: ComponentType<{ lead: LeadPreview }>; extras?: Partial<LeadPreview> }> = {
  "ace-plumbing-toledo-oh": { Site: AcePlumbingPreview },
  "ty-electric-rochester-ny": { Site: TyElectricPreview },
  "great-lakes-electrical-toledo-oh": { Site: GreatLakesElectricalPreview },
  "dbr-plumbing-syracuse-ny": {
    Site: DbrPlumbingPreview,
    extras: { legalName: "DBR Plumbing Inc." },
  },
  "drain-brain-ithaca-ny": {
    Site: DrainBrainPreview,
    extras: { legalName: "The Drain Brain Co." },
  },
}

export function isPilotPreviewSlug(slug: string) {
  return slug in PILOTS
}

export function PilotPreviewSite({ preview }: { preview: BusinessPreview }) {
  const entry = PILOTS[preview.slug]
  if (!entry) return null
  const lead: LeadPreview = { ...preview, ...entry.extras }
  const Site = entry.Site
  return <Site lead={lead} />
}
