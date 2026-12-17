import Link from "next/link"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <SiteHeader showCta={false} />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 pt-32 pb-24 sm:px-6">
        <p className="text-[11px] font-medium tracking-[0.18em] text-white/40 uppercase">404</p>
        <h1 className="text-shine mt-4 font-display text-6xl font-normal tracking-[-0.03em]">This page is not here.</h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-white/55">
          The link may be mistyped, or this preview is no longer available.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex w-fit rounded-full bg-white px-5 py-3 text-sm font-medium text-black"
        >
          Back home
        </Link>
      </main>
      <SiteFooter />
    </div>
  )
}
