import type { Metadata } from "next"
import localFont from "next/font/local"
import { DM_Sans, Fraunces, JetBrains_Mono, Playfair_Display, Space_Grotesk } from "next/font/google"

const grotesk = Space_Grotesk({ variable: "--f-grotesk", subsets: ["latin"], weight: ["400", "500", "700"] })
const mono = JetBrains_Mono({ variable: "--f-mono", subsets: ["latin"], weight: ["400", "500"] })
// Vendored latin faces (the subset this layout already requested). next/font/google
// downloads a stylesheet whose file URLs sometimes have no extension and contain
// "&". Next.js 16.1.6 Turbopack then fails the production build with
// "next/font/google queries have exactly one entry".
const cormorant = localFont({
  variable: "--f-cormorant",
  adjustFontFallback: "Times New Roman",
  src: [
    { path: "./fonts/cormorant-garamond-latin.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-italic.woff2", weight: "500", style: "italic" },
  ],
})
const playfair = Playfair_Display({ variable: "--f-playfair", subsets: ["latin"], style: ["normal", "italic"] })
const dm = DM_Sans({ variable: "--f-dm", subsets: ["latin"] })
const fraunces = Fraunces({ variable: "--f-fraunces", subsets: ["latin"], axes: ["SOFT", "opsz"], style: ["normal", "italic"] })

export const metadata: Metadata = {
  robots: { index: false, follow: true },
}

export default function WorkLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${grotesk.variable} ${mono.variable} ${cormorant.variable} ${playfair.variable} ${dm.variable} ${fraunces.variable}`}>
      {children}
    </div>
  )
}
