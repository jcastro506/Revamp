import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BusinessPreviewSite } from "@/components/business-preview"
import { LeadPreviewSite } from "@/components/previews/lead-site"
import { isPilotPreviewSlug, PilotPreviewSite } from "@/components/previews/pilot-site"
import { RyviaCtaBar } from "@/components/previews/ryvia-cta-bar"
import { getPreview, getPreviewSlugs } from "@/lib/previews"
import { getLeadPreview } from "@/lib/preview-leads"
import { pageOpenGraph, SITE_NAME } from "@/lib/site"

type PreviewPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getPreviewSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PreviewPageProps): Promise<Metadata> {
  const { slug } = await params
  const preview = getPreview(slug)
  const title = preview
    ? `${preview.businessName} homepage concept | ${SITE_NAME}`
    : `Homepage concept | ${SITE_NAME}`
  const description = preview
    ? `${preview.tagline} A private homepage redesign concept prepared by Ryvia.`
    : "A private homepage redesign concept prepared by Ryvia."

  return {
    title: { absolute: title },
    description,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    },
    openGraph: pageOpenGraph({ title, description }),
  }
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { slug } = await params
  const lead = getLeadPreview(slug)
  if (lead) {
    return (
      <>
        <LeadPreviewSite lead={lead} />
        <RyviaCtaBar slug={lead.slug} businessName={lead.businessName} accent={lead.accent} />
      </>
    )
  }

  const preview = getPreview(slug)
  if (!preview) notFound()

  const site = isPilotPreviewSlug(preview.slug) ? (
    <PilotPreviewSite preview={preview} />
  ) : (
    <BusinessPreviewSite preview={preview} />
  )

  return (
    <>
      {site}
      <RyviaCtaBar slug={preview.slug} businessName={preview.businessName} accent={preview.accent} />
    </>
  )
}
