import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { pageOpenGraph, SITE_NAME } from "@/lib/site";

const title = `${SITE_NAME} | Website Redesigns for Local Businesses`;
const description =
  "We redesign outdated local business websites — or build new ones from scratch — so you look as good online as you are in person. Get a free redesign preview.";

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
