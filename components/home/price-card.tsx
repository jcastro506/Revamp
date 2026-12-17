"use client"

import Link from "next/link"
import { useRef } from "react"
import { Reveal } from "@/components/home/reveal"
import { STRIPE_CARE_PLAN_URL, STRIPE_REDESIGN_URL } from "@/lib/site"

const REDESIGN = [
  "A custom redesign, built for phones first",
  "Tap-to-call and a contact form that reaches you",
  "Fast pages and the search basics done right",
  "Launch on the domain you already own",
]

const CARE = [
  "Hosting, SSL and uptime monitoring",
  "Small monthly updates: hours, phone numbers, photos",
  "Seasonal specials posted for you",
  "Cancel any time",
]

function Check() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-white/80" aria-hidden>
      <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

/** A card that tilts toward the pointer while a sheen follows it, like light across metal. */
function SheenCard({ children, strong = false }: { children: React.ReactNode; strong?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (event: React.PointerEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    el.style.setProperty("--mx", `${x * 100}%`)
    el.style.setProperty("--my", `${y * 100}%`)
    el.style.setProperty("--rx", `${(0.5 - y) * 6}deg`)
    el.style.setProperty("--ry", `${(x - 0.5) * 8}deg`)
  }
  const onLeave = () => {
    ref.current?.style.setProperty("--rx", "0deg")
    ref.current?.style.setProperty("--ry", "0deg")
  }
  return (
    <div className="h-full [perspective:1400px]">
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={`relative flex h-full flex-col overflow-hidden rounded-[28px] border p-8 transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] sm:p-10 ${
          strong ? "border-white/15 bg-[#0c0c0d]" : "border-white/10 bg-[#080809]"
        }`}
        style={{ boxShadow: "0 60px 140px -40px rgba(0,0,0,1), inset 0 1px 0 rgba(255,255,255,0.08)" }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(420px circle at var(--mx,30%) var(--my,20%), rgba(255,255,255,${strong ? 0.13 : 0.08}), transparent 60%)`,
          }}
        />
        <div className="relative flex h-full flex-col">{children}</div>
      </div>
    </div>
  )
}

export function PricingCards() {
  return (
    <div className="mt-16 grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
      <Reveal className="h-full">
        <SheenCard strong>
          <p className="text-lg text-white">Website redesign</p>
          <div className="mt-6 flex items-end gap-3">
            <span className="text-shine font-display text-[7rem] leading-[0.85] tracking-[-0.04em] sm:text-[9rem]">$300</span>
            <span className="mb-3 text-white/75">one time</span>
          </div>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-white/76">
            You see your new homepage first. Pay only if you want it.
          </p>
          <ul className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {REDESIGN.map((item) => (
              <li key={item} className="flex items-center gap-4 py-4 text-[15px] text-white/85">
                <Check />
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-10">
            <Link href="/audit" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/85">
              Start with a free preview
            </Link>
            <a href={STRIPE_REDESIGN_URL} className="inline-flex min-h-11 items-center text-sm text-white/76 underline-offset-4 hover:text-white hover:underline">
              Approved your preview? Pay $300
            </a>
          </div>
        </SheenCard>
      </Reveal>
      <Reveal delay={0.1} className="h-full">
        <SheenCard>
          <p className="text-lg text-white">Hosting &amp; Care</p>
          <div className="mt-6 flex items-end gap-3">
            <span className="text-shine font-display text-[5rem] leading-[0.85] tracking-[-0.04em] sm:text-[6rem]">$39</span>
            <span className="mb-2 text-white/75">a month, optional</span>
          </div>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-white/76">
            We keep the site online, secure and up to date, so you never have to log in to anything.
          </p>
          <ul className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {CARE.map((item) => (
              <li key={item} className="flex items-center gap-4 py-4 text-[15px] text-white/85">
                <Check />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-white/62">New pages and ad management are quoted separately.</p>
          <div className="mt-auto pt-8">
            <a
              href={STRIPE_CARE_PLAN_URL}
              className="inline-flex rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition hover:border-white/50"
            >
              Start the care plan
            </a>
          </div>
        </SheenCard>
      </Reveal>
    </div>
  )
}
