"use client"

import dynamic from "next/dynamic"
import { useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { Reveal } from "@/components/home/reveal"
import { MadeBy, MobileBar, telHref } from "@/components/demos/shared"
import { use3D } from "@/components/demos/three/use-3d"

const WineGlassScene = dynamic(() => import("@/components/demos/three/wine-glass"), { ssr: false })

const PHONE = "(631) 555-0119"
const BG = "#15100C"
const PANEL = "#211812"
const CREAM = "#F3E9DA"
const TOMATO = "#E4572E"
const GOLD = "#F0B98A"
const BASIL = "#4E8A3E"
const serif = "[font-family:var(--f-playfair),serif]"
const sans = "[font-family:var(--f-dm),sans-serif]"

type Dish = [name: string, desc: string, price: string, tags?: string]

const MENU: Record<string, Dish[]> = {
  Antipasti: [
    ["Burrata", "heirloom tomato, basil oil, grilled sourdough", "16", "V"],
    ["Fried calamari", "lemon, cherry peppers, spicy marinara", "17"],
    ["Nonna’s meatballs", "beef & pork, ricotta, Sunday sauce", "15", "★"],
    ["Arancini", "saffron risotto, mozzarella, pea purée", "13", "V"],
    ["Carpaccio", "shaved beef, arugula, Parmigiano, capers", "18", "GF"],
    ["Eggplant rollatini", "ricotta, spinach, baked in pomodoro", "14", "V"],
  ],
  Pasta: [
    ["Rigatoni alla vodka", "tomato cream, pecorino, Calabrian chili", "24", "★"],
    ["Cacio e pepe", "tonnarelli, black pepper, Pecorino Romano", "22", "V"],
    ["Lasagna della nonna", "seven layers, six-hour ragù, béchamel", "26"],
    ["Linguine vongole", "littleneck clams, garlic, white wine, chili", "29"],
    ["Pappardelle ragù", "slow-braised short rib, Parmigiano", "28"],
    ["Gnocchi sorrentina", "potato gnocchi, tomato, baked mozzarella", "23", "V"],
  ],
  Secondi: [
    ["Chicken parm", "hand-pounded cutlet, fresh mozzarella, rigatoni", "27", "★"],
    ["Veal Marsala", "cremini mushrooms, Marsala wine sauce", "32"],
    ["Branzino", "whole roasted, lemon, capers, olive oil", "34", "GF"],
    ["Shrimp scampi", "garlic, butter, white wine, over linguine", "29"],
    ["Bistecca", "16oz ribeye, rosemary potatoes, salsa verde", "44", "GF"],
  ],
  Pizza: [
    ["Margherita", "San Marzano, fior di latte, basil", "17", "V"],
    ["Grandma pie", "thin square, garlic, plum tomato, pecorino", "19", "V"],
    ["Salsiccia", "fennel sausage, broccoli rabe, provolone", "21"],
    ["Bianca", "ricotta, mozzarella, garlic, lemon zest", "19", "V"],
  ],
  Dolci: [
    ["Tiramisu", "made every morning, ladyfingers, espresso", "11", "★"],
    ["Cannoli", "ricotta, chocolate chip, pistachio", "9"],
    ["Affogato", "vanilla gelato drowned in espresso", "8", "GF"],
    ["Torta della nonna", "lemon custard tart, pine nuts", "10"],
  ],
}

const SPECIALS = [
  ["Lobster ravioli", "Hand-folded, brown butter, sage, a squeeze of lemon.", "36", ["#E8B04B", "#B8321F"]],
  ["Osso buco", "Veal shank braised for four hours, saffron risotto.", "42", ["#8C5A3A", "#3A2418"]],
  ["Truffle tagliatelle", "Fresh egg pasta, black truffle, Parmigiano.", "34", ["#E9D3A8", "#6B5A3A"]],
  ["Feast of the Seven Fishes", "Christmas Eve only. Seven courses, family style.", "95", ["#2F5A6E", "#14262E"]],
] as const

const EVENTS = [
  ["Every Wed", "Wine Wednesday", "Half-price bottles, all night."],
  ["Every Fri", "Accordion night", "Live music from 7pm. Sing along encouraged."],
  ["Jan 11", "Pasta class with Gina", "Roll, cut and eat your own pappardelle. 12 seats."],
  ["Dec 24", "Feast of the Seven Fishes", "Two seatings, 5pm and 8pm. Book early."],
]

const ROOM = [
  ["The long table", "Seats 22 under the grapevine lights.", "md:col-span-2 md:row-span-2", ["#5A3A22", "#1B120C"]],
  ["The bar", "Negronis and amaro.", "", ["#6E0E1A", "#2A0A10"]],
  ["The kitchen window", "Watch the pasta get rolled.", "", ["#C98B4E", "#4E2A18"]],
  ["The garden patio", "Open May to October.", "md:col-span-2", ["#4E8A3E", "#1E3A1A"]],
] as const

const DAYS = ["Tonight", "Tomorrow", "Fri", "Sat", "Sun"]
const TIMES = ["5:30", "6:00", "6:45", "7:30", "8:15", "9:00"]

function Plate({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <defs>
        <radialGradient id="plateGlow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={TOMATO} stopOpacity="0.4" />
          <stop offset="1" stopColor={TOMATO} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="200" r="200" fill="url(#plateGlow)" />
      <g className="slow-spin" style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="200" r="150" fill="#EFE6D8" />
        <circle cx="200" cy="200" r="150" fill="none" stroke="#C9B79E" strokeWidth="2" />
        <circle cx="200" cy="200" r="138" fill="none" stroke="#C9B79E" strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="200" cy="200" r="112" fill="#E5D9C6" />
        {Array.from({ length: 11 }).map((_, i) => (
          <path
            key={i}
            d={`M ${214 + i * 8} 200 A ${14 + i * 8} ${14 + i * 8} 0 1 1 ${200 - (14 + i * 8) * 0.6} ${200 - (14 + i * 8) * 0.8}`}
            fill="none"
            stroke="#E8B04B"
            strokeWidth="6"
            strokeLinecap="round"
          />
        ))}
        <circle cx="188" cy="192" r="40" fill="#B8321F" />
        <circle cx="176" cy="180" r="10" fill="#D4553A" />
        {[
          [160, 170, 34],
          [210, 175, -23],
          [196, 220, 11],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx="13" ry="7" fill={BASIL} transform={`rotate(${r} ${x} ${y})`} />
        ))}
        {Array.from({ length: 16 }).map((_, i) => (
          <circle key={i} cx={200 + Math.cos(i) * 62} cy={200 + Math.sin(i * 1.7) * 62} r="2.5" fill="#FFF6E5" opacity="0.85" />
        ))}
      </g>
    </svg>
  )
}

function DishArt({ from, to, seed }: { from: string; to: string; seed: number }) {
  return (
    <svg viewBox="0 0 300 220" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`dish${seed}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="300" height="220" fill="#1B120C" />
      <ellipse cx="150" cy="120" rx="118" ry="78" fill="#EFE6D8" />
      <ellipse cx="150" cy="116" rx="88" ry="56" fill={`url(#dish${seed})`} />
      {Array.from({ length: 6 }).map((_, i) => (
        <ellipse key={i} cx={110 + ((i * 37 + seed * 13) % 90)} cy={95 + ((i * 23 + seed * 7) % 45)} rx="10" ry="6" fill={i % 2 ? "#FFF6E5" : BASIL} opacity="0.8" />
      ))}
      <path d="M40 200 C 90 180, 210 180, 260 200" stroke="#ffffff22" strokeWidth="2" fill="none" />
    </svg>
  )
}

export function RestaurantDemo() {
  const tel = telHref(PHONE)
  const can3D = use3D()
  const [course, setCourse] = useState("Pasta")
  const [party, setParty] = useState(2)
  const [day, setDay] = useState("Tonight")
  const [time, setTime] = useState("7:30")
  const hero = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] })
  const leafA = useTransform(scrollYProgress, [0, 1], [0, -160])
  const leafB = useTransform(scrollYProgress, [0, 1], [0, -90])
  const plateY = useTransform(scrollYProgress, [0, 1], [0, 80])

  return (
    <div className={`min-h-screen pb-24 md:pb-0 ${sans}`} style={{ background: BG, color: CREAM, "--font-display": "var(--f-playfair)" } as React.CSSProperties}>
      <div className="px-4 py-2 text-center text-[13px]" style={{ background: TOMATO, color: "#fff" }}>
        Christmas Eve: the Feast of the Seven Fishes is booking now —{" "}
        <a href="#events" className="underline underline-offset-4">see seatings</a>
      </div>
      <header className="sticky top-0 z-40 border-b border-white/[0.06] backdrop-blur-xl" style={{ background: `${BG}D9` }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className={`text-3xl italic ${serif}`}>Nonna’s</a>
          <nav className="hidden gap-7 text-sm opacity-85 lg:flex">
            <a href="#menu">Menu</a>
            <a href="#specials">Specials</a>
            <a href="#wine">Wine</a>
            <a href="#events">Events</a>
            <a href="#private">Private dining</a>
            <a href="#visit">Visit</a>
          </nav>
          <a href="#reserve" className="rounded-full px-5 py-2.5 text-sm font-medium text-white" style={{ background: TOMATO }}>
            Reserve
          </a>
        </div>
      </header>

      {/* Hero */}
      <section ref={hero} className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: `radial-gradient(60% 60% at 75% 40%, ${TOMATO}26, transparent 70%)` }} />
        <motion.svg style={{ y: leafA }} viewBox="0 0 60 30" className="absolute top-24 left-[8%] w-16 rotate-12 opacity-80" aria-hidden>
          <ellipse cx="30" cy="15" rx="28" ry="12" fill={BASIL} />
          <path d="M4 15 H56" stroke="#2E5A24" strokeWidth="1.5" />
        </motion.svg>
        <motion.svg style={{ y: leafB }} viewBox="0 0 60 30" className="absolute right-[6%] bottom-40 w-20 -rotate-12 opacity-70" aria-hidden>
          <ellipse cx="30" cy="15" rx="28" ry="12" fill={BASIL} />
          <path d="M4 15 H56" stroke="#2E5A24" strokeWidth="1.5" />
        </motion.svg>
        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 pt-12 pb-10 sm:px-8 md:grid-cols-2 md:pt-20">
          <div>
            <Reveal>
              <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: TOMATO }}>Family kitchen · Northport, NY · Since 2011</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className={`mt-6 text-[3.6rem] leading-[0.92] sm:text-8xl lg:text-[7.2rem] ${serif}`}>
                Sunday sauce, <em className="block" style={{ color: GOLD }}>every night.</em>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-md text-lg leading-relaxed opacity-85">Handmade pasta, a long table under the grapevine lights, and the recipes we grew up on.</p>
            </Reveal>
          </div>
          <motion.div style={{ y: plateY }}>
            <Reveal delay={0.1}>
              <Plate className="mx-auto w-full max-w-[520px]" />
            </Reveal>
          </motion.div>
        </div>

        {/* Reservation finder */}
        <div id="reserve" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 pb-16 sm:px-8 md:pb-24">
          <Reveal>
            <div className="rounded-[28px] border border-white/10 p-5 backdrop-blur sm:p-7" style={{ background: `${PANEL}E6` }}>
              <div className="grid gap-6 lg:grid-cols-[auto_1fr_1.4fr_auto] lg:items-end">
                <div>
                  <p className="text-[12px] tracking-[0.2em] uppercase opacity-70">Party</p>
                  <div className="mt-2 flex items-center gap-3">
                    <button type="button" aria-label="Fewer guests" onClick={() => setParty((p) => Math.max(1, p - 1))} className="h-10 w-10 rounded-full border border-white/20 text-lg">−</button>
                    <span className={`w-10 text-center text-3xl ${serif}`}>{party}</span>
                    <button type="button" aria-label="More guests" onClick={() => setParty((p) => Math.min(12, p + 1))} className="h-10 w-10 rounded-full border border-white/20 text-lg">+</button>
                  </div>
                </div>
                <div>
                  <p className="text-[12px] tracking-[0.2em] uppercase opacity-70">Day</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {DAYS.map((d) => (
                      <button key={d} type="button" onClick={() => setDay(d)} aria-pressed={day === d} className="rounded-full px-4 py-2 text-sm transition" style={day === d ? { background: CREAM, color: BG } : { border: `1px solid ${CREAM}33` }}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-[12px] tracking-[0.2em] uppercase opacity-70">Time</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {TIMES.map((t) => (
                      <button key={t} type="button" onClick={() => setTime(t)} aria-pressed={time === t} className="rounded-full px-4 py-2 text-sm tabular-nums transition" style={time === t ? { background: GOLD, color: BG } : { border: `1px solid ${CREAM}33` }}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <a href={tel} className="rounded-full px-7 py-4 text-center font-medium text-white transition hover:brightness-110" style={{ background: TOMATO }}>
                  Book {party} · {day} {time}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/[0.07] py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" aria-hidden>
        <div className={`marquee flex w-max gap-10 text-3xl whitespace-nowrap italic opacity-75 ${serif}`}>
          {[...Array(2)].flatMap(() => ["Rigatoni alla vodka", "Cacio e pepe", "Chicken parm", "Tiramisu", "Burrata", "Lasagna della nonna", "Grandma pie"]).map((d, i) => (
            <span key={i} className="flex items-center gap-10">
              {d} <span style={{ color: TOMATO }}>✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Specials */}
      <section id="specials" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-5 sm:px-8">
          <Reveal>
            <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: TOMATO }}>Off the menu</p>
            <h2 className={`mt-4 text-5xl sm:text-7xl ${serif}`}>
              Tonight’s <em>specials</em>
            </h2>
          </Reveal>
          <p className="hidden max-w-xs opacity-75 md:block">Written on the chalkboard every afternoon. When they’re gone, they’re gone.</p>
        </div>
        <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 [scrollbar-width:none] md:mx-auto md:grid md:max-w-7xl md:grid-cols-4 md:overflow-visible">
          {SPECIALS.map(([n, d, p, [a, b]], i) => (
            <Reveal key={n} delay={i * 0.06} className="w-[78vw] shrink-0 snap-center md:w-auto">
              <article className="group h-full overflow-hidden rounded-[24px]" style={{ background: PANEL }}>
                <div className="h-48 overflow-hidden">
                  <div className="h-full transition duration-700 group-hover:scale-105">
                    <DishArt from={a} to={b} seed={i} />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className={`text-2xl ${serif}`}>{n}</h3>
                    <span className={`text-xl ${serif}`} style={{ color: GOLD }}>{p}</span>
                  </div>
                  <p className="mt-2 text-[15px] opacity-80">{d}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 sm:px-8 md:grid-cols-2 md:pb-28">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]" style={{ background: "linear-gradient(160deg, #3A2418, #1B120C)" }}>
            <svg viewBox="0 0 300 375" className="absolute inset-0 h-full w-full" aria-hidden>
              <rect x="40" y="60" width="220" height="150" rx="8" fill={CREAM} opacity="0.92" transform="rotate(-4 150 135)" />
              <rect x="56" y="76" width="188" height="100" fill="#C98B4E" opacity="0.55" transform="rotate(-4 150 135)" />
              <circle cx="110" cy="122" r="18" fill="#3A2418" opacity="0.5" transform="rotate(-4 150 135)" />
              <circle cx="170" cy="118" r="20" fill="#3A2418" opacity="0.45" transform="rotate(-4 150 135)" />
              <text x="70" y="200" fontSize="13" fill="#3A2418" fontFamily="serif" fontStyle="italic" transform="rotate(-4 150 135)">Nonna Rosa, Bari, 1962</text>
              <circle cx="150" cy="292" r="56" fill="#EFE6D8" />
              <circle cx="150" cy="292" r="38" fill="#B8321F" />
            </svg>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: TOMATO }}>Our story</p>
          <h2 className={`mt-5 text-5xl leading-[0.98] sm:text-6xl ${serif}`}>
            Three generations, <em>one sauce.</em>
          </h2>
          <p className="mt-6 text-lg leading-relaxed opacity-85">
            Rosa brought the recipe from Bari in 1962 and cooked it every Sunday for whoever showed up. Her granddaughter Gina opened Nonna’s so the
            table could finally be big enough.
          </p>
          <p className="mt-4 text-lg leading-relaxed opacity-85">The pasta is rolled every morning. The sauce still simmers for six hours. And there’s always room for one more.</p>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t pt-8" style={{ borderColor: `${CREAM}26` }}>
            {[
              ["6 hrs", "for the sauce"],
              ["Daily", "fresh pasta"],
              ["1962", "the recipe"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className={`text-4xl ${serif}`} style={{ color: GOLD }}>{n}</dt>
                <dd className="mt-1 text-sm opacity-75">{l}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* Menu */}
      <section id="menu" className="scroll-mt-24" style={{ background: PANEL }}>
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className={`text-center text-6xl sm:text-7xl ${serif}`}>
              The <em>menu</em>
            </h2>
            <p className="mt-4 text-center text-sm opacity-75">★ Nonna’s favorite · V vegetarian · GF gluten-free on request</p>
          </Reveal>
          <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist">
            {Object.keys(MENU).map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={course === c}
                onClick={() => setCourse(c)}
                className="rounded-full px-5 py-2.5 text-sm transition"
                style={course === c ? { background: TOMATO, color: "#fff" } : { border: `1px solid ${CREAM}33` }}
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
              className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2"
            >
              {MENU[course].map(([n, d, p, tag]) => (
                <li key={n}>
                  <div className="flex items-baseline gap-3">
                    <span className={`text-2xl ${serif}`}>{n}</span>
                    {tag ? (
                      <span className="rounded-full px-2 py-0.5 text-[11px]" style={{ background: tag === "★" ? GOLD : `${CREAM}22`, color: tag === "★" ? BG : CREAM }}>
                        {tag}
                      </span>
                    ) : null}
                    <span className="flex-1 border-b border-dotted" style={{ borderColor: `${CREAM}40` }} />
                    <span className={`text-2xl ${serif}`} style={{ color: GOLD }}>{p}</span>
                  </div>
                  <p className="mt-1 text-[15px] italic opacity-75">{d}</p>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
          <p className="mt-12 text-center text-sm opacity-65">Most pastas can be made gluten-free. Please tell your server about allergies.</p>
        </div>
      </section>

      {/* How it's made */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className={`text-5xl sm:text-6xl ${serif}`}>
            Every morning, <em>by hand.</em>
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["7am", "Flour & eggs", "Semolina and farm eggs, mixed into a well on the wooden board."],
            ["8am", "Rolled thin", "Rolled until you can read a newspaper through it."],
            ["9am", "Cut & shaped", "Pappardelle, tonnarelli, ravioli folded one by one."],
            ["11am", "Sauce on", "The pot goes on before lunch and stays on until close."],
          ].map(([t, h, d], i) => (
            <Reveal as="li" key={h} delay={i * 0.08} className="relative rounded-[24px] border border-white/10 p-7">
              <span className={`text-5xl italic ${serif}`} style={{ color: GOLD }}>{t}</span>
              <h3 className={`mt-4 text-2xl ${serif}`}>{h}</h3>
              <p className="mt-2 opacity-80">{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Sunday supper */}
      <section className="px-4">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[36px] px-6 py-16 text-center sm:px-12 md:py-24" style={{ background: TOMATO }}>
          <div aria-hidden className="absolute inset-0 opacity-15" style={{ backgroundImage: "repeating-linear-gradient(45deg, #fff 0 18px, transparent 18px 36px)" }} />
          <p className="relative text-[12px] tracking-[0.3em] text-white uppercase">Every Sunday, 1–8</p>
          <h2 className={`relative mt-4 text-5xl leading-[0.98] text-white sm:text-7xl ${serif}`}>
            Sunday <em>supper.</em>
          </h2>
          <p className="relative mx-auto mt-5 max-w-lg text-lg text-white/95">Family style for the whole table: antipasti, two pastas, meatballs, salad and cannoli. $45 a person, kids half.</p>
          <a href="#reserve" className="relative mt-8 inline-flex rounded-full bg-white px-7 py-4 font-medium" style={{ color: TOMATO }}>
            Book Sunday supper
          </a>
        </div>
      </section>

      {/* Wine */}
      <section id="wine" className="mx-auto grid max-w-7xl scroll-mt-24 items-center gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
        <div className="relative mx-auto aspect-square w-full max-w-[480px]">
          <div aria-hidden className="absolute inset-10 rounded-full blur-3xl" style={{ background: "#6E0E1A66" }} />
          {can3D ? (
            <WineGlassScene />
          ) : (
            <svg viewBox="0 0 200 260" className="relative h-full w-full" aria-hidden>
              <path d="M60 20 H140 C150 90 130 120 100 125 C70 120 50 90 60 20Z" fill="#ffffff18" stroke="#ffffff55" />
              <path d="M66 70 H134 C132 105 118 118 100 120 C82 118 68 105 66 70Z" fill="#6E0E1A" />
              <path d="M100 125 V210 M70 215 H130" stroke="#ffffff55" strokeWidth="3" />
            </svg>
          )}
        </div>
        <div>
          <Reveal>
            <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: TOMATO }}>Mostly southern Italy</p>
            <h2 className={`mt-4 text-5xl sm:text-6xl ${serif}`}>
              From the <em>cellar</em>
            </h2>
          </Reveal>
          <ul className="mt-10 space-y-5">
            {[
              ["Montepulciano d’Abruzzo", "Abruzzo · red · soft and generous", "12 / 46"],
              ["Primitivo", "Puglia · red · dark fruit, Rosa’s favorite", "13 / 50"],
              ["Nero d’Avola", "Sicily · red · with the ragù", "14 / 54"],
              ["Vermentino", "Sardinia · white · crisp, with the clams", "12 / 44"],
              ["Falanghina", "Campania · white · bright, a little salty", "13 / 48"],
              ["Prosecco", "Veneto · sparkling", "11 / 42"],
            ].map(([n, d, p]) => (
              <li key={n} className="flex items-baseline gap-3">
                <span className="min-w-0">
                  <span className={`block text-2xl ${serif}`}>{n}</span>
                  <span className="text-sm italic opacity-75">{d}</span>
                </span>
                <span className="mb-2 flex-1 self-end border-b border-dotted" style={{ borderColor: `${CREAM}40` }} />
                <span className={`text-xl ${serif}`} style={{ color: GOLD }}>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm opacity-65">Glass / bottle. Half-price bottles every Wednesday. Corkage $20.</p>
        </div>
      </section>

      {/* The room */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 md:pb-28">
        <Reveal>
          <h2 className={`text-5xl sm:text-6xl ${serif}`}>
            The <em>room</em>
          </h2>
        </Reveal>
        <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[230px] md:grid-cols-4">
          {ROOM.map(([t, d, span, [a, b]], i) => (
            <Reveal key={t} delay={i * 0.06} className={`group relative overflow-hidden rounded-[24px] ${span}`}>
              <div className="absolute inset-0 transition duration-700 group-hover:scale-105" style={{ background: `linear-gradient(160deg, ${a}, ${b})` }} />
              <svg viewBox="0 0 200 120" className="absolute inset-x-0 top-0 w-full opacity-70" aria-hidden>
                {Array.from({ length: 9 }).map((_, k) => (
                  <circle key={k} cx={12 + k * 22} cy={18 + Math.sin(k) * 8} r="3" fill="#FFD9A0">
                    <animate attributeName="opacity" values="0.5;1;0.5" dur={`${2 + (k % 3)}s`} repeatCount="indefinite" />
                  </circle>
                ))}
                <path d="M0 18 Q 100 34 200 18" stroke="#FFD9A055" fill="none" />
              </svg>
              <div className="absolute right-5 bottom-5 left-5">
                <p className={`text-2xl ${serif}`}>{t}</p>
                <p className="text-sm opacity-85">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Events */}
      <section id="events" className="scroll-mt-24" style={{ background: PANEL }}>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className={`text-5xl sm:text-6xl ${serif}`}>
              What’s <em>on</em>
            </h2>
          </Reveal>
          <ul className="mt-10 divide-y border-y" style={{ borderColor: `${CREAM}1F` }}>
            {EVENTS.map(([when, t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.05} className="grid gap-2 py-7 sm:grid-cols-[10rem_1fr_auto] sm:items-center sm:gap-8">
                <span className="text-sm tracking-[0.15em] uppercase" style={{ color: TOMATO }}>{when}</span>
                <span>
                  <span className={`block text-3xl ${serif}`}>{t}</span>
                  <span className="opacity-80">{d}</span>
                </span>
                <a href="#reserve" className="w-fit rounded-full border px-5 py-2.5 text-sm" style={{ borderColor: `${CREAM}40` }}>
                  Reserve
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Private dining & catering */}
      <section id="private" className="mx-auto grid max-w-7xl scroll-mt-24 gap-6 px-5 py-20 sm:px-8 md:grid-cols-3 md:py-28">
        {[
          ["Private dining", "The back room seats 30 for birthdays, showers and rehearsal dinners. Set menus from $55.", "Plan an event"],
          ["Catering", "Half and full trays of everything on the menu, ready for pickup or delivered on Long Island.", "Order trays"],
          ["Gift cards", "For the person who already has everything except a reason to come in for dinner.", "Buy a gift card"],
        ].map(([t, d, c], i) => (
          <Reveal key={t} delay={i * 0.08}>
            <div className="flex h-full flex-col rounded-[28px] p-8" style={{ background: PANEL }}>
              <h3 className={`text-4xl ${serif}`}>{t}</h3>
              <p className="mt-3 flex-1 opacity-85">{d}</p>
              <a href={tel} className="mt-8 font-medium" style={{ color: GOLD }}>{c} →</a>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Visit */}
      <section id="visit" className="scroll-mt-24 px-4">
        <div className="mx-auto grid max-w-7xl gap-10 overflow-hidden rounded-[36px] p-8 sm:p-14 md:grid-cols-2" style={{ background: PANEL }}>
          <div>
            <h2 className={`text-5xl leading-[0.95] sm:text-6xl ${serif}`}>
              Pull up a <em>chair.</em>
            </h2>
            <p className="mt-5 text-lg opacity-85">140 Main Street, Northport, NY. Free parking in the village lot across the street.</p>
            <dl className="mt-8 grid grid-cols-2 gap-6 text-[15px]">
              {[
                ["Tue–Thu", "5–9:30"],
                ["Fri–Sat", "5–10:30"],
                ["Sunday", "1–8, family style"],
                ["Monday", "Closed"],
              ].map(([d, h]) => (
                <div key={d} className="border-t pt-4" style={{ borderColor: `${CREAM}26` }}>
                  <dt className="opacity-70">{d}</dt>
                  <dd className={`mt-1 text-2xl ${serif}`}>{h}</dd>
                </div>
              ))}
            </dl>
            <a href={tel} className="mt-8 inline-flex rounded-full px-7 py-4 font-medium text-white" style={{ background: TOMATO }}>
              Call {PHONE}
            </a>
          </div>
          <div className="relative min-h-[300px] overflow-hidden rounded-[24px]" style={{ background: "#2A1F18" }}>
            <svg viewBox="0 0 400 320" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
              <path d="M0 40 C120 70 260 10 400 50 V0 H0Z" fill="#1E3A4A" />
              <path d="M0 150 H400 M0 240 H400 M90 0 V320 M230 0 V320 M330 0 V320" stroke="#3A2D24" strokeWidth="16" />
              <rect x="246" y="160" width="70" height="60" rx="6" fill="#3A2D24" />
              <text x="252" y="196" fontSize="11" fill={CREAM} opacity="0.6" fontFamily="sans-serif">P lot</text>
              <circle cx="180" cy="190" r="40" fill={TOMATO} opacity="0.2">
                <animate attributeName="r" values="18;44;18" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="180" cy="190" r="12" fill={TOMATO} />
            </svg>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 md:py-28">
        <h2 className={`text-4xl sm:text-5xl ${serif}`}>
          The <em>Sunday letter</em>
        </h2>
        <p className="mx-auto mt-4 max-w-md opacity-85">One short email a month: new specials, event dates, and the occasional recipe from Rosa’s notebook.</p>
        <a href="mailto:hello@nonnaskitchen.example?subject=Add%20me%20to%20the%20Sunday%20letter" className="mt-8 inline-flex rounded-full border px-7 py-4 font-medium" style={{ borderColor: `${CREAM}55` }}>
          Sign me up
        </a>
      </section>

      <footer className="border-t" style={{ borderColor: `${CREAM}1A` }}>
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-4">
          <div>
            <p className={`text-4xl italic ${serif}`}>Nonna’s</p>
            <p className="mt-2 opacity-75">Family kitchen since 2011</p>
          </div>
          <div className="opacity-85">
            <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: TOMATO }}>Find us</p>
            <p className="mt-2">140 Main Street, Northport, NY</p>
          </div>
          <div className="opacity-85">
            <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: TOMATO }}>Call</p>
            <a href={tel} className="mt-2 block">{PHONE}</a>
          </div>
          <div className="opacity-85">
            <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: TOMATO }}>Follow</p>
            <p className="mt-2">@nonnaskitchen.northport</p>
          </div>
        </div>
        <p className="mx-auto flex max-w-7xl justify-between px-5 pb-8 text-sm opacity-65 sm:px-8">
          <span>© {new Date().getFullYear()} Nonna’s Kitchen</span>
          <MadeBy />
        </p>
      </footer>
      <MobileBar href="#reserve" label="Reserve a table" style={{ background: TOMATO, color: "#fff" }} />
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
        Sunday sauce, <em style={{ color: GOLD }}>every night.</em>
      </p>
      <Plate className="absolute -right-10 -bottom-12 w-[85%]" />
    </div>
  )
}
