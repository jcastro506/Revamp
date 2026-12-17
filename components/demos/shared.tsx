import Link from "next/link"
import { SITE_NAME } from "@/lib/site"

export function PhoneIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function telHref(phone: string) {
  return `tel:+1${phone.replace(/\D/g, "")}`
}

/** Says, small, that this is Ryvia's demo for a made-up business. */
export function DemoTag({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/audit"
      className={`fixed right-4 bottom-[92px] z-[60] inline-flex items-center gap-2 rounded-full py-2 pr-4 pl-2 text-[12px] shadow-2xl backdrop-blur transition md:right-auto md:bottom-5 md:left-5 ${
        dark ? "bg-white/90 text-black hover:bg-white" : "bg-black/85 text-white hover:bg-black"
      }`}
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${dark ? "bg-black text-white" : "bg-white text-black"}`}
      >
        R
      </span>
      Demo site by {SITE_NAME} · Get yours
    </Link>
  )
}

/** On phones the main action stays under the thumb. */
export function MobileBar({ href, label, className, style }: { href: string; label: string; className?: string; style?: React.CSSProperties }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 p-3 md:hidden">
      <a
        href={href}
        className={`flex w-full items-center justify-center gap-2.5 rounded-full py-4 text-[15px] font-semibold shadow-2xl ${className ?? ""}`}
        style={style}
      >
        <PhoneIcon />
        {label}
      </a>
    </div>
  )
}
