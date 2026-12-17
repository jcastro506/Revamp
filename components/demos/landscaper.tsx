"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { Reveal } from "@/components/home/reveal"
import dynamic from "next/dynamic"
import { MadeBy, MobileBar, telHref } from "@/components/demos/shared"
import { use3D } from "@/components/demos/three/use-3d"

const GardenScene = dynamic(() => import("@/components/demos/three/garden"), { ssr: false })

const PHONE = "(516) 555-0134"
const SAND = "#EFE8DA"
const MOSS = "#2F4A2C"
const SAGE = "#9DB38A"
const CLAY = "#C4693F"
const serif = "[font-family:var(--f-fraunces),serif]"
const sans = "[font-family:var(--f-dm),sans-serif]"

const SEASONS = {
  Spring: { color: "#B9D49A", items: ["Cleanup & mulch", "New plantings", "Lawn seeding", "Irrigation start-up"] },
  Summer: { color: "#7FA65F", items: ["Weekly mowing", "Hedge & shrub shaping", "Patio & walkway builds", "Outdoor lighting"] },
  Fall: { color: CLAY, items: ["Leaf removal", "Aeration & overseeding", "Bulb planting", "Irrigation blow-out"] },
  Winter: { color: "#8FA3A8", items: ["Snow plowing", "Walkway salting", "Tree pruning", "Design for spring"] },
} as const

type Season = keyof typeof SEASONS

const WORK = [
  ["Stone patio & fire pit", "Oyster Bay", ["#C9B79A", "#7A6A55"]],
  ["Front garden redesign", "Locust Valley", ["#A8C28C", "#3F5E3A"]],
  ["Native meadow lawn", "Glen Cove", ["#D8C99A", "#8C8A4E"]],
] as const

function Hills({ progress }: { progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const back = useTransform(progress, [0, 1], [0, -40])
  const mid = useTransform(progress, [0, 1], [0, -90])
  const front = useTransform(progress, [0, 1], [0, -160])
  const sun = useTransform(progress, [0, 1], [0, 120])
  return (
    <svg viewBox="0 0 1200 520" className="absolute inset-x-0 bottom-0 h-auto w-full" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <motion.circle cx="900" cy="170" r="70" fill="#F2C97D" style={{ y: sun }} />
      <motion.path style={{ y: back }} d="M0 300 C180 220 320 260 480 230 S820 180 1000 230 S1150 260 1200 240 V520 H0Z" fill="#C8D3B0" />
      <motion.path style={{ y: mid }} d="M0 360 C200 300 360 340 560 310 S880 280 1060 320 S1180 340 1200 330 V520 H0Z" fill={SAGE} />
      <motion.g style={{ y: front }}>
        <path d="M0 420 C220 370 420 410 620 380 S960 360 1200 400 V520 H0Z" fill={MOSS} />
        {[120, 260, 430, 780, 960, 1110].map((x, i) => (
          <g key={x} transform={`translate(${x} ${392 - (i % 2) * 14})`}>
            <rect x="-3" y="0" width="6" height="26" fill="#22351F" />
            <circle cx="0" cy="-6" r={18 + (i % 3) * 5} fill="#3E5E37" />
          </g>
        ))}
      </motion.g>
    </svg>
  )
}

const SERVICES = [
  ["Garden design", "Planting plans built around your light, your soil and how you actually use the yard."],
  ["Patios & walls", "Bluestone, pavers and natural stone, laid on a proper base so it stays flat."],
  ["Planting", "Native and long-lived plants, grouped so they look good in every season."],
  ["Outdoor lighting", "Low-voltage LED along paths, trees and steps. On a timer, off your phone."],
  ["Irrigation", "Drip and smart-controller systems that water less and grow more."],
  ["Lawn care", "Mowing, edging, feeding and aeration, on a schedule you never think about."],
]

const STEPS = [
  ["Walk the yard", "We visit, listen, measure, and take photos. Free, about an hour."],
  ["See it in 3D", "You get a plan and a 3D model before anything is dug up."],
  ["We build", "One crew start to finish, with a daily clean-up and a clear schedule."],
  ["We keep it", "Optional care plans so the yard looks like day one in year five."],
]

const PLANS = [
  ["Essential", "$189", "a month, Apr–Nov", ["Weekly mowing & edging", "Spring & fall cleanup", "Bed weeding monthly"]],
  ["Garden", "$289", "a month, Apr–Nov", ["Everything in Essential", "Shrub & hedge shaping", "Seasonal color planting", "Irrigation checks"]],
  ["Estate", "$489", "a month, all year", ["Everything in Garden", "Snow plowing & salting", "Lighting care", "A gardener who knows your yard"]],
] as const

const FAQ = [
  ["Do you charge for the first visit?", "No. The walk-through and a rough price are free."],
  ["How far ahead do you book?", "Design work starts within two weeks. Spring build slots fill by March, so call early."],
  ["Do you use native plants?", "Wherever we can. They need less water, feed pollinators, and survive Long Island winters."],
  ["Are you insured?", "Yes, fully insured and licensed in Nassau and Suffolk."],
]

export function LandscaperDemo() {
  const [season, setSeason] = useState<Season>("Spring")
  const can3D = use3D()
  const tel = telHref(PHONE)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const active = SEASONS[season]
  return (
    <div className={`min-h-screen pb-24 md:pb-0 ${sans}`} style={{ background: SAND, color: MOSS, "--font-display": "var(--f-fraunces)" } as React.CSSProperties}>
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="#" className={`text-2xl ${serif}`}>
            Greenway <em>Landscapes</em>
          </a>
          <nav className="hidden gap-8 text-[15px] md:flex">
            <a href="#services">Services</a>
            <a href="#design">3D design</a>
            <a href="#seasons">Seasons</a>
            <a href="#work">Our work</a>
            <a href="#plans">Care plans</a>
          </nav>
          <a href={tel} className="rounded-full px-5 py-2.5 text-sm font-medium text-white" style={{ background: MOSS }}>
            Free estimate
          </a>
        </div>
      </header>

      <section ref={ref} className="relative h-[92svh] min-h-[620px] overflow-hidden" style={{ background: "linear-gradient(#E9EFE0, #F4EEDC)" }}>
        <div className="relative z-10 mx-auto max-w-7xl px-5 pt-32 sm:px-8 md:pt-40">
          <Reveal>
            <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: CLAY }}>
              Design · Build · Care — North Shore, Long Island
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className={`mt-6 max-w-4xl text-[3.4rem] leading-[0.95] sm:text-8xl lg:text-[7.4rem] ${serif}`}>
              Yards worth <em>coming home to.</em>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <a href={tel} className="mt-9 inline-flex rounded-full px-7 py-4 font-medium text-white" style={{ background: CLAY }}>
              Get a free estimate
            </a>
          </Reveal>
        </div>
        <Hills progress={scrollYProgress} />
      </section>


      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-10 px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className={`max-w-3xl text-5xl leading-[1] sm:text-6xl ${serif}`}>
            From the first sketch <em>to the hundredth mow.</em>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.06}>
              <div className="border-t-2 pt-6" style={{ borderColor: MOSS }}>
                <span className="text-sm" style={{ color: CLAY }}>0{i + 1}</span>
                <h3 className={`mt-3 text-3xl ${serif}`}>{t}</h3>
                <p className="mt-2 text-[17px] opacity-75">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3D design */}
      <section id="design" className="scroll-mt-10 px-4">
        <div className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[40px] bg-white/70 p-6 sm:p-10 md:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: CLAY }}>Design in 3D</p>
            <h2 className={`mt-4 text-5xl leading-[1] sm:text-6xl ${serif}`}>
              See your yard <em>before we dig.</em>
            </h2>
            <p className="mt-5 text-lg opacity-75">Every design comes with a 3D model you can turn and explore. Move the patio, swap the trees, then we build. Try it: drag the yard.</p>
          </Reveal>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px]" style={{ background: SAND }}>
            {can3D ? (
              <GardenScene />
            ) : (
              <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden>
                <rect x="40" y="40" width="320" height="220" rx="16" fill="#7FA65F" />
                <rect x="220" y="110" width="110" height="80" rx="6" fill="#CBBFA6" />
                <circle cx="275" cy="150" r="16" fill="#6B5E50" />
                {[80, 120, 160, 200].map((x) => (
                  <circle key={x} cx={x} cy="150" r="9" fill="#D9CFBC" />
                ))}
                {[70, 330, 90, 310].map((x, i) => (
                  <circle key={i} cx={x} cy={i < 2 ? 70 : 230} r="22" fill="#2F4A2C" />
                ))}
              </svg>
            )}
            <span className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-[12px]">Drag to turn</span>
          </div>
        </div>
      </section>

      <section id="seasons" className="mt-20 scroll-mt-10 md:mt-28" style={{ background: MOSS, color: SAND }}>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className={`max-w-2xl text-5xl leading-[1] sm:text-6xl ${serif}`}>
              Something to do in <em>every season.</em>
            </h2>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-2" role="tablist">
            {(Object.keys(SEASONS) as Season[]).map((s) => (
              <button
                key={s}
                role="tab"
                aria-selected={season === s}
                onClick={() => setSeason(s)}
                className="rounded-full px-6 py-3 text-sm font-medium transition"
                style={season === s ? { background: SEASONS[s].color, color: "#1F2E1C" } : { border: `1px solid ${SAND}40` }}
              >
                {s}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.ul
              key={season}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {active.items.map((item, i) => (
                <li key={item} className="relative overflow-hidden rounded-[24px] p-7" style={{ background: "#3A5836" }}>
                  <span className="absolute -top-6 -right-6 h-20 w-20 rounded-full opacity-60" style={{ background: active.color }} />
                  <span className="text-sm opacity-70">0{i + 1}</span>
                  <p className={`relative mt-8 text-2xl ${serif}`}>{item}</p>
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-7xl scroll-mt-10 px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className={`text-5xl sm:text-6xl ${serif}`}>
            Recent <em>work</em>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WORK.map(([t, place, [a, b]], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <div className="group overflow-hidden rounded-[28px]">
                <div className="relative h-72 transition duration-700 group-hover:scale-[1.04]" style={{ background: `linear-gradient(160deg, ${a}, ${b})` }}>
                  <svg viewBox="0 0 300 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
                    <path d="M0 140 C80 110 160 150 300 120 V200 H0Z" fill="rgba(0,0,0,0.12)" />
                    <path d="M0 170 C100 150 200 185 300 160 V200 H0Z" fill="rgba(0,0,0,0.18)" />
                    <circle cx={60 + i * 70} cy="70" r="26" fill="rgba(255,255,255,0.25)" />
                  </svg>
                </div>
              </div>
              <p className={`mt-5 text-2xl ${serif}`}>{t}</p>
              <p className="text-sm opacity-65">{place}</p>
            </Reveal>
          ))}
        </div>
      </section>


      {/* Process */}
      <section className="scroll-mt-10" style={{ background: "#E6DFCF" }}>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className={`text-5xl sm:text-6xl ${serif}`}>
              How we <em>work</em>
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08}>
                <span className={`text-7xl italic ${serif}`} style={{ color: CLAY }}>{i + 1}</span>
                <h3 className={`mt-2 text-3xl ${serif}`}>{t}</h3>
                <p className="mt-2 opacity-75">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Care plans */}
      <section id="plans" className="mx-auto max-w-7xl scroll-mt-10 px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className={`text-5xl sm:text-6xl ${serif}`}>
            Care <em>plans</em>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PLANS.map(([name, price, per, items], i) => (
            <Reveal key={name} delay={i * 0.08}>
              <div className={`flex h-full flex-col rounded-[28px] p-8 ${i === 1 ? "text-white" : "bg-white/70"}`} style={i === 1 ? { background: MOSS } : undefined}>
                <p className={`text-3xl ${serif}`}>{name}</p>
                <p className="mt-4">
                  <span className={`text-5xl ${serif}`}>{price}</span> <span className="opacity-70">{per}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-2 opacity-90">
                  {items.map((x) => (
                    <li key={x}>— {x}</li>
                  ))}
                </ul>
                <a href={tel} className="mt-8 inline-flex justify-center rounded-full px-6 py-3 font-medium" style={i === 1 ? { background: SAND, color: MOSS } : { background: MOSS, color: SAND }}>
                  Choose {name}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-5 pb-20 sm:px-8 md:pb-28">
        <h2 className={`text-5xl sm:text-6xl ${serif}`}>
          Good <em>questions</em>
        </h2>
        <div className="mt-8 divide-y border-y" style={{ borderColor: `${MOSS}26` }}>
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-6" style={{ borderColor: `${MOSS}26` }}>
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 text-2xl [&::-webkit-details-marker]:hidden ${serif}`}>
                {q}
                <span className="shrink-0 transition group-open:rotate-45" style={{ color: CLAY }}>+</span>
              </summary>
              <p className="mt-3 text-lg opacity-75">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-4 pb-4">
        <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-[40px] px-8 py-16 text-white md:grid-cols-[1.3fr_1fr] md:px-16 md:py-24" style={{ background: CLAY }}>
          <h2 className={`text-5xl leading-[0.98] sm:text-7xl ${serif}`}>
            Let’s walk <em>your yard.</em>
          </h2>
          <div>
            <p className="text-lg opacity-90">Free on-site estimates, usually within the week.</p>
            <a href={tel} className={`mt-5 block text-4xl ${serif}`}>
              {PHONE}
            </a>
          </div>
        </div>
      </section>
      <footer className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div>
          <p className={`text-2xl ${serif}`}>
            Greenway <em>Landscapes</em>
          </p>
          <p className="mt-2 opacity-70">Design · Build · Care</p>
        </div>
        <div className="opacity-80">
          <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: CLAY }}>Yard</p>
          <p className="mt-2">9 Pine Hollow Rd, Oyster Bay, NY</p>
        </div>
        <div className="opacity-80">
          <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: CLAY }}>Call</p>
          <a href={tel} className="mt-2 block">{PHONE}</a>
        </div>
        <div className="opacity-80">
          <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: CLAY }}>Season</p>
          <p className="mt-2">Mon–Sat, 7am–5pm</p>
        </div>
        <p className="flex justify-between text-sm opacity-60 md:col-span-4">
          <span>© {new Date().getFullYear()} Greenway Landscapes</span>
          <MadeBy />
        </p>
      </footer>
      <MobileBar href={tel} label="Get a free estimate" style={{ background: MOSS, color: "#fff" }} />
    </div>
  )
}

export function LandscaperPoster() {
  return (
    <div className={`relative flex h-full flex-col overflow-hidden ${sans}`} style={{ background: "linear-gradient(#E9EFE0, #F4EEDC)", color: MOSS }}>
      <p className={`px-4 pt-4 text-[12px] ${serif}`}>
        Greenway <em>Landscapes</em>
      </p>
      <p className={`mt-3 px-4 text-[32px] leading-[0.95] ${serif}`}>
        Yards worth <em>coming home to.</em>
      </p>
      <svg viewBox="0 0 300 140" className="absolute inset-x-0 bottom-0 w-full" aria-hidden>
        <circle cx="230" cy="40" r="18" fill="#F2C97D" />
        <path d="M0 80 C60 60 120 75 170 66 S260 58 300 68 V140 H0Z" fill="#C8D3B0" />
        <path d="M0 100 C70 84 140 100 210 90 S280 86 300 92 V140 H0Z" fill={SAGE} />
        <path d="M0 118 C90 104 170 120 300 110 V140 H0Z" fill={MOSS} />
      </svg>
    </div>
  )
}
