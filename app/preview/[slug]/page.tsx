import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BusinessPreviewSite } from "@/components/business-preview"
import { getPreview, getPreviewSlugs } from "@/lib/previews"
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
    },
    openGraph: pageOpenGraph({ title, description }),
  }
}

export default async function PreviewPage({ params }: PreviewPageProps) {
  const { slug } = await params
  const preview = getPreview(slug)

  if (!preview) {
    notFound()
  }

  return <BusinessPreviewSite preview={preview} />
}
