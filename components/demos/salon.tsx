"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Reveal } from "@/components/home/reveal"
import { DemoTag, MobileBar, telHref } from "@/components/demos/shared"

const PHONE = "(631) 555-0163"
const CREAM = "#F7F0E8"
const INK = "#2A1F1A"
const GOLD = "#B08D57"
const serif = "[font-family:var(--f-cormorant),serif]"
const sans = "[font-family:var(--f-dm),sans-serif]"

const MENU: [string, [string, string][]][] = [
  ["Cut & style", [["Signature cut", "$65"], ["Cut for short hair", "$45"], ["Blowout", "$45"], ["Children (under 12)", "$30"]]],
  ["Color", [["Single process", "$85"], ["Balayage", "from $180"], ["Gloss", "$50"], ["Root touch-up", "$70"]]],
  ["Nails", [["Gel manicure", "$45"], ["Pedicure", "$55"], ["Nail art", "from $10"]]],
]

const TEAM = [
  ["Isabella", "Owner · Color", ["#E9C1AE", "#A9705C"]],
  ["Maya", "Cuts & texture", ["#D9C3B0", "#7D6556"]],
  ["Renée", "Nails", ["#EFD3C6", "#B78A7A"]],
] as const

function Arch({ from, to, className = "", children }: { from: string; to: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`relative overflow-hidden rounded-t-full ${className}`} style={{ background: `linear-gradient(160deg, ${from}, ${to})` }}>
      <svg viewBox="0 0 200 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={i}
            d={`M${40 + i * 14} 300 C ${20 + i * 18} 210, ${110 + i * 8} 150, ${80 + i * 12} 40`}
            fill="none"
            stroke="rgba(255,245,238,0.45)"
            strokeWidth="2"
            className="salon-hair"
            style={{ animationDelay: `${i * -0.6}s` }}
          />
        ))}
      </svg>
      {children}
    </div>
  )
}

export function SalonDemo() {
  const tel = telHref(PHONE)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const left = useTransform(scrollYProgress, [0, 1], [0, 80])
  const right = useTransform(scrollYProgress, [0, 1], [0, 140])
  return (
    <div className={`min-h-screen pb-24 md:pb-0 ${sans}`} style={{ background: CREAM, color: INK, "--font-display": "var(--f-cormorant)" } as React.CSSProperties}>
      <header className="sticky top-0 z-40 backdrop-blur-xl" style={{ background: `${CREAM}E6` }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <nav className="hidden gap-8 text-[13px] tracking-[0.18em] uppercase md:flex">
            <a href="#menu">Menu</a>
            <a href="#team">Stylists</a>
          </nav>
          <a href="#" className={`text-4xl italic ${serif}`}>
            Bella
          </a>
          <a href="#book" className="rounded-full px-5 py-2.5 text-[13px] tracking-[0.14em] text-white uppercase" style={{ background: INK }}>
            Book
          </a>
        </div>
      </header>

      <section ref={ref} className="relative mx-auto max-w-7xl overflow-hidden px-5 pt-10 pb-20 text-center sm:px-8 md:pt-16">
        <Reveal>
          <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: GOLD }}>
            Hair · Color · Nails — Huntington Village
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className={`mx-auto mt-6 max-w-4xl text-[3.6rem] leading-[0.9] sm:text-8xl lg:text-[8.5rem] ${serif}`}>
            Hair that feels
            <br />
            <em>like you.</em>
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-7 max-w-md text-lg leading-relaxed opacity-75">
            A small studio where someone remembers how you like it, and the coffee is always on.
          </p>
          <a href="#book" className="mt-9 inline-flex rounded-full px-8 py-4 text-[13px] tracking-[0.16em] text-white uppercase transition hover:opacity-90" style={{ background: INK }}>
            Book a chair
          </a>
        </Reveal>
        <div className="mt-16 grid grid-cols-3 items-end gap-3 sm:gap-6">
          <motion.div style={{ y: left }}>
            <Arch from="#EFD3C6" to="#B78A7A" className="h-48 sm:h-80" />
          </motion.div>
          <Arch from="#E9C1AE" to="#8C5A4A" className="h-64 sm:h-[30rem]" />
          <motion.div style={{ y: right }}>
            <Arch from="#D9C3B0" to="#7D6556" className="h-56 sm:h-96" />
          </motion.div>
        </div>
      </section>

      <section id="menu" className="scroll-mt-24 bg-white/60">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className={`text-center text-6xl sm:text-7xl ${serif}`}>
              The <em>menu</em>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
            {MENU.map(([group, items], gi) => (
              <Reveal key={group} delay={gi * 0.08}>
                <h3 className={`text-3xl italic ${serif}`} style={{ color: GOLD }}>
                  {group}
                </h3>
                <ul className="mt-5 space-y-4">
                  {items.map(([n, p]) => (
                    <li key={n} className="flex items-baseline gap-2 text-[15px]">
                      <span>{n}</span>
                      <span className="flex-1 border-b border-dotted" style={{ borderColor: `${INK}40` }} />
                      <span className="tabular-nums">{p}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="team" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className={`text-6xl sm:text-7xl ${serif}`}>
            Your <em>stylists</em>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {TEAM.map(([name, role, [a, b]], i) => (
            <Reveal key={name} delay={i * 0.08}>
              <Arch from={a} to={b} className="h-80 sm:h-[26rem]">
                <span className={`absolute inset-0 flex items-center justify-center text-[9rem] text-white/40 italic ${serif}`}>{name[0]}</span>
              </Arch>
              <p className={`mt-5 text-3xl ${serif}`}>{name}</p>
              <p className="text-[13px] tracking-[0.16em] uppercase opacity-60">{role}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="book" className="scroll-mt-24 px-4 pb-4">
        <div className="mx-auto max-w-7xl rounded-[40px] px-6 py-20 text-center text-[#F7F0E8] md:py-28" style={{ background: INK }}>
          <h2 className={`text-6xl leading-[0.95] sm:text-8xl ${serif}`}>
            Come <em>sit</em> with us.
          </h2>
          <p className="mx-auto mt-6 max-w-sm opacity-75">Tue–Fri 10–7 · Sat 9–4 · Walk-ins when there’s a chair free.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={tel} className="rounded-full px-8 py-4 text-[13px] tracking-[0.16em] text-[#2A1F1A] uppercase" style={{ background: "#F2DCCF" }}>
              Book online
            </a>
            <a href={tel} className="rounded-full border border-white/30 px-8 py-4 text-[13px] tracking-[0.16em] uppercase">
              Call {PHONE}
            </a>
          </div>
        </div>
      </section>
      <footer className="px-5 py-8 text-center text-sm opacity-60">
        © {new Date().getFullYear()} Bella Studio · A fictional business, made by Ryvia to show what we build.
      </footer>
      <DemoTag />
      <MobileBar href={tel} label="Book a chair" className="text-white" style={{ background: INK }} />
    </div>
  )
}

export function SalonPoster() {
  return (
    <div className={`flex h-full flex-col overflow-hidden text-center ${sans}`} style={{ background: CREAM, color: INK }}>
      <p className={`pt-4 text-2xl italic ${serif}`}>Bella</p>
      <p className={`mt-3 px-3 text-[34px] leading-[0.9] ${serif}`}>
        Hair that feels <em>like you.</em>
      </p>
      <div className="mt-auto grid grid-cols-3 items-end gap-2 px-3">
        <Arch from="#EFD3C6" to="#B78A7A" className="h-20" />
        <Arch from="#E9C1AE" to="#8C5A4A" className="h-32" />
        <Arch from="#D9C3B0" to="#7D6556" className="h-24" />
      </div>
    </div>
  )
}
