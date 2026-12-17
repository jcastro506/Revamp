import Link from "next/link"
import { BrandMark } from "@/components/site-header"
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, SITE_NAME } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-black text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-16 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <BrandMark />
            <span className="text-[15px] font-semibold tracking-[-0.03em]">{SITE_NAME}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/66">
            Website redesigns for local businesses. Your new homepage before you pay, and one flat price: $300.
          </p>
        </div>
        <div className="flex gap-16 text-sm">
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase">Contact</div>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 flex min-h-11 items-center text-white/80 hover:text-white">
              {CONTACT_EMAIL}
            </a>
            <a href={CONTACT_PHONE_HREF} className="flex min-h-11 items-center text-white/70 hover:text-white">
              {CONTACT_PHONE_DISPLAY}
            </a>
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase">Studio</div>
            <Link href="/#work" className="mt-1 flex min-h-11 items-center text-white/70 hover:text-white">
              Work
            </Link>
            <Link href="/audit" className="flex min-h-11 items-center text-white/70 hover:text-white">
              Free preview
            </Link>
            <Link href="/privacy" className="flex min-h-11 items-center text-white/70 hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </div>
      <div
        aria-hidden
        className="text-shine pointer-events-none mx-auto max-w-6xl px-5 font-display text-[28vw] leading-[0.78] tracking-[-0.05em] opacity-[0.12] select-none sm:px-6 md:text-[20rem]"
      >
        {SITE_NAME}
      </div>
      <div className="border-t border-white/[0.06]">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-white/60 sm:px-6">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
