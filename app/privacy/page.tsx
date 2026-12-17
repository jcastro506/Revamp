import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF, pageOpenGraph, SITE_NAME } from "@/lib/site";

const title = `Privacy Policy | ${SITE_NAME}`;
const description = `How ${SITE_NAME} collects, uses, and protects information you share when you request a free redesign preview.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/privacy" },
  openGraph: pageOpenGraph({ title, description, path: "/privacy" }),
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-black text-white font-sans">
      <nav className="fixed top-0 left-0 right-0 z-50 grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 py-4 backdrop-blur-md border-b border-white/5 bg-black/50 sm:px-6 md:px-12">
        <Link href="/" className="flex items-center gap-2 justify-self-start whitespace-nowrap group">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span className="text-sm font-medium">Back to Home</span>
        </Link>
        <div className="text-center text-lg font-bold tracking-tighter font-display">{SITE_NAME}</div>
        <div />
      </nav>

      <div className="relative z-10 max-w-3xl mx-auto pt-32 pb-20 px-6">
        <h1 className="text-4xl font-bold font-display tracking-tighter mb-4">Privacy Policy</h1>
        <p className="text-gray-500 text-sm mb-12">Last updated: December 2026</p>

        <div className="space-y-10 text-gray-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-white mb-3">What We Collect</h2>
            <p>
              When you request a free redesign preview, we collect the information you provide — including your name, email address, phone number, business name, website, and anything you tell us about your business. We use this information to prepare your preview and to communicate with you about our services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">How We Use Your Information</h2>
            <p>
              Your information is used to understand your business, prepare your free homepage preview, and follow up with you about it. We may also use your email to send that preview and, if you opt in, occasional updates about our services. We will never sell, rent, or share your personal information with third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">Third-Party Tools</h2>
            <p>
              We use trusted third-party services to process and store your information securely, including cloud hosting providers and email delivery services. These providers are bound by their own privacy policies and are only given access to the information needed to perform their specific functions.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">Data Security</h2>
            <p>
              We take reasonable measures to protect your personal information from unauthorized access, loss, or misuse. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">Your Rights</h2>
            <p>
              You can request to see, update, or delete any personal information we have on file at any time. Just email us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline hover:no-underline">{CONTACT_EMAIL}</a>{" "}
              and we&apos;ll take care of it.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">Cookies</h2>
            <p>
              Our website uses privacy-friendly analytics to understand how visitors use the site. We do not use advertising cookies or track you across other websites.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">Changes to This Policy</h2>
            <p>
              We may update this privacy policy from time to time. Any changes will be posted on this page with an updated revision date.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-3">Contact</h2>
            <p>
              Questions about this policy? Reach out at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline hover:no-underline">{CONTACT_EMAIL}</a>{" "}
              or call <a href={CONTACT_PHONE_HREF} className="text-white underline hover:no-underline">{CONTACT_PHONE_DISPLAY}</a>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
