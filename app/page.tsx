import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { pageOpenGraph, SITE_NAME } from "@/lib/site";

const title = `${SITE_NAME} | Website redesigns for local businesses`;
const description =
  "Modern website redesigns for local businesses for $300, one time. Ryvia builds a custom homepage preview before you pay anything.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: pageOpenGraph({
    title,
    description,
    path: "/",
  }),
};

export default function Page() {
  return <HomePage />;
}
