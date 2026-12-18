import Link from "next/link"
import type { ReactNode } from "react"
import { toTelHref } from "@/lib/previews"
import { SITE_NAME } from "@/lib/site"

export function SkipToContent() {
  return (
    <a
      href="#content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-black"
    >
      Skip to content
    </a>
  )
}

export function StickyCall({
  phone,
  name,
  background,
  foreground,
  accent,
}: {
  phone: string
  name: string
  background: string
  foreground: string
  accent: string
}) {
  return (
    <a
      href={toTelHref(phone)}
      className="fixed inset-x-0 bottom-0 z-50 flex min-h-16 items-center justify-between gap-4 px-5 md:hidden"
      style={{
        backgroundColor: background,
        color: foreground,
        boxShadow: `inset 0 3px 0 0 ${accent}`,
        paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))",
      }}
      aria-label={`Call ${name} at ${phone}`}
    >
      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase">Tap to call</span>
      <span className="text-lg leading-none font-semibold tracking-tight whitespace-nowrap">{phone}</span>
    </a>
  )
}

export function PreviewCredit({ slug, className }: { slug: string; className?: string }) {
  return (
    <p className={className}>
      Homepage preview prepared by{" "}
      <Link href="/" className="underline decoration-current underline-offset-4">
        {SITE_NAME}
      </Link>
      . This is not the live website.{" "}
      <Link
        href={`/audit?ref=${encodeURIComponent(slug)}`}
        className="underline decoration-current underline-offset-4"
      >
        Ask {SITE_NAME} to build it
      </Link>
      .
    </p>
  )
}

export function PhoneLink({
  phone,
  className,
  children,
}: {
  phone: string
  className?: string
  children?: ReactNode
}) {
  return (
    <a href={toTelHref(phone)} className={className}>
      {children ?? phone}
    </a>
  )
}
