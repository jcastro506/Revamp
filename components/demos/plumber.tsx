"use client"

import dynamic from "next/dynamic"
import { Reveal } from "@/components/home/reveal"
import { TradeArt } from "@/components/preview/trade-art"
import { MadeBy, MobileBar, PhoneIcon, telHref } from "@/components/demos/shared"
import { use3D } from "@/components/demos/three/use-3d"

const PipesScene = dynamic(() => import("@/components/demos/three/pipes"), { ssr: false })

const PHONE = "(631) 555-0142"
const NAVY = "#0B1F33"
const YELLOW = "#FFD23F"
const g = "[font-family:var(--f-grotesk),sans-serif]"

const SERVICES = [
  ["Leaks & burst pipes", "Found fast with thermal and acoustic tools, fixed right, and the wall patched clean."],
  ["Water heaters", "Tank and tankless, repaired or replaced the same day. Old unit hauled away."],
  ["Drains & sewer", "Camera inspection first, then snaking or hydro-jetting. You see what we see."],
  ["Bathrooms & fixtures", "Faucets, toilets, showers and full bathroom remodels."],
  ["Sump pumps", "Battery backups so the basement stays dry through a storm and an outage."],
  ["Gas lines", "Ranges, dryers, fire pits and generators. Licensed, pressure-tested, to code."],
]

const NOW = [
  ["Shut the main valve", "Usually in the basement where the water line comes in. Turn it clockwise until it stops."],
  ["Kill the water heater", "Turn gas to pilot, or flip the breaker if it’s electric, so it isn’t heating an empty tank."],
  ["Call us, then take photos", "We’ll walk you through the rest on the phone. Photos help your insurance claim."],
]

const STEPS = [
  ["Call or text", "A licensed plumber answers, day or night. No call center."],
  ["Price first", "You get the exact price in writing before any work starts."],
  ["Fixed today", "Our vans carry the common parts, so most jobs finish on the first visit."],
]

const PRICES = [
  ["Drain clearing", "from $189"],
  ["Toilet repair", "from $149"],
  ["Faucet replacement", "from $225"],
  ["Leak detection", "from $250"],
  ["Water heater, installed", "from $1,450"],
  ["Sump pump with battery backup", "from $1,100"],
]

const CARE = [
  "Yearly whole-home plumbing inspection",
  "Water heater flush and anode check",
  "Priority scheduling, even on weekends",
  "15% off any repair",
  "No trip fee, ever",
]

const GUARANTEES = [
  ["On time, or $50 off", "If we’re late to your window, the first $50 is on us."],
  ["Price in writing", "The price we quote is the price you pay. No surprises on the invoice."],
  ["Clean as we found it", "Boot covers, drop cloths, and we take the old parts with us."],
  ["2-year workmanship", "If our work fails within two years, we come back and fix it free."],
]

const FAQ = [
  ["Do you charge for estimates?", "No. Estimates are free, and you get them in writing before we start."],
  ["Do you really answer at night?", "Yes. A licensed plumber is on call every night and weekend. Emergency rates apply after 8pm."],
  ["Are you licensed and insured?", "Yes. Suffolk County Master Plumber license and fully insured. We’re happy to send proof."],
  ["Can you work with my insurance company?", "Yes. We document everything with photos and write the report your adjuster needs."],
  ["What areas do you cover?", "The North Shore from Stony Brook to Wading River. Call if you’re close; we often can."],
]

function Section({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">{children}</div>
    </section>
  )
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="max-w-3xl text-5xl leading-[0.95] font-bold tracking-[-0.045em] sm:text-6xl">{children}</h2>
}

export function PlumberDemo() {
  const tel = telHref(PHONE)
  const can3D = use3D()
  return (
    <div className={`min-h-screen bg-white pb-24 text-[#0B1F33] md:pb-0 ${g}`} style={{ "--font-display": "var(--f-grotesk)" } as React.CSSProperties}>
      <div className="px-4 py-2.5 text-center text-sm font-medium" style={{ background: YELLOW }}>
        Burst pipe or no hot water? We pick up 24/7 —{" "}
        <a href={tel} className="font-bold underline underline-offset-4">
          {PHONE}
        </a>
      </div>
      <header className="sticky top-0 z-40 border-b border-black/5 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden>
              <rect width="32" height="32" rx="9" fill={NAVY} />
              <path d="M16 7c3 4.5 6 7.6 6 11.4A6 6 0 0 1 10 18.4C10 14.6 13 11.5 16 7Z" fill={YELLOW} />
            </svg>
            <span className="text-lg leading-none font-bold tracking-tight">
              Harbor &amp; Main
              <span className="block text-[11px] font-medium tracking-[0.2em] text-black/55 uppercase">Plumbing</span>
            </span>
          </a>
          <nav className="hidden gap-7 text-[15px] font-medium text-black/70 lg:flex">
            <a href="#services" className="hover:text-black">Services</a>
            <a href="#pricing" className="hover:text-black">Pricing</a>
            <a href="#care" className="hover:text-black">Care Club</a>
            <a href="#area" className="hover:text-black">Service area</a>
            <a href="#faq" className="hover:text-black">FAQ</a>
          </nav>
          <a href={tel} className="hidden items-center gap-2 rounded-xl px-5 py-3 text-[15px] font-bold text-white sm:inline-flex" style={{ background: NAVY }}>
            <PhoneIcon /> {PHONE}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-12 pb-16 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:pt-20 md:pb-24">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-[#0B1F33]/[0.06] px-3.5 py-1.5 text-sm font-medium">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> Plumbers on call now · Port Jefferson, NY
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-6 text-[3.2rem] leading-[0.92] font-bold tracking-[-0.05em] sm:text-7xl lg:text-[6.2rem]">
              Water where
              <br />
              it{" "}
              <span className="relative isolate inline-block">
                belongs.
                <span className="absolute -bottom-1 left-0 -z-10 h-5 w-full sm:h-7" style={{ background: YELLOW }} />
              </span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-black/70">
              Licensed plumbers for the North Shore. Upfront prices, clean boots, and most jobs fixed on the first visit.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-5 text-lg font-bold shadow-[0_14px_40px_-12px_rgba(255,210,63,0.9)] transition hover:-translate-y-0.5" style={{ background: YELLOW }}>
                <PhoneIcon className="h-5 w-5" /> Call {PHONE}
              </a>
              <a href="#services" className="inline-flex items-center justify-center rounded-2xl border-2 border-[#0B1F33] px-7 py-5 text-lg font-bold transition hover:bg-[#0B1F33] hover:text-white">
                What we fix
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[32px] p-6" style={{ background: `radial-gradient(80% 70% at 70% 30%, #1E4A75, ${NAVY})` }}>
            {can3D ? (
              <div className="mx-auto aspect-square w-full max-w-[460px]">
                <PipesScene />
              </div>
            ) : (
              <TradeArt kind="plumbing" glow="#7FD8FF" className="mx-auto w-full max-w-[440px]" />
            )}
            <div className="absolute right-5 bottom-5 left-5 rounded-2xl bg-white/95 p-4 backdrop-blur sm:right-auto sm:w-72">
              {STEPS.map(([t], i) => (
                <div key={t} className="flex items-center gap-3 py-1.5 text-[15px] font-medium">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold" style={{ background: YELLOW }}>
                    {i + 1}
                  </span>
                  {t}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Trust bar */}
      <section style={{ background: NAVY }} className="text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-5 py-8 text-center sm:px-8 md:grid-cols-4">
          {["Licensed & insured", "Upfront pricing", "Same-day visits", "Clean-up included"].map((t) => (
            <p key={t} className="text-[15px] font-medium text-white/90">
              <span style={{ color: YELLOW }}>✓</span> {t}
            </p>
          ))}
        </div>
      </section>

      {/* Services */}
      <Section id="services">
        <Reveal>
          <H2>Whatever’s dripping, we’ve fixed it.</H2>
        </Reveal>
        <ul className="mt-14 border-t-2 border-[#0B1F33]">
          {SERVICES.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.04} y={10}>
              <a href={tel} className="group grid grid-cols-[3rem_1fr] items-center gap-4 border-b border-black/10 px-2 py-6 transition-colors hover:bg-[#FFD23F] sm:grid-cols-[5rem_1fr_1.2fr_auto] sm:px-4">
                <span className="text-sm font-bold text-black/45 group-hover:text-black">0{i + 1}</span>
                <span className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">{t}</span>
                <span className="col-start-2 text-[15px] text-black/65 group-hover:text-black sm:col-start-auto">{d}</span>
                <span className="hidden text-2xl transition group-hover:translate-x-1 sm:block">→</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Emergency guide */}
      <section className="scroll-mt-24 px-4">
        <div className="mx-auto max-w-7xl rounded-[36px] px-6 py-16 text-white sm:px-12 md:py-20" style={{ background: NAVY }}>
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <p className="text-sm font-bold tracking-[0.2em] uppercase" style={{ color: YELLOW }}>Water where it shouldn’t be?</p>
              <h2 className="mt-4 text-4xl leading-[0.95] font-bold tracking-[-0.045em] sm:text-5xl">Do these three things right now.</h2>
              <a href={tel} className="mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-4 font-bold text-[#0B1F33]" style={{ background: YELLOW }}>
                <PhoneIcon /> Then call {PHONE}
              </a>
            </Reveal>
            <ol className="grid gap-4">
              {NOW.map(([t, d], i) => (
                <Reveal as="li" key={t} delay={i * 0.08} className="flex gap-5 rounded-2xl bg-white/[0.07] p-6">
                  <span className="text-5xl leading-none font-bold" style={{ color: YELLOW }}>{i + 1}</span>
                  <span>
                    <span className="block text-xl font-bold">{t}</span>
                    <span className="mt-1 block text-white/75">{d}</span>
                  </span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* How it works */}
      <Section id="how">
        <Reveal>
          <H2>No surprises.</H2>
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <div className="h-full rounded-3xl bg-[#F3F6F9] p-8">
                <span className="text-7xl font-bold tracking-[-0.06em]" style={{ color: YELLOW, WebkitTextStroke: `2px ${NAVY}` }}>
                  {i + 1}
                </span>
                <h3 className="mt-6 text-2xl font-bold tracking-[-0.03em]">{t}</h3>
                <p className="mt-2 text-black/65">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing" className="bg-[#F3F6F9]">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <H2>Prices you can see before you call.</H2>
            <p className="mt-6 max-w-sm text-lg text-black/65">Typical starting prices. You always get the exact number in writing before we start.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-40px_rgba(11,31,51,0.4)]">
              {PRICES.map(([job, price]) => (
                <li key={job} className="flex items-center justify-between gap-4 border-b border-black/[0.06] px-6 py-5 last:border-0 sm:px-8">
                  <span className="text-lg font-medium">{job}</span>
                  <span className="rounded-lg px-3 py-1 font-bold" style={{ background: `${YELLOW}66` }}>{price}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* Care Club */}
      <Section id="care">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <p className="text-sm font-bold tracking-[0.2em] text-black/55 uppercase">Harbor Care Club</p>
            <H2>Stop problems before they flood the basement.</H2>
            <p className="mt-6 max-w-md text-lg text-black/65">One visit a year, priority when you need us, and money off every repair.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-[32px] border-2 border-[#0B1F33] p-8 sm:p-10">
              <div className="flex items-end gap-2">
                <span className="text-7xl font-bold tracking-[-0.06em]">$19</span>
                <span className="mb-3 text-black/60">a month</span>
              </div>
              <ul className="mt-8 space-y-3">
                {CARE.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-[17px]">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full text-sm font-bold" style={{ background: YELLOW }}>✓</span>
                    {c}
                  </li>
                ))}
              </ul>
              <a href={tel} className="mt-9 inline-flex w-full items-center justify-center rounded-xl px-6 py-4 font-bold text-white" style={{ background: NAVY }}>
                Join the Care Club
              </a>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Guarantees */}
      <section className="border-y border-black/[0.06] bg-white">
        <div className="mx-auto grid max-w-7xl gap-px bg-black/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          {GUARANTEES.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.05} className="bg-white p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-xl font-bold" style={{ background: YELLOW }}>★</span>
              <h3 className="mt-6 text-xl font-bold tracking-[-0.02em]">{t}</h3>
              <p className="mt-2 text-black/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About */}
      <Section>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]" style={{ background: `linear-gradient(150deg, #1E4A75, ${NAVY})` }}>
              <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden>
                <rect x="70" y="150" width="240" height="90" rx="16" fill="#fff" />
                <rect x="250" y="120" width="80" height="70" rx="12" fill="#fff" />
                <rect x="262" y="132" width="56" height="34" rx="6" fill="#B9D3EA" />
                <rect x="90" y="175" width="140" height="22" rx="6" fill={YELLOW} />
                <text x="98" y="191" fontSize="14" fontWeight="700" fill={NAVY} fontFamily="sans-serif">HARBOR &amp; MAIN</text>
                <circle cx="130" cy="245" r="24" fill="#1a1a1a" />
                <circle cx="270" cy="245" r="24" fill="#1a1a1a" />
                <circle cx="130" cy="245" r="10" fill="#888" />
                <circle cx="270" cy="245" r="10" fill="#888" />
                <path d="M0 270 H400" stroke="#ffffff33" strokeWidth="2" strokeDasharray="20 14" />
              </svg>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-sm font-bold tracking-[0.2em] text-black/55 uppercase">Family-run since 2009</p>
            <H2>Two brothers, four vans, one phone number.</H2>
            <p className="mt-6 text-lg leading-relaxed text-black/70">
              Mike and Danny Harbor started with one van and a promise to call people back. Fifteen years later the vans are newer, but the
              promise is the same: show up when we say, tell you the price first, and leave the house cleaner than we found it.
            </p>
          </Reveal>
        </div>
      </Section>

      {/* Area */}
      <Section id="area" className="bg-[#F3F6F9]">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <H2>On the North Shore, usually within the hour.</H2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {["Port Jefferson", "Setauket", "Stony Brook", "Mount Sinai", "Miller Place", "Rocky Point", "Sound Beach", "Wading River"].map((p) => (
                <li key={p} className="rounded-full border-2 border-[#0B1F33] bg-white px-4 py-2 font-medium">{p}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <svg viewBox="0 0 400 260" className="w-full" aria-hidden>
              <rect width="400" height="260" rx="28" fill="#E6EEF5" />
              <path d="M0 70 C80 40 120 95 190 70 S320 30 400 60 V0 H0Z" fill="#B9D3EA" />
              <path d="M0 70 C80 40 120 95 190 70 S320 30 400 60" fill="none" stroke={NAVY} strokeWidth="2" strokeDasharray="5 6" />
              {[
                [70, 120],
                [140, 150],
                [210, 115],
                [270, 160],
                [330, 125],
                [190, 200],
              ].map(([x, y], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r="16" fill={YELLOW} opacity="0.35">
                    <animate attributeName="r" values="8;22;8" dur="2.6s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
                  </circle>
                  <circle cx={x} cy={y} r="6" fill={NAVY} />
                </g>
              ))}
            </svg>
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <div className="grid gap-12 md:grid-cols-[0.7fr_1.3fr]">
          <H2>Questions people ask on the phone.</H2>
          <div>
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b-2 border-[#0B1F33]/10 py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition group-open:rotate-45" style={{ background: YELLOW }}>+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-lg text-black/70">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* Call */}
      <section className="px-4 pb-4">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[36px] px-6 py-16 text-center sm:px-10 md:py-24" style={{ background: YELLOW }}>
          <h2 className="text-5xl leading-[0.95] font-bold tracking-[-0.05em] sm:text-7xl">Something leaking right now?</h2>
          <a href={tel} className="mt-10 inline-flex items-center gap-3 rounded-2xl px-8 py-5 text-xl font-bold text-white sm:text-2xl" style={{ background: NAVY }}>
            <PhoneIcon className="h-6 w-6" /> {PHONE}
          </a>
        </div>
      </section>

      <footer style={{ background: NAVY }} className="mt-4 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-4">
          <div>
            <p className="text-xl font-bold">Harbor &amp; Main Plumbing</p>
            <p className="mt-3 text-white/70">412 Main Street, Port Jefferson, NY</p>
            <p className="mt-1 text-white/70">Suffolk Master Plumber #MP-4471</p>
          </div>
          <div>
            <p className="font-bold">Hours</p>
            <p className="mt-3 text-white/70">Office Mon–Sat 7am–7pm</p>
            <p className="text-white/70">Emergencies 24/7</p>
          </div>
          <div>
            <p className="font-bold">Services</p>
            <ul className="mt-3 space-y-1 text-white/70">
              {SERVICES.slice(0, 4).map(([t]) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold">Contact</p>
            <a href={tel} className="mt-3 block text-white/90">{PHONE}</a>
            <p className="text-white/70">hello@harborandmain.example</p>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto flex max-w-7xl justify-between px-5 py-5 text-sm text-white/55 sm:px-8">
            <span>© {new Date().getFullYear()} Harbor &amp; Main Plumbing</span>
            <MadeBy />
          </p>
        </div>
      </footer>
      <MobileBar href={tel} label={`Call ${PHONE}`} style={{ background: YELLOW, color: NAVY }} />
    </div>
  )
}

export function PlumberPoster() {
  return (
    <div className={`flex h-full flex-col overflow-hidden bg-white text-[#0B1F33] ${g}`}>
      <div className="py-1 text-center text-[8px] font-semibold" style={{ background: YELLOW }}>We pick up 24/7</div>
      <div className="flex items-center justify-between px-4 py-2.5 text-[10px] font-bold">
        <span>Harbor &amp; Main</span>
        <span className="rounded-md px-2 py-1 text-white" style={{ background: NAVY }}>Call now</span>
      </div>
      <div className="px-4">
        <p className="text-[30px] leading-[0.9] font-bold tracking-[-0.05em]">
          Water where it <span style={{ background: YELLOW }}>belongs.</span>
        </p>
      </div>
      <div className="m-3 mt-auto overflow-hidden rounded-2xl p-2" style={{ background: NAVY }}>
        <TradeArt kind="plumbing" glow="#7FD8FF" className="mx-auto h-28 w-auto" />
      </div>
    </div>
  )
}
