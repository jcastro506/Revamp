import type { Metadata } from "next"
import { AuditForm } from "@/components/audit-form"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { pageOpenGraph, pageTwitter, SITE_NAME } from "@/lib/site"

const title = `Free preview | ${SITE_NAME}`
const description =
  "Tell us about your business. Ryvia sends a free custom homepage preview. No credit card."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/audit" },
  openGraph: pageOpenGraph({ title, description, path: "/audit" }),
  twitter: pageTwitter({ title, description }),
}

type AuditPageProps = {
  searchParams: Promise<{ ref?: string | string[] }>
}

export default async function AuditPage({ searchParams }: AuditPageProps) {
  const params = await searchParams
  const raw = Array.isArray(params.ref) ? params.ref[0] : params.ref

  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader showCta={false} />
      <main className="mx-auto grid max-w-6xl gap-12 px-5 pt-32 pb-20 sm:px-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:pt-40 md:pb-28">
        <div>
          <p className="text-[11px] font-medium tracking-[0.18em] text-white/76 uppercase">Free preview</p>
          <h1 className="mt-4 text-shine font-display text-5xl leading-[1.04] font-normal tracking-[-0.03em] text-balance sm:text-5xl">
            Tell us about the business.
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-white/74 sm:text-base">
            Free custom homepage preview • No credit card • Sent straight to your inbox
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/80">
            A link to the current site is enough. If there is no site yet, say what the business does and where it works. We reply with a homepage, not a pitch deck.
          </p>
        </div>
        <AuditForm previewRef={raw?.trim() ?? ""} />
      </main>
      <SiteFooter />
    </div>
  )
}
