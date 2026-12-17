"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Reveal } from "@/components/home/reveal"
import { TradeArt } from "@/components/preview/trade-art"
import { DemoTag, MobileBar, PhoneIcon, telHref } from "@/components/demos/shared"

const PHONE = "(631) 555-0177"
const LIME = "#C6FF3D"
const g = "[font-family:var(--f-grotesk),sans-serif]"
const mono = "[font-family:var(--f-mono),monospace]"

const JOBS = {
  Repair: {
    title: "Something stopped working.",
    body: "Dead outlets, flickering lights, a breaker that won’t stay on. We find the cause, not just the symptom.",
    points: ["Same-day troubleshooting", "Breakers, outlets, switches", "Code fixes for home sales"],
  },
  "Panel upgrade": {
    title: "Your panel can’t keep up.",
    body: "Old 100-amp panels and fuse boxes were never built for heat pumps, induction ranges or EV chargers.",
    points: ["100 to 200-amp upgrades", "Permits and inspection handled", "Done in a day, most homes"],
  },
  "EV charger": {
    title: "Charge at home, overnight.",
    body: "A dedicated Level 2 circuit installed cleanly, with the load calculation done before we start.",
    points: ["Level 2 chargers, any brand", "Load calc included", "Garage or driveway"],
  },
  Generator: {
    title: "Lights on when the grid isn’t.",
    body: "Standby generators that switch on by themselves, sized to what you actually need to keep running.",
    points: ["Whole-home or essentials", "Automatic transfer switch", "Yearly service plans"],
  },
} as const

type Job = keyof typeof JOBS

const BENTO = [
  ["Lighting", "Recessed, under-cabinet, landscape. Designed, not just installed.", "md:col-span-2"],
  ["Smart home", "Switches, dimmers and sensors that just work.", ""],
  ["Inspections", "Pre-sale and insurance inspections with a written report.", ""],
  ["Commercial", "Fit-outs and service for shops, offices and restaurants.", "md:col-span-2"],
]

export function ElectricianDemo() {
  const [job, setJob] = useState<Job>("Panel upgrade")
  const tel = telHref(PHONE)
  const active = JOBS[job]
  return (
    <div className={`min-h-screen bg-[#07080A] pb-24 text-white md:pb-0 ${g}`} style={{ "--font-display": "var(--f-grotesk)" } as React.CSSProperties}>
      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#07080A]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
            <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
              <path d="M13 2 5 13h6l-1 9 8-11h-6l1-9Z" fill={LIME} />
            </svg>
            Brightline Electric
          </a>
          <nav className={`hidden gap-8 text-[13px] text-white/70 uppercase md:flex ${mono}`}>
            <a href="#jobs" className="hover:text-white">Jobs</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <a href={tel} className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-black" style={{ background: LIME }}>
            <PhoneIcon /> <span className="hidden sm:inline">{PHONE}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-60" style={{ background: `radial-gradient(50% 50% at 75% 45%, ${LIME}22, transparent 70%)` }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 pt-14 pb-16 sm:px-8 md:grid-cols-2 md:pt-24 md:pb-28">
          <div>
            <Reveal>
              <p className={`text-[12px] tracking-[0.2em] uppercase ${mono}`} style={{ color: LIME }}>
                Licensed master electricians · Huntington, NY
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-6 text-[3.3rem] leading-[0.92] font-bold tracking-[-0.055em] sm:text-7xl lg:text-[6.4rem]">
                Power,
                <br />
                done <span style={{ color: LIME }}>properly.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-white/75">
                Panels, EV chargers, generators and the everyday fixes, by electricians who label everything and clean up after.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={tel} className="inline-flex items-center gap-2.5 rounded-full px-7 py-4 font-bold text-black transition hover:brightness-110" style={{ background: LIME, boxShadow: `0 0 50px -10px ${LIME}` }}>
                  <PhoneIcon /> Get a free estimate
                </a>
                <a href="#jobs" className="inline-flex items-center rounded-full border border-white/20 px-7 py-4 font-medium hover:border-white/50">
                  What’s the job?
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <TradeArt kind="electrical" glow={LIME} className="mx-auto w-full max-w-[520px]" />
          </Reveal>
        </div>
      </section>

      {/* Job picker */}
      <section id="jobs" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <h2 className="text-4xl font-bold tracking-[-0.045em] sm:text-6xl">What’s the job?</h2>
        </Reveal>
        <div className={`mt-10 flex flex-wrap gap-2 ${mono}`} role="tablist">
          {(Object.keys(JOBS) as Job[]).map((key) => (
            <button
              key={key}
              role="tab"
              aria-selected={job === key}
              onClick={() => setJob(key)}
              className={`rounded-full border px-5 py-2.5 text-[13px] uppercase transition ${
                job === key ? "border-transparent text-black" : "border-white/15 text-white/75 hover:border-white/40 hover:text-white"
              }`}
              style={job === key ? { background: LIME } : undefined}
            >
              {key}
            </button>
          ))}
        </div>
        <div className="mt-8 overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03]">
          <AnimatePresence mode="wait">
            <motion.div
              key={job}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-8 p-8 sm:p-12 md:grid-cols-[1.2fr_1fr]"
            >
              <div>
                <h3 className={`text-3xl font-bold tracking-[-0.04em] sm:text-5xl ${g}`}>{active.title}</h3>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">{active.body}</p>
                <a href={tel} className="mt-8 inline-flex items-center gap-2 font-bold" style={{ color: LIME }}>
                  Book a {job.toLowerCase()} estimate →
                </a>
              </div>
              <ul className="space-y-3">
                {active.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-[15px]">
                    <span className="h-2 w-2 rounded-full" style={{ background: LIME, boxShadow: `0 0 10px ${LIME}` }} />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Bento */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-5 pb-20 sm:px-8 md:pb-28">
        <div className="grid gap-4 md:grid-cols-3">
          {BENTO.map(([t, d, span], i) => (
            <Reveal key={t} delay={i * 0.06} className={span}>
              <div className="group relative h-full min-h-[200px] overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-8 transition hover:border-[#C6FF3D]/50">
                <div aria-hidden className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 rounded-full opacity-0 blur-3xl transition group-hover:opacity-100" style={{ background: `${LIME}33` }} />
                <p className={`text-[12px] text-white/55 ${mono}`}>0{i + 1}</p>
                <h3 className={`mt-10 text-3xl font-bold tracking-[-0.04em] ${g}`}>{t}</h3>
                <p className="mt-2 max-w-sm text-white/70">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 sm:px-8 md:flex-row md:items-end md:py-28">
          <h2 className="max-w-2xl text-5xl leading-[0.95] font-bold tracking-[-0.05em] sm:text-7xl">
            Free estimates. <span className="text-white/55">Honest ones.</span>
          </h2>
          <a href={tel} className="text-4xl font-bold tracking-[-0.04em] sm:text-6xl" style={{ color: LIME }}>
            {PHONE}
          </a>
        </div>
        <p className={`mx-auto max-w-7xl px-5 pb-8 text-[12px] text-white/50 sm:px-8 ${mono}`}>
          © {new Date().getFullYear()} Brightline Electric · A fictional business, made by Ryvia to show what we build.
        </p>
      </section>
      <DemoTag dark />
      <MobileBar href={tel} label={`Call ${PHONE}`} className="text-black" style={{ background: LIME }} />
    </div>
  )
}

export function ElectricianPoster() {
  return (
    <div className={`relative flex h-full flex-col overflow-hidden bg-[#07080A] text-white ${g}`}>
      <div className="flex items-center justify-between px-4 py-3 text-[10px] font-bold">
        <span>⚡ Brightline Electric</span>
        <span className="rounded-full px-2 py-1 text-black" style={{ background: LIME }}>Call</span>
      </div>
      <p className="px-4 pt-3 text-[34px] leading-[0.9] font-bold tracking-[-0.055em]">
        Power, done <span style={{ color: LIME }}>properly.</span>
      </p>
      <TradeArt kind="electrical" glow={LIME} className="absolute -right-6 -bottom-6 w-[78%]" />
    </div>
  )
}
