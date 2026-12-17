"use client"

import Link from "next/link"
import { useRef } from "react"

const INCLUDED = [
  "A full redesign, built for phones first",
  "Tap-to-call and a contact form that reaches you",
  "Fast pages and the search basics done right",
  "Launch on the domain you already own",
]

/** The $500 card. A sheen follows the pointer like light across metal. */
export function PriceCard() {
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (event: React.PointerEvent) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width
    const y = (event.clientY - rect.top) / rect.height
    el.style.setProperty("--mx", `${x * 100}%`)
    el.style.setProperty("--my", `${y * 100}%`)
    el.style.setProperty("--rx", `${(0.5 - y) * 8}deg`)
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`)
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty("--rx", "0deg")
    el.style.setProperty("--ry", "0deg")
  }

  return (
    <div className="[perspective:1400px]">
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0a0a0b] p-8 transition-transform duration-300 ease-out [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] sm:p-12"
        style={{ boxShadow: "0 60px 140px -40px rgba(0,0,0,1), inset 0 1px 0 rgba(255,255,255,0.08)" }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx,30%) var(--my,20%), rgba(255,255,255,0.13), transparent 60%), conic-gradient(from 210deg at var(--mx,30%) var(--my,20%), rgba(255,255,255,0.0), rgba(190,200,255,0.06), rgba(255,220,200,0.05), rgba(255,255,255,0))",
          }}
        />
        <div className="relative">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs tracking-[0.2em] text-white/50 uppercase">The whole redesign</span>
            <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/60">One time</span>
          </div>
          <div className="text-shine mt-10 font-display text-[7.5rem] leading-[0.85] tracking-[-0.04em] sm:text-[10rem]">$500</div>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-white/55">
            A cap, not a starting bid. You see your homepage before you agree to anything.
          </p>
          <ul className="mt-10 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-center gap-4 py-4 text-[15px] text-white/80">
                <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-white/70" aria-hidden>
                  <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/audit" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition hover:bg-white/85">
              Start with a free preview
            </Link>
            <span className="text-sm text-white/45">Updates after launch are quoted first. No monthly fee.</span>
          </div>
        </div>
      </div>
    </div>
  )
}
