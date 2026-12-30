import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import {
  CONTACT_EMAIL,
  pageOpenGraph,
  pageTwitter,
  SITE_NAME,
} from "@/lib/site";

const title = `${SITE_NAME} | Website redesigns for local businesses`;
const description =
  "Modern website redesigns for local businesses for $300, one time. Ryvia builds a custom homepage preview before you pay anything.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "Organization"],
  name: SITE_NAME,
  url: "https://ryvia.ai",
  description: "Ryvia modernizes websites for local businesses.",
  email: CONTACT_EMAIL,
  telephone: "+1-631-335-7603",
};

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: pageOpenGraph({
    title,
    description,
    path: "/",
  }),
  twitter: pageTwitter({
    title,
    description,
  }),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePage />
    </>
  );
}
