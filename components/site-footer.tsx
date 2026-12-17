import Link from "next/link"
import { BrandMark } from "@/components/site-header"
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, SITE_NAME } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E5E5E3] bg-[#FAFAF9] text-[#0A0A0B]">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-7 w-7" />
            <span className="font-sans text-[15px] font-semibold tracking-[-0.03em]">{SITE_NAME}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#5C5C59]">
            Website redesigns for local businesses. A custom homepage preview before you pay, and a price that stops at $500.
          </p>
        </div>
        <div className="flex gap-14 text-sm">
          <div>
            <div className="text-[11px] font-medium tracking-[0.16em] text-[#8A8A86] uppercase">Contact</div>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-3 block text-[#0A0A0B] underline-offset-4 hover:underline">
              {CONTACT_EMAIL}
            </a>
            <a href={CONTACT_PHONE_HREF} className="mt-2 block text-[#5C5C59] hover:text-[#0A0A0B]">
              {CONTACT_PHONE_DISPLAY}
            </a>
          </div>
          <div>
            <div className="text-[11px] font-medium tracking-[0.16em] text-[#8A8A86] uppercase">Studio</div>
            <Link href="/#work" className="mt-3 block text-[#5C5C59] hover:text-[#0A0A0B]">
              Work
            </Link>
            <Link href="/privacy" className="mt-2 block text-[#5C5C59] hover:text-[#0A0A0B]">
              Privacy
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-[#E5E5E3]">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-[#8A8A86] sm:px-6">
          © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
