"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Reveal } from "@/components/home/reveal"
import { DemoTag, MobileBar, telHref } from "@/components/demos/shared"

const PHONE = "(631) 555-0119"
const BG = "#15100C"
const CREAM = "#F3E9DA"
const TOMATO = "#E4572E"
const serif = "[font-family:var(--f-playfair),serif]"
const sans = "[font-family:var(--f-dm),sans-serif]"

const MENU = {
  Antipasti: [
    ["Burrata", "heirloom tomato, basil oil, grilled bread", "16"],
    ["Fried calamari", "lemon, cherry peppers, marinara", "17"],
    ["Meatballs", "Nonna’s recipe, ricotta, Sunday sauce", "15"],
  ],
  Pasta: [
    ["Rigatoni alla vodka", "tomato cream, pecorino, chili", "24"],
    ["Cacio e pepe", "tonnarelli, black pepper, pecorino", "22"],
    ["Lasagna della nonna", "seven layers, slow-cooked ragù", "26"],
    ["Linguine vongole", "littleneck clams, garlic, white wine", "29"],
  ],
  Secondi: [
    ["Chicken parm", "hand-pounded, fresh mozzarella", "27"],
    ["Veal Marsala", "mushrooms, Marsala wine sauce", "32"],
    ["Branzino", "whole roasted, lemon, capers", "34"],
  ],
  Dolci: [
    ["Tiramisu", "made every morning", "11"],
    ["Cannoli", "ricotta, chocolate chip, pistachio", "9"],
  ],
} as const

type Course = keyof typeof MENU

function Plate({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <defs>
        <radialGradient id="plateGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={TOMATO} stopOpacity="0.35" />
          <stop offset="1" stopColor={TOMATO} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="200" fill="url(#plateGlow)" />
      <g className="slow-spin" style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="200" r="150" fill="#EFE6D8" />
        <circle cx="200" cy="200" r="150" fill="none" stroke="#C9B79E" strokeWidth="2" />
        <circle cx="200" cy="200" r="112" fill="#E5D9C6" />
        {Array.from({ length: 11 }).map((_, i) => (
          <path
            key={i}
            d={`M ${200 + 14 + i * 8} 200 A ${14 + i * 8} ${14 + i * 8} 0 1 1 ${200 - (14 + i * 8) * 0.6} ${200 - (14 + i * 8) * 0.8}`}
            fill="none"
            stroke="#E8B04B"
            strokeWidth="6"
            strokeLinecap="round"
          />
        ))}
        <circle cx="188" cy="192" r="40" fill="#B8321F" />
        <circle cx="176" cy="180" r="10" fill="#D4553A" />
        {[
          [160, 170, 0.6],
          [210, 175, -0.4],
          [196, 220, 0.2],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx="13" ry="7" fill="#4E8A3E" transform={`rotate(${(r as number) * 57} ${x} ${y})`} />
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <circle key={i} cx={200 + Math.cos(i) * 60} cy={200 + Math.sin(i * 1.7) * 60} r="2.5" fill="#FFF6E5" opacity="0.8" />
        ))}
      </g>
    </svg>
  )
}

export function RestaurantDemo() {
  const [course, setCourse] = useState<Course>("Pasta")
  const tel = telHref(PHONE)
  return (
    <div className={`min-h-screen pb-24 md:pb-0 ${sans}`} style={{ background: BG, color: CREAM, "--font-display": "var(--f-playfair)" } as React.CSSProperties}>
      <header className="sticky top-0 z-40 border-b border-white/[0.06] backdrop-blur-xl" style={{ background: `${BG}D9` }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className={`text-3xl italic ${serif}`}>Nonna’s</a>
          <nav className="hidden gap-8 text-sm opacity-80 md:flex">
            <a href="#menu">Menu</a>
            <a href="#visit">Hours</a>
            <a href="#visit">Private dining</a>
          </nav>
          <a href={tel} className="rounded-full px-5 py-2.5 text-sm font-medium text-white" style={{ background: TOMATO }}>
            Reserve
          </a>
        </div>
      </header>

      <section className="relative mx-auto grid max-w-7xl items-center gap-6 overflow-hidden px-5 pt-12 pb-16 sm:px-8 md:grid-cols-2 md:pt-20 md:pb-24">
        <div>
          <Reveal>
            <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: TOMATO }}>
              Family kitchen · Northport, NY
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className={`mt-6 text-[3.6rem] leading-[0.92] sm:text-8xl lg:text-[7.2rem] ${serif}`}>
              Sunday sauce, <em className="block" style={{ color: "#F0B98A" }}>every night.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-md text-lg leading-relaxed opacity-80">Handmade pasta, a long table, and the recipes we grew up on.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={tel} className="rounded-full px-7 py-4 font-medium text-white transition hover:brightness-110" style={{ background: TOMATO }}>
                Reserve a table
              </a>
              <a href="#menu" className="rounded-full border px-7 py-4 font-medium" style={{ borderColor: `${CREAM}4D` }}>
                See the menu
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Plate className="mx-auto w-full max-w-[520px]" />
        </Reveal>
      </section>

      <div className="overflow-hidden border-y border-white/[0.07] py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" aria-hidden>
        <div className={`marquee flex w-max gap-10 text-3xl whitespace-nowrap italic opacity-70 ${serif}`}>
          {[...Array(2)].flatMap(() => ["Rigatoni alla vodka", "Cacio e pepe", "Chicken parm", "Tiramisu", "Burrata", "Lasagna della nonna"]).map((d, i) => (
            <span key={i} className="flex items-center gap-10">
              {d} <span style={{ color: TOMATO }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      <section id="menu" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className={`text-center text-6xl sm:text-7xl ${serif}`}>
            The <em>menu</em>
          </h2>
        </Reveal>
        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist">
          {(Object.keys(MENU) as Course[]).map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={course === c}
              onClick={() => setCourse(c)}
              className={`rounded-full px-5 py-2.5 text-sm transition ${course === c ? "text-white" : "opacity-70 hover:opacity-100"}`}
              style={course === c ? { background: TOMATO } : { border: `1px solid ${CREAM}33` }}
            >
              {c}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.ul
            key={course}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-12 space-y-8"
          >
            {MENU[course].map(([n, d, p]) => (
              <li key={n}>
                <div className="flex items-baseline gap-3">
                  <span className={`text-2xl sm:text-3xl ${serif}`}>{n}</span>
                  <span className="flex-1 border-b border-dotted" style={{ borderColor: `${CREAM}40` }} />
                  <span className={`text-2xl ${serif}`} style={{ color: "#F0B98A" }}>{p}</span>
                </div>
                <p className="mt-1 text-[15px] italic opacity-70">{d}</p>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </section>

      <section id="visit" className="scroll-mt-24 px-4 pb-4">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[36px] p-8 sm:p-14 md:grid-cols-2" style={{ background: "#211812" }}>
          <div>
            <h2 className={`text-5xl leading-[0.95] sm:text-6xl ${serif}`}>
              Pull up a <em>chair.</em>
            </h2>
            <a href={tel} className="mt-8 inline-flex rounded-full px-7 py-4 font-medium text-white" style={{ background: TOMATO }}>
              Call {PHONE}
            </a>
          </div>
          <dl className="grid grid-cols-2 gap-6 text-[15px]">
            {[
              ["Tue–Thu", "5–9:30"],
              ["Fri–Sat", "5–10:30"],
              ["Sunday", "1–8, family style"],
              ["Monday", "Closed"],
            ].map(([d, h]) => (
              <div key={d} className="border-t pt-4" style={{ borderColor: `${CREAM}26` }}>
                <dt className="opacity-60">{d}</dt>
                <dd className={`mt-1 text-2xl ${serif}`}>{h}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <footer className="px-5 py-8 text-center text-sm opacity-60">
        © {new Date().getFullYear()} Nonna’s Kitchen · A fictional business, made by Ryvia to show what we build.
      </footer>
      <DemoTag dark />
      <MobileBar href={tel} label="Reserve a table" className="text-white" style={{ background: TOMATO }} />
    </div>
  )
}

export function RestaurantPoster() {
  return (
    <div className={`relative flex h-full flex-col overflow-hidden ${sans}`} style={{ background: BG, color: CREAM }}>
      <div className="flex items-center justify-between px-4 py-3 text-[10px]">
        <span className={`text-lg italic ${serif}`}>Nonna’s</span>
        <span className="rounded-full px-2.5 py-1 text-white" style={{ background: TOMATO }}>Reserve</span>
      </div>
      <p className={`px-4 text-[32px] leading-[0.92] ${serif}`}>
        Sunday sauce, <em style={{ color: "#F0B98A" }}>every night.</em>
      </p>
      <Plate className="absolute -right-10 -bottom-12 w-[85%]" />
    </div>
  )
}
