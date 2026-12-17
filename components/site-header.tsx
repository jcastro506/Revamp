"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { SITE_NAME } from "@/lib/site"

const NAV = [
  { href: "/#work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
]

export function BrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="8" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M10 24V8h7.4a4.6 4.6 0 0 1 0 9.2H10" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M16.2 17.1 23 24" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

export function SiteHeader({ showCta = true }: { showCta?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled || open ? "border-b border-white/[0.06] bg-black/70 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-white" onClick={() => setOpen(false)}>
          <BrandMark />
          <span className="text-[15px] font-semibold tracking-[-0.03em]">{SITE_NAME}</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-white/76 md:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {showCta ? (
            <Link
              href="/audit"
              className="inline-flex shrink-0 items-center rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-white/85"
            >
              Free preview
            </Link>
          ) : (
            <Link href="/" className="text-sm text-white/76 hover:text-white">
              Back home
            </Link>
          )}
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden>
              {open ? (
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.4" />
              ) : (
                <path d="M2.5 5.5h11M2.5 10.5h11" stroke="currentColor" strokeWidth="1.4" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {open ? (
        <nav className="mx-auto flex max-w-6xl flex-col px-5 pb-5 md:hidden" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/[0.06] py-3.5 font-display text-2xl text-white/90"
            >
              {item.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
