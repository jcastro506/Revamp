import type { Metadata } from "next"
import { Cormorant_Garamond, DM_Sans, Fraunces, JetBrains_Mono, Playfair_Display, Space_Grotesk } from "next/font/google"

const grotesk = Space_Grotesk({ variable: "--f-grotesk", subsets: ["latin"], weight: ["400", "500", "700"] })
const mono = JetBrains_Mono({ variable: "--f-mono", subsets: ["latin"], weight: ["400", "500"] })
const cormorant = Cormorant_Garamond({ variable: "--f-cormorant", subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"] })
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
