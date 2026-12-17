import type { Metadata } from "next"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, pageOpenGraph, SITE_NAME } from "@/lib/site"

const title = `Privacy | ${SITE_NAME}`
const description = `How ${SITE_NAME} collects, uses, and protects information you share when you request a free homepage preview.`

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/privacy" },
  openGraph: pageOpenGraph({ title, description, path: "/privacy" }),
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 pt-32 pb-16 sm:px-6 md:pt-40 md:pb-24">
        <p className="text-[11px] font-medium tracking-[0.18em] text-white/62 uppercase">Legal</p>
        <h1 className="text-shine mt-4 font-display text-6xl font-normal tracking-[-0.03em]">Privacy</h1>
        <p className="mt-3 text-sm text-white/62">Last updated December 2026</p>

        <div className="mt-12 space-y-10 text-sm leading-relaxed text-white/80">
          <section>
            <h2 className="font-sans text-lg font-medium tracking-[-0.02em] text-white">What we collect</h2>
            <p className="mt-3">
              When you request a free homepage preview, we collect what you type: name, email, phone, business name, website, the kind of business, and anything you add in the note. If you arrive from a preview link, we also keep the preview reference so we know which concept you opened.
            </p>
          </section>
          <section>
            <h2 className="font-sans text-lg font-medium tracking-[-0.02em] text-white">How we use it</h2>
            <p className="mt-3">
              We use that information to design your preview and to write back. We may email occasional notes about the studio if you want them. We do not sell, rent, or trade your information.
            </p>
          </section>
          <section>
            <h2 className="font-sans text-lg font-medium tracking-[-0.02em] text-white">Who else sees it</h2>
            <p className="mt-3">
              The site is hosted on Vercel. Preview requests are emailed through Resend. Those services only receive what they need to deliver the page or the message, and they keep their own privacy terms.
            </p>
          </section>
          <section>
            <h2 className="font-sans text-lg font-medium tracking-[-0.02em] text-white">Analytics</h2>
            <p className="mt-3">
              We use Vercel Web Analytics to see which pages are opened. It is there to understand the site, not to follow you across the web, and we do not run advertising cookies.
            </p>
          </section>
          <section>
            <h2 className="font-sans text-lg font-medium tracking-[-0.02em] text-white">Security</h2>
            <p className="mt-3">
              We take ordinary care to keep what you send from being lost or misused. No transmission on the internet is perfectly secure.
            </p>
          </section>
          <section>
            <h2 className="font-sans text-lg font-medium tracking-[-0.02em] text-white">Your rights</h2>
            <p className="mt-3">
              You can ask to see, correct, or delete what we have. Email{" "}
              <a className="text-white underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>
          <section>
            <h2 className="font-sans text-lg font-medium tracking-[-0.02em] text-white">Changes</h2>
            <p className="mt-3">If this page changes, the date at the top changes with it.</p>
          </section>
          <section>
            <h2 className="font-sans text-lg font-medium tracking-[-0.02em] text-white">Contact</h2>
            <p className="mt-3">
              <a className="text-white underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              {" · "}
              <a className="text-white underline underline-offset-4" href={CONTACT_PHONE_HREF}>
                {CONTACT_PHONE_DISPLAY}
              </a>
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
