import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAF9] text-[#0A0A0B]">
      <SiteHeader showCta={false} />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 py-24 sm:px-6">
        <p className="text-[11px] font-medium tracking-[0.18em] text-[#8A8A86] uppercase">404</p>
        <h1 className="mt-4 font-display text-5xl font-normal tracking-[-0.03em]">This page is not here.</h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C5C59]">
          The link may be mistyped, or this preview is no longer available.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex w-fit rounded-full bg-[#0A0A0B] px-5 py-3 text-sm font-medium text-white"
        >
          Back home
        </Link>
      </main>
      <SiteFooter />
    </div>
  )
}
