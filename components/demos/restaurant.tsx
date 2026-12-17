"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Reveal } from "@/components/home/reveal"
import { MadeBy, MobileBar, telHref } from "@/components/demos/shared"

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
            <a href="#visit">Gift cards</a>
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


      {/* Story */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]" style={{ background: "linear-gradient(160deg, #3A2418, #1B120C)" }}>
            <svg viewBox="0 0 300 375" className="absolute inset-0 h-full w-full" aria-hidden>
              <rect x="40" y="60" width="220" height="150" rx="8" fill="#F3E9DA" opacity="0.9" transform="rotate(-4 150 135)" />
              <rect x="56" y="76" width="188" height="100" fill="#C98B4E" opacity="0.55" transform="rotate(-4 150 135)" />
              <text x="70" y="200" fontSize="13" fill="#3A2418" fontFamily="serif" fontStyle="italic" transform="rotate(-4 150 135)">Nonna Rosa, Bari, 1962</text>
              <circle cx="150" cy="290" r="54" fill="#EFE6D8" />
              <circle cx="150" cy="290" r="36" fill="#B8321F" />
            </svg>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: TOMATO }}>Our story</p>
          <h2 className={`mt-5 text-5xl leading-[0.98] sm:text-6xl ${serif}`}>
            Three generations, <em>one sauce.</em>
          </h2>
          <p className="mt-6 text-lg leading-relaxed opacity-80">
            Rosa brought the recipe from Bari in 1962 and cooked it every Sunday for whoever showed up. Her granddaughter Gina opened
            Nonna’s so the table could finally be big enough. The pasta is rolled every morning. The sauce still simmers for six hours.
          </p>
          <p className={`mt-6 text-3xl italic ${serif}`} style={{ color: "#F0B98A" }}>— Gina</p>
        </Reveal>
      </section>

      {/* Sunday supper */}
      <section className="px-4">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] px-6 py-16 text-center sm:px-12 md:py-24" style={{ background: TOMATO }}>
          <div aria-hidden className="absolute inset-0 opacity-15" style={{ backgroundImage: "repeating-linear-gradient(45deg, #fff 0 18px, transparent 18px 36px)" }} />
          <p className="relative text-[12px] tracking-[0.3em] text-white uppercase">Every Sunday, 1–8</p>
          <h2 className={`relative mt-4 text-5xl leading-[0.98] text-white sm:text-7xl ${serif}`}>
            Sunday <em>supper.</em>
          </h2>
          <p className="relative mx-auto mt-5 max-w-lg text-lg text-white/90">Family style for the whole table: antipasti, two pastas, meatballs, salad and cannoli. $45 a person, kids half.</p>
          <a href={tel} className="relative mt-8 inline-flex rounded-full bg-white px-7 py-4 font-medium" style={{ color: TOMATO }}>
            Book Sunday supper
          </a>
        </div>
      </section>

      {/* Private dining & catering */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-20 sm:px-8 md:grid-cols-3 md:py-28">
        {[
          ["Private dining", "The back room seats 30 for birthdays, showers and rehearsal dinners. Set menus from $55.", "Plan an event"],
          ["Catering", "Half and full trays of everything on the menu, ready for pickup or delivered.", "See trays"],
          ["Gift cards", "For the person who already has everything except a reason to come in for dinner.", "Buy a gift card"],
        ].map(([t, d, c], i) => (
          <Reveal key={t} delay={i * 0.08}>
            <div className="flex h-full flex-col rounded-[28px] p-8" style={{ background: "#211812" }}>
              <h3 className={`text-4xl ${serif}`}>{t}</h3>
              <p className="mt-3 flex-1 opacity-80">{d}</p>
              <a href={tel} className="mt-8 font-medium" style={{ color: "#F0B98A" }}>{c} →</a>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Wine */}
      <section className="mx-auto max-w-4xl px-5 pb-20 sm:px-8 md:pb-28">
        <Reveal>
          <h2 className={`text-center text-5xl sm:text-6xl ${serif}`}>
            From the <em>cellar</em>
          </h2>
        </Reveal>
        <ul className="mt-10 space-y-5">
          {[
            ["Montepulciano d’Abruzzo", "Abruzzo · red · soft and generous", "12 / 46"],
            ["Primitivo", "Puglia · red · dark fruit, Rosa’s favorite", "13 / 50"],
            ["Vermentino", "Sardinia · white · crisp, with the clams", "12 / 44"],
            ["Prosecco", "Veneto · sparkling", "11 / 42"],
          ].map(([n, d, p]) => (
            <li key={n} className="flex items-baseline gap-3">
              <span className="min-w-0">
                <span className={`block text-2xl ${serif}`}>{n}</span>
                <span className="text-sm italic opacity-70">{d}</span>
              </span>
              <span className="mb-2 flex-1 self-end border-b border-dotted" style={{ borderColor: `${CREAM}40` }} />
              <span className={`text-xl ${serif}`} style={{ color: "#F0B98A" }}>{p}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-sm opacity-60">Glass / bottle. Corkage $20.</p>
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
      <footer className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div>
          <p className={`text-4xl italic ${serif}`}>Nonna’s</p>
          <p className="mt-2 opacity-70">Family kitchen since 2011</p>
        </div>
        <div className="opacity-80">
          <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: TOMATO }}>Find us</p>
          <p className="mt-2">140 Main Street, Northport, NY</p>
        </div>
        <div className="opacity-80">
          <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: TOMATO }}>Call</p>
          <a href={tel} className="mt-2 block">{PHONE}</a>
        </div>
        <div className="opacity-80">
          <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: TOMATO }}>Follow</p>
          <p className="mt-2">@nonnaskitchen.northport</p>
        </div>
        <p className="flex justify-between text-sm opacity-60 md:col-span-4">
          <span>© {new Date().getFullYear()} Nonna’s Kitchen</span>
          <MadeBy />
        </p>
      </footer>
      <MobileBar href={tel} label="Reserve a table" style={{ background: TOMATO, color: "#fff" }} />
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
