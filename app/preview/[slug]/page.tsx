import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BusinessPreviewSite } from "@/components/business-preview"
import { getPreview, getPreviewSlugs } from "@/lib/previews"
import { pageOpenGraph, SITE_NAME } from "@/lib/site"

type PreviewPageProps = {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return getPreviewSlugs().map((slug) => ({ slug }))
}

const robots: Metadata["robots"] = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
  },
}

export async function generateMetadata({ params }: PreviewPageProps): Promise<Metadata> {
  const { slug } = await params
  const preview = getPreview(slug)
  const title = preview ? `${preview.businessName} | ${preview.location}` : `Homepage concept | ${SITE_NAME}`
  const description = preview ? preview.tagline : "A private homepage redesign concept prepared by Ryvia."

  return {
    title: { absolute: title },
    description,
    robots,
    openGraph: {
      ...pageOpenGraph({ title, description }),
      siteName: preview?.businessName ?? SITE_NAME,
    },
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
