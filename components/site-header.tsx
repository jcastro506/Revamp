import Link from "next/link"
import { SITE_NAME } from "@/lib/site"

const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
]

export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M9 24V8h8.4a4.6 4.6 0 0 1 0 9.2H9" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M15.2 17.1 23 24" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}

export function SiteHeader({ showCta = true }: { showCta?: boolean }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E5E3] bg-[#FAFAF9]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-[#0A0A0B]">
          <BrandMark />
          <span className="font-sans text-[15px] font-semibold tracking-[-0.03em]">{SITE_NAME}</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-[#3F3F3C] md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-[#0A0A0B]">
              {item.label}
            </a>
          ))}
        </nav>
        {showCta ? (
          <Link
            href="/audit"
            className="inline-flex shrink-0 items-center rounded-full bg-[#0A0A0B] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E3A8A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Get a free preview
          </Link>
        ) : (
          <Link href="/" className="text-sm text-[#3F3F3C] hover:text-[#0A0A0B]">
            Back home
          </Link>
        )}
      </div>
      <nav className="mx-auto flex max-w-6xl gap-5 px-5 pb-3 text-sm text-[#3F3F3C] md:hidden" aria-label="Primary">
        {NAV.map((item) => (
          <a key={item.href} href={item.href} className="hover:text-[#0A0A0B]">
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
