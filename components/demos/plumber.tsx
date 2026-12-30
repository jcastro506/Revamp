"use client"

import { useState } from "react"
import Image from "next/image"
import { Reveal } from "@/components/home/reveal"
import { MadeBy, MobileBar, PhoneIcon, telHref } from "@/components/demos/shared"

const PHONE = "(631) 555-0142"
const NAVY = "#0B1F33"
const YELLOW = "#FFD23F"
const g = "[font-family:var(--f-grotesk),sans-serif]"

const IMG = "/demos/plumber"

const TRIAGE = [
  ["Burst or leaking pipe", "Shut the main valve now, clockwise until it stops.", "Usually there within the hour", "leak"],
  ["No hot water", "Check the breaker or pilot light. Don’t keep relighting it.", "Same-day repair or replacement", "heater"],
  ["Clogged or backed-up drain", "Stop running water, and skip the chemical cleaner.", "Camera on the line the same day", "drain"],
  ["Basement taking on water", "Stay out if water is near outlets. Call us first.", "Priority dispatch, day or night", "sump"],
]

const SHOWCASE = [
  ["drain", "Camera before we dig", "You watch the inside of your own pipe on screen, so you know what’s wrong before you pay to fix it."],
  ["heater", "Installs that look right", "Level, labeled shut-offs, and copper run straight. The next person to see it will notice."],
  ["bath", "Bathrooms, start to finish", "Tile, glass, fixtures and the plumbing behind them, with one crew and one price."],
  ["sump", "Dry when the power’s out", "A new pump with battery backup, tested in front of you before we leave."],
]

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

function Triage({ tel }: { tel: string }) {
  const [i, setI] = useState(0)
  const [, todo, eta] = TRIAGE[i]
  return (
    <div className="rounded-[28px] bg-white p-5 text-[#0B1F33] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.6)] sm:p-7">
      <p className="text-xl font-bold tracking-[-0.02em]">What’s going on?</p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {TRIAGE.map(([label], n) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === n}
            onClick={() => setI(n)}
            className={`rounded-xl border-2 px-3 py-3 text-left text-sm leading-tight font-bold transition ${i === n ? "border-[#0B1F33] bg-[#FFD23F]" : "border-black/10 hover:border-black/30"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-4 rounded-2xl bg-[#F3F6F9] p-4">
        <p className="text-[11px] font-bold tracking-[0.18em] text-black/50 uppercase">Do this now</p>
        <p className="mt-1.5 min-h-[3rem] font-medium">{todo}</p>
        <p className="mt-3 flex items-center gap-2 border-t border-black/10 pt-3 text-sm font-bold">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> {eta}
        </p>
      </div>
      <a href={tel} className="mt-4 flex items-center justify-center gap-2.5 rounded-2xl py-4 text-lg font-bold text-white" style={{ background: NAVY }}>
        <PhoneIcon className="h-5 w-5" /> Call {PHONE}
      </a>
    </div>
  )
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="max-w-3xl text-5xl leading-[0.95] font-bold tracking-[-0.045em] sm:text-6xl">{children}</h2>
}

export function PlumberDemo() {
  const tel = telHref(PHONE)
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
            <a href="#work" className="hover:text-black">Our work</a>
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
      <section className="relative overflow-hidden text-white" style={{ background: NAVY }}>
        <div className="relative h-[46svh] min-h-[320px] md:absolute md:inset-0 md:h-auto">
          <Image src={`${IMG}/hero.jpg`} alt="A Harbor & Main plumber tightening a copper fitting under a kitchen sink" fill priority sizes="100vw" className="object-cover object-[76%_center] md:object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33] via-transparent to-transparent md:bg-gradient-to-r md:from-[#0B1F33] md:via-[#0B1F33]/70 md:to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 pb-32 sm:px-8 md:flex md:min-h-[640px] md:flex-col md:justify-center md:pt-20 md:pb-44 lg:min-h-[720px]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-medium backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" /> Plumbers on call now · Port Jefferson, NY
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="mt-6 text-[3.4rem] leading-[0.9] font-bold tracking-[-0.055em] sm:text-7xl lg:text-[6.6rem]">
              Water where
              <br />
              it <span style={{ color: YELLOW }}>belongs.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/80">
              Licensed plumbers for the North Shore. Upfront prices, clean boots, and most jobs fixed on the first visit.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-5 text-lg font-bold text-[#0B1F33] transition hover:-translate-y-0.5" style={{ background: YELLOW }}>
                <PhoneIcon className="h-5 w-5" /> Call {PHONE}
              </a>
              <a href="#work" className="inline-flex items-center justify-center rounded-2xl border-2 border-white/40 px-7 py-5 text-lg font-bold transition hover:bg-white hover:text-[#0B1F33]">
                See our work
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-24 grid max-w-7xl items-end gap-8 px-5 sm:px-8 md:-mt-32 lg:grid-cols-[1fr_440px]">
        <ul className="order-2 grid grid-cols-3 gap-4 pb-2 lg:order-1">
          {[["38 min", "typical arrival"], ["4.9★", "612 reviews"], ["2009", "family-run since"]].map(([n, l]) => (
            <li key={l} className="border-t-2 border-[#0B1F33] pt-3">
              <span className="block text-3xl font-bold tracking-[-0.04em] sm:text-5xl">{n}</span>
              <span className="text-sm text-black/60">{l}</span>
            </li>
          ))}
        </ul>
        <div className="order-1 lg:order-2">
          <Triage tel={tel} />
        </div>
      </div>
      <div className="h-16" />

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

      {/* Work */}
      <Section id="work">
        <Reveal>
          <H2>Work you’d be happy to show the neighbors.</H2>
        </Reveal>
        <div className="mt-14 space-y-16 md:space-y-28">
          {SHOWCASE.map(([img, t, d], i) => (
            <Reveal key={t}>
              <div className="grid items-center gap-6 md:grid-cols-2 md:gap-14">
                <div className={`relative aspect-square overflow-hidden rounded-[32px] sm:aspect-[5/4] ${i % 2 ? "md:order-2" : ""}`}>
                  <Image src={`${IMG}/${img}.jpg`} alt={t} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 hover:scale-105" />
                </div>
                <div>
                  <span className="inline-block rounded-lg px-3 py-1 text-sm font-bold" style={{ background: YELLOW }}>0{i + 1}</span>
                  <h3 className="mt-5 text-4xl leading-[0.95] font-bold tracking-[-0.04em] sm:text-5xl">{t}</h3>
                  <p className="mt-4 max-w-md text-lg text-black/65">{d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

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
              <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl">
                <Image src={`${IMG}/leak.jpg`} alt="A hand closing a shut-off valve beside a burst copper pipe" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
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
            <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]">
              <Image src={`${IMG}/brothers.jpg`} alt="Mike and Danny Harbor beside their van" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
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
            <span>© {new Date().getFullYear()} Harbor &amp; Main Plumbing · Demo site · AI-generated imagery</span>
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
    <div className={`relative h-full overflow-hidden text-white ${g}`} style={{ background: NAVY }}>
      <Image src={`${IMG}/hero.jpg`} alt="" fill sizes="400px" className="object-cover object-[76%_center]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33] via-[#0B1F33]/30 to-transparent" />
      <div className="absolute inset-x-0 top-0 py-1 text-center text-[8px] font-semibold text-[#0B1F33]" style={{ background: YELLOW }}>We pick up 24/7</div>
      <div className="absolute inset-x-0 top-5 flex items-center justify-between px-4 text-[10px] font-bold">
        <span className="rounded-md bg-[#0B1F33]/80 px-2 py-1">Harbor &amp; Main</span>
        <span className="rounded-md px-2 py-1 text-[#0B1F33]" style={{ background: YELLOW }}>Call now</span>
      </div>
      <p className="absolute bottom-3 left-4 text-[30px] leading-[0.9] font-bold tracking-[-0.05em]">
        Water where it
        <br />
        <span style={{ color: YELLOW }}>belongs.</span>
      </p>
    </div>
  )
}
