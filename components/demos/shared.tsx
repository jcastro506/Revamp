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

/** The small credit line a Ryvia site carries in its footer. */
export function MadeBy({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`underline-offset-4 hover:underline ${className}`}>
      Website by {SITE_NAME}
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
