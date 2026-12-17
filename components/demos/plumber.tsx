"use client"

import { Reveal } from "@/components/home/reveal"
import { TradeArt } from "@/components/preview/trade-art"
import { DemoTag, MobileBar, PhoneIcon, telHref } from "@/components/demos/shared"

const PHONE = "(631) 555-0142"
const NAVY = "#0B1F33"
const YELLOW = "#FFD23F"
const g = "[font-family:var(--f-grotesk),sans-serif]"

const SERVICES = [
  ["Leaks & burst pipes", "Found fast, fixed right, walls patched clean."],
  ["Water heaters", "Tank and tankless, repaired or replaced same day."],
  ["Drains & sewer", "Camera inspection and hydro-jetting, no guesswork."],
  ["Bathrooms & fixtures", "Faucets, toilets, showers and full remodels."],
  ["Sump pumps", "Battery backups so the basement stays dry in a storm."],
  ["Gas lines", "Licensed, pressure-tested and to code."],
]

const STEPS = [
  ["Call or text", "A real plumber answers, day or night."],
  ["Price first", "You get the price before any work starts."],
  ["Fixed today", "Most jobs finished on the first visit."],
]

export function PlumberDemo() {
  const tel = telHref(PHONE)
  return (
    <div className={`min-h-screen bg-white pb-24 text-[#0B1F33] md:pb-0 ${g}`} style={{ "--font-display": "var(--f-grotesk)" } as React.CSSProperties}>
      <div className="px-4 py-2.5 text-center text-sm font-medium text-[#0B1F33]" style={{ background: YELLOW }}>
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
          <nav className="hidden gap-8 text-[15px] font-medium text-black/70 md:flex">
            <a href="#services" className="hover:text-black">Services</a>
            <a href="#how" className="hover:text-black">How it works</a>
            <a href="#area" className="hover:text-black">Service area</a>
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
              it <span className="relative isolate inline-block">belongs.<span className="absolute -bottom-1 left-0 -z-10 h-5 w-full sm:h-7" style={{ background: YELLOW }} /></span>
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-md text-lg leading-relaxed text-black/70">
              Licensed plumbers for the North Shore. Upfront prices, clean boots, and most jobs fixed on the first visit.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href={tel} className="inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-5 text-lg font-bold text-[#0B1F33] shadow-[0_14px_40px_-12px_rgba(255,210,63,0.9)] transition hover:-translate-y-0.5" style={{ background: YELLOW }}>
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
            <TradeArt kind="plumbing" glow="#7FD8FF" className="mx-auto w-full max-w-[440px]" />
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
      <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className="max-w-2xl text-5xl leading-[0.95] font-bold tracking-[-0.04em] sm:text-6xl">Whatever’s dripping, we’ve fixed it.</h2>
        </Reveal>
        <ul className="mt-14 border-t-2 border-[#0B1F33]">
          {SERVICES.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.04} y={10}>
              <a
                href={tel}
                className="group grid grid-cols-[3rem_1fr] items-center gap-4 border-b border-black/10 px-2 py-6 transition-colors hover:bg-[#FFD23F] sm:grid-cols-[5rem_1fr_1.2fr_auto] sm:px-4"
              >
                <span className="text-sm font-bold text-black/45 group-hover:text-black">0{i + 1}</span>
                <span className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">{t}</span>
                <span className="col-start-2 text-[15px] text-black/65 group-hover:text-black sm:col-start-auto">{d}</span>
                <span className="hidden text-2xl transition group-hover:translate-x-1 sm:block">→</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section id="how" className="scroll-mt-24 bg-[#F3F6F9]">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className="text-5xl leading-[0.95] font-bold tracking-[-0.04em] sm:text-6xl">No surprises.</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {STEPS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className="h-full rounded-3xl bg-white p-8 shadow-[0_20px_60px_-30px_rgba(11,31,51,0.35)]">
                  <span className="text-7xl font-bold tracking-[-0.06em]" style={{ color: YELLOW, WebkitTextStroke: `2px ${NAVY}` }}>
                    {i + 1}
                  </span>
                  <h3 className={`mt-6 text-2xl font-bold tracking-[-0.03em] ${g}`}>{t}</h3>
                  <p className="mt-2 text-black/65">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Area */}
      <section id="area" className="mx-auto grid max-w-7xl scroll-mt-24 items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
        <Reveal>
          <h2 className="text-5xl leading-[0.95] font-bold tracking-[-0.04em] sm:text-6xl">On the North Shore, usually within the hour.</h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {["Port Jefferson", "Setauket", "Stony Brook", "Mount Sinai", "Miller Place", "Rocky Point"].map((p) => (
              <li key={p} className="rounded-full border-2 border-[#0B1F33] px-4 py-2 font-medium">{p}</li>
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
      </section>

      {/* Call */}
      <section className="px-4 pb-4">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[36px] px-6 py-16 text-center sm:px-10 md:py-24" style={{ background: YELLOW }}>
          <h2 className="text-5xl leading-[0.95] font-bold tracking-[-0.05em] sm:text-7xl">Something leaking right now?</h2>
          <a href={tel} className="mt-10 inline-flex items-center gap-3 rounded-2xl px-8 py-5 text-xl font-bold text-white sm:text-2xl" style={{ background: NAVY }}>
            <PhoneIcon className="h-6 w-6" /> {PHONE}
          </a>
        </div>
      </section>
      <footer className="mx-auto max-w-7xl px-5 py-8 text-sm text-black/55 sm:px-8">
        © {new Date().getFullYear()} Harbor &amp; Main Plumbing · A fictional business, made by Ryvia to show what we build.
      </footer>
      <DemoTag />
      <MobileBar href={tel} label={`Call ${PHONE}`} className="text-[#0B1F33]" style={{ background: YELLOW }} />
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
