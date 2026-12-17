import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { DEMOS, getDemo } from "@/lib/demos"
import { SITE_NAME } from "@/lib/site"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return DEMOS.map((d) => ({ slug: d.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const demo = getDemo((await params).slug)
  if (!demo) return {}
  return {
    title: { absolute: `${demo.name} · ${demo.kind} website by ${SITE_NAME}` },
    description: `${demo.description} A demo ${demo.kind.toLowerCase()} website designed by ${SITE_NAME}.`,
  }
}

export default async function DemoPage({ params }: Props) {
  const demo = getDemo((await params).slug)
  if (!demo) notFound()
  const { Page } = demo
  return <Page />
}
