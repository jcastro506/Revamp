import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Geist, Geist_Mono, Syne } from "next/font/google";
import { getSiteUrl, pageOpenGraph, SITE_NAME } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-body",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const title = `${SITE_NAME} | Website Redesigns for Local Businesses`;
const description =
  "We redesign outdated local business websites — or build new ones from scratch — so you look as good online as you are in person. Get a free redesign preview.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: title,
    template: `%s | ${SITE_NAME}`,
  },
  description,
  keywords: ["website redesign", "local business website", "small business web design", "website builder", "restaurant website", "contractor website", "dental website design", "free website redesign"],
  authors: [{ name: SITE_NAME }],
  openGraph: pageOpenGraph({
    title,
    description:
      "We redesign outdated local business websites — or build new ones from scratch. See the before-and-after and get a free redesign preview.",
  }),
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "We redesign outdated local business websites — or build new ones from scratch. See the before-and-after and get a free redesign preview.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
