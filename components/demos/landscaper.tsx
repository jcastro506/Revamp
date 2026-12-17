"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion"
import { Reveal } from "@/components/home/reveal"
import { DemoTag, MobileBar, telHref } from "@/components/demos/shared"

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

export function LandscaperDemo() {
  const [season, setSeason] = useState<Season>("Spring")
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
            <a href="#seasons">Services</a>
            <a href="#work">Our work</a>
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

      <section id="seasons" className="scroll-mt-10" style={{ background: MOSS, color: SAND }}>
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
      <footer className="px-5 py-8 text-center text-sm opacity-60">
        © {new Date().getFullYear()} Greenway Landscapes · A fictional business, made by Ryvia to show what we build.
      </footer>
      <DemoTag />
      <MobileBar href={tel} label="Get a free estimate" className="text-white" style={{ background: MOSS }} />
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
