import type { Metadata } from "next"
import { AuditForm } from "@/components/audit-form"
import { pageOpenGraph, SITE_NAME } from "@/lib/site"

const title = `Free Redesign Preview | ${SITE_NAME}`
const description =
  "Tell us about your business and get a free homepage redesign preview from Ryvia. No cost, no obligation."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/audit" },
  openGraph: pageOpenGraph({ title, description, path: "/audit" }),
}

type AuditPageProps = {
  searchParams: Promise<{ ref?: string | string[] }>
}

export default async function AuditPage({ searchParams }: AuditPageProps) {
  const params = await searchParams
  const raw = Array.isArray(params.ref) ? params.ref[0] : params.ref
  return <AuditForm previewRef={raw?.trim() ?? ""} />
}
