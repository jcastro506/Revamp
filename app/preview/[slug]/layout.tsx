import type { Metadata } from "next"
import { Fraunces } from "next/font/google"

const fraunces = Fraunces({
  variable: "--font-preview",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
})

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
}

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return <div className={fraunces.variable}>{children}</div>
}
