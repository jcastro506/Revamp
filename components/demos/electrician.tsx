"use client"

import { useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { Reveal } from "@/components/home/reveal"
import { MadeBy, MobileBar, PhoneIcon, telHref } from "@/components/demos/shared"

const PHONE = "(631) 555-0177"
const LIME = "#C6FF3D"
const g = "[font-family:var(--f-grotesk),sans-serif]"
const mono = "[font-family:var(--f-mono),monospace]"

const IMG = "/demos/electrician"

const JOBS = {
  Repair: {
    img: "repair",
    title: "Something stopped working.",
    body: "Dead outlets, flickering lights, a breaker that won’t stay on. We find the cause, not just the symptom.",
    points: ["Same-day troubleshooting", "Breakers, outlets, switches", "Code fixes for home sales"],
  },
  "Panel upgrade": {
    img: "panel",
    title: "Your panel can’t keep up.",
    body: "Old 100-amp panels and fuse boxes were never built for heat pumps, induction ranges or EV chargers.",
    points: ["100 to 200-amp upgrades", "Permits and inspection handled", "Done in a day, most homes"],
  },
  "EV charger": {
    img: "ev",
    title: "Charge at home, overnight.",
    body: "A dedicated Level 2 circuit installed cleanly, with the load calculation done before we start.",
    points: ["Level 2 chargers, any brand", "Load calc included", "Garage or driveway"],
  },
  Generator: {
    img: "generator",
    title: "Lights on when the grid isn’t.",
    body: "Standby generators that switch on by themselves, sized to what you actually need to keep running.",
    points: ["Whole-home or essentials", "Automatic transfer switch", "Yearly service plans"],
  },
} as const

type Job = keyof typeof JOBS

const SIGNS = [
  "Breakers trip more than once a month",
  "Lights dim when the AC or microwave starts",
  "Outlets or switch plates feel warm",
  "You still have a fuse box",
  "Two-prong outlets in some rooms",
  "The house is more than 40 years old",
]

const BENTO = [
  ["Lighting design", "Recessed, under-cabinet and landscape lighting. Planned like a room, not just installed.", "md:col-span-2"],
  ["Smart home", "Switches, dimmers and sensors that just work.", ""],
  ["Inspections", "Pre-sale and insurance inspections with a written report.", ""],
  ["Commercial", "Fit-outs and service for shops, offices and restaurants.", "md:col-span-2"],
]

const PROCESS = [
  ["Free estimate", "We look, measure and give you a written price. Usually within 48 hours."],
  ["Permits", "We pull the permits and schedule the town inspection. You don’t make a single call."],
  ["The work", "Clean, labeled, photographed. Most jobs take a day."],
  ["Sign-off", "Inspection passed, panel directory updated, and a walk-through so you know what’s where."],
]

const FAQ = [
  ["How long does a panel upgrade take?", "Most homes are done in one day, with the power off for about four to six hours."],
  ["Do I need a permit for an EV charger?", "Yes, and we handle it. A permitted install also protects you with your insurance."],
  ["Can you size a generator for me?", "We do a free load calculation and show you the options: whole-home or just the essentials."],
  ["Are you licensed?", "Yes. Licensed master electricians in Suffolk and Nassau, fully insured."],
]

export function ElectricianDemo() {
  const [job, setJob] = useState<Job>("Panel upgrade")
  const [checked, setChecked] = useState<string[]>([])
  const [power, setPower] = useState(true)
  const tel = telHref(PHONE)
  const active = JOBS[job]
  const toggle = (s: string) => setChecked((c) => (c.includes(s) ? c.filter((x) => x !== s) : [...c, s]))
  const verdict =
    checked.length === 0
      ? "Tick anything that sounds familiar."
      : checked.length < 3
        ? "Worth a look. Book a free safety check."
        : "Time for an inspection. Your panel is working too hard."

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
          <nav className={`hidden gap-7 text-[13px] text-white/70 uppercase lg:flex ${mono}`}>
            <a href="#jobs" className="hover:text-white">Jobs</a>
            <a href="#check" className="hover:text-white">Safety check</a>
            <a href="#ev" className="hover:text-white">EV chargers</a>
            <a href="#process" className="hover:text-white">Process</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <a href={tel} className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-black" style={{ background: LIME }}>
            <PhoneIcon /> <span className="hidden sm:inline">{PHONE}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative h-[42svh] min-h-[300px] md:absolute md:inset-0 md:h-auto">
          <Image
            src={`${IMG}/hero.jpg`}
            alt="A modern home with its windows and path lights glowing at dusk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] transition-[filter] duration-700 md:object-right"
            style={{ filter: power ? "none" : "brightness(0.13) saturate(0.2)" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080A] via-transparent to-transparent md:bg-gradient-to-r md:from-[#07080A]/90 md:via-[#07080A]/45 md:to-transparent" />
          <button
            type="button"
            role="switch"
            aria-checked={power}
            onClick={() => setPower((v) => !v)}
            className={`absolute right-4 bottom-4 flex items-center gap-3 rounded-full border border-white/20 bg-black/60 py-2 pr-2 pl-4 text-[12px] tracking-[0.14em] uppercase backdrop-blur md:right-8 md:bottom-8 ${mono}`}
          >
            Main breaker
            <span className="flex h-7 w-12 items-center rounded-full p-1 transition-colors" style={{ background: power ? LIME : "#3a3d42" }}>
              <span className={`h-5 w-5 rounded-full bg-[#07080A] transition-transform ${power ? "translate-x-5" : ""}`} />
            </span>
          </button>
        </div>
        <div className="pointer-events-none relative mx-auto max-w-7xl px-5 pt-6 pb-14 sm:px-8 md:flex md:min-h-[660px] md:flex-col md:justify-center md:py-24 lg:min-h-[760px]">
          <div className="pointer-events-auto max-w-xl">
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
              <p className="mt-7 max-w-md text-lg leading-relaxed text-white/80">
                {power
                  ? "Panels, EV chargers, generators and the everyday fixes, by electricians who label everything and clean up after."
                  : "Lights out? That’s what the 24/7 line is for. Call and a licensed electrician picks up."}
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href={tel} className="inline-flex items-center gap-2.5 rounded-full px-7 py-4 font-bold text-black transition hover:brightness-110" style={{ background: LIME, boxShadow: `0 0 50px -10px ${LIME}` }}>
                  <PhoneIcon /> Get a free estimate
                </a>
                <a href="#jobs" className="inline-flex items-center rounded-full border border-white/25 px-7 py-4 font-medium hover:border-white/60">
                  What’s the job?
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-white/[0.07]">
        <div className={`mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 sm:px-8 md:grid-cols-4 ${mono}`}>
          {[
            ["24/7", "emergency line"],
            ["1 day", "most panel upgrades"],
            ["48 hr", "written estimates"],
            ["100%", "permitted work"],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="text-3xl font-medium" style={{ color: LIME }}>{n}</p>
              <p className="mt-1 text-[12px] text-white/60 uppercase">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Job picker */}
      <section id="jobs" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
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
              className="grid md:grid-cols-2"
            >
              <div className="relative aspect-square md:aspect-auto md:min-h-[520px]">
                <Image src={`${IMG}/${active.img}.jpg`} alt={active.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="self-center p-7 sm:p-12">
                <h3 className="text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{active.title}</h3>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/75">{active.body}</p>
                <a href={tel} className="mt-8 inline-flex items-center gap-2 font-bold" style={{ color: LIME }}>
                  Book a {job === "EV charger" ? "EV charger" : job.toLowerCase()} estimate →
                </a>
              <ul className="mt-8 space-y-3">
                {active.points.map((p) => (
                  <li key={p} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-[15px]">
                    <span className="h-2 w-2 rounded-full" style={{ background: LIME, boxShadow: `0 0 10px ${LIME}` }} />
                    {p}
                  </li>
                ))}
              </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Safety check */}
      <section id="check" className="scroll-mt-24 px-4">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-[32px] border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-8 sm:p-14 md:grid-cols-2">
          <div>
            <p className={`text-[12px] tracking-[0.2em] uppercase ${mono}`} style={{ color: LIME }}>60-second safety check</p>
            <h2 className="mt-4 text-4xl leading-[0.95] font-bold tracking-[-0.045em] sm:text-5xl">Is your panel trying to tell you something?</h2>
            <p className="mt-6 text-lg text-white/75" aria-live="polite">
              <span className={`mr-2 rounded-md px-2 py-0.5 text-black ${mono}`} style={{ background: LIME }}>
                {checked.length}/{SIGNS.length}
              </span>
              {verdict}
            </p>
            {checked.length > 0 ? (
              <a href={tel} className="mt-6 inline-flex rounded-full px-6 py-3 font-bold text-black" style={{ background: LIME }}>
                Book a free safety check
              </a>
            ) : null}
          </div>
          <ul className="space-y-2.5">
            {SIGNS.map((s) => {
              const on = checked.includes(s)
              return (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => toggle(s)}
                    aria-pressed={on}
                    className={`flex w-full items-center gap-4 rounded-2xl border px-5 py-4 text-left text-[15px] transition ${on ? "border-[#C6FF3D] bg-[#C6FF3D]/10" : "border-white/10 hover:border-white/30"}`}
                  >
                    <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${on ? "border-transparent text-black" : "border-white/30"}`} style={on ? { background: LIME } : undefined}>
                      {on ? "✓" : ""}
                    </span>
                    {s}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Lighting */}
      <section className="relative flex min-h-[560px] items-end md:min-h-[720px]">
        <Image src={`${IMG}/lighting.jpg`} alt="A kitchen lit by under-cabinet strips, pendants and recessed spots" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080A] via-transparent to-[#07080A]/40" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 sm:px-8 md:pb-20">
          <Reveal>
            <h2 className="max-w-2xl text-4xl leading-[0.95] font-bold tracking-[-0.045em] sm:text-6xl">
              Light the room, <span style={{ color: LIME }}>not just the ceiling.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg text-white/80">Under-cabinet, pendant and recessed, on dimmers, planned before a single hole is cut.</p>
          </Reveal>
        </div>
      </section>

      {/* Bento */}
      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className="text-4xl font-bold tracking-[-0.045em] sm:text-6xl">Everything else, too.</h2>
        </Reveal>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {BENTO.map(([t, d, span], i) => (
            <Reveal key={t} delay={i * 0.06} className={span}>
              <div className="group relative h-full min-h-[200px] overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-8 transition hover:border-[#C6FF3D]/50">
                <div aria-hidden className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 rounded-full opacity-0 blur-3xl transition group-hover:opacity-100" style={{ background: `${LIME}33` }} />
                <p className={`text-[12px] text-white/55 ${mono}`}>0{i + 1}</p>
                <h3 className="mt-10 text-3xl font-bold tracking-[-0.04em]">{t}</h3>
                <p className="mt-2 max-w-sm text-white/70">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EV */}
      <section id="ev" className="scroll-mt-24 border-y border-white/[0.07] bg-[#0B0D10]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
          <Reveal>
            <h2 className="text-4xl leading-[0.95] font-bold tracking-[-0.045em] sm:text-6xl">
              Wake up to a <span style={{ color: LIME }}>full charge.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-white/75">A Level 2 charger adds about 25–30 miles of range an hour. Plug in at dinner, full by morning.</p>
            <ul className={`mt-8 grid grid-cols-2 gap-3 text-[13px] ${mono}`}>
              {["Tesla Wall Connector", "ChargePoint Home", "Emporia", "Any J1772 or NACS"].map((b) => (
                <li key={b} className="rounded-xl border border-white/10 px-4 py-3 text-white/80">{b}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-[28px] border border-white/10 p-8">
              <p className={`text-[12px] text-white/60 uppercase ${mono}`}>Charging speed, miles added per hour</p>
              {[
                ["Wall outlet (Level 1)", 4],
                ["Level 2, 32A", 25],
                ["Level 2, 48A", 37],
              ].map(([label, v]) => (
                <div key={label as string} className="mt-6">
                  <div className="flex justify-between text-[15px]">
                    <span>{label}</span>
                    <span className={mono} style={{ color: LIME }}>{v}</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: LIME, boxShadow: `0 0 12px ${LIME}` }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${((v as number) / 40) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className="text-4xl font-bold tracking-[-0.045em] sm:text-6xl">How a job runs.</h2>
        </Reveal>
        <ol className="relative mt-14 grid gap-8 md:grid-cols-4">
          <div aria-hidden className="absolute top-5 right-0 left-0 hidden h-px md:block" style={{ background: `linear-gradient(90deg, ${LIME}, transparent)` }} />
          {PROCESS.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.08} className="relative">
              <span className={`relative flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-black ${mono}`} style={{ background: LIME }}>
                {i + 1}
              </span>
              <h3 className="mt-6 text-2xl font-bold tracking-[-0.03em]">{t}</h3>
              <p className="mt-2 text-white/70">{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-5 pb-20 sm:px-8 md:pb-28">
        <h2 className="text-4xl font-bold tracking-[-0.045em] sm:text-5xl">Questions</h2>
        <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
                {q}
                <span className={`shrink-0 transition group-open:rotate-45 ${mono}`} style={{ color: LIME }}>+</span>
              </summary>
              <p className="mt-3 text-lg text-white/70">{a}</p>
            </details>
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
      </section>
      <footer className="border-t border-white/[0.07]">
        <div className={`mx-auto grid max-w-7xl gap-8 px-5 py-12 text-[13px] text-white/65 sm:px-8 md:grid-cols-4 ${mono}`}>
          <div>
            <p className="text-white">BRIGHTLINE ELECTRIC</p>
            <p className="mt-2">88 New York Ave, Huntington, NY</p>
          </div>
          <div>
            <p className="text-white">HOURS</p>
            <p className="mt-2">Mon–Fri 7–6 · Sat 8–2</p>
            <p>Emergencies 24/7</p>
          </div>
          <div>
            <p className="text-white">LICENSE</p>
            <p className="mt-2">Suffolk ME-20931 · Nassau E-5512</p>
          </div>
          <div>
            <p className="text-white">CONTACT</p>
            <a href={tel} className="mt-2 block">{PHONE}</a>
          </div>
        </div>
        <p className={`mx-auto flex max-w-7xl justify-between px-5 pb-8 text-[12px] text-white/50 sm:px-8 ${mono}`}>
          <span>© {new Date().getFullYear()} Brightline Electric · Demo site · AI-generated imagery</span>
          <MadeBy />
        </p>
      </footer>
      <MobileBar href={tel} label={`Call ${PHONE}`} style={{ background: LIME, color: "#000" }} />
    </div>
  )
}

export function ElectricianPoster() {
  return (
    <div className={`relative h-full overflow-hidden bg-[#07080A] text-white ${g}`}>
      <Image src={`${IMG}/hero.jpg`} alt="" fill sizes="400px" className="object-cover object-[72%_center]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#07080A]/80 via-transparent to-[#07080A]" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 text-[10px] font-bold">
        <span>⚡ Brightline Electric</span>
        <span className="rounded-full px-2 py-1 text-black" style={{ background: LIME }}>Call</span>
      </div>
      <p className="absolute bottom-3 left-4 text-[30px] leading-[0.9] font-bold tracking-[-0.055em]">
        Power, done <span style={{ color: LIME }}>properly.</span>
      </p>
    </div>
  )
}
