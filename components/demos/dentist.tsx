"use client"

import { Reveal } from "@/components/home/reveal"
import { DemoTag, MobileBar, PhoneIcon, telHref } from "@/components/demos/shared"

const PHONE = "(631) 555-0108"
const TEAL = "#0E7C6B"
const MINT = "#DDF4EC"
const INK = "#0F2A2A"
const sans = "[font-family:var(--f-dm),sans-serif]"

const SERVICES = [
  ["Cleanings & checkups", "Gentle, thorough, and done in under an hour.", "🦷"],
  ["Kids’ dentistry", "First visits that make kids want to come back.", "🧸"],
  ["Whitening", "In-office or take-home, your choice.", "✨"],
  ["Invisalign", "Straighter teeth without metal braces.", "😁"],
  ["Crowns & implants", "Natural-looking, made to last.", "👑"],
  ["Emergencies", "Same-day visits for pain or a broken tooth.", "⚡"],
]

const VISIT = [
  ["Book online in a minute", "Pick a time that fits. Evenings and Saturdays too."],
  ["Meet us, no rush", "A full checkup, X-rays only if you need them, and a plan in plain words."],
  ["Leave knowing the cost", "We check your insurance first, so there are no surprise bills."],
]

const FAQ = [
  ["Do you take my insurance?", "We work with most PPO plans and will check your coverage before your visit."],
  ["I haven’t been in years. Is that OK?", "Completely. No lectures. We start where you are."],
  ["Do you see children?", "Yes, from their first tooth. Families can book back-to-back."],
]

export function DentistDemo() {
  const tel = telHref(PHONE)
  return (
    <div className={`min-h-screen bg-white pb-24 md:pb-0 ${sans}`} style={{ color: INK, "--font-display": "var(--f-dm)" } as React.CSSProperties}>
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
            <span className="blob flex h-10 w-10 items-center justify-center" style={{ background: TEAL }}><svg viewBox="0 0 100 100" className="h-6 w-6" aria-hidden><path d="M50 18c-8-6-30-10-34 10-3 15 4 24 7 34 3 11 3 26 10 26 8 0 7-22 17-22s9 22 17 22c7 0 7-15 10-26 3-10 10-19 7-34-4-20-26-16-34-10Z" fill="#fff" /><path d="M36 30c4-3 10-3 14 0" stroke="#BFE7DC" strokeWidth="3" fill="none" strokeLinecap="round" /></svg></span>
            Northshore Family Dental
          </a>
          <nav className="hidden gap-8 text-[15px] opacity-75 md:flex">
            <a href="#services">Services</a>
            <a href="#visit">Your first visit</a>
            <a href="#faq">Questions</a>
          </nav>
          <a href={tel} className="hidden rounded-full px-5 py-2.5 text-[15px] font-semibold text-white sm:inline-flex" style={{ background: TEAL }}>
            Book a visit
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div aria-hidden className="blob absolute -top-24 -right-24 h-[520px] w-[520px] opacity-80" style={{ background: MINT }} />
        <div aria-hidden className="blob absolute top-64 -left-32 h-72 w-72 opacity-60" style={{ background: "#E3EEFF", animationDelay: "-3s" }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pt-14 pb-20 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:pt-24 md:pb-28">
          <div>
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm" style={{ color: TEAL }}>
                <span className="h-2 w-2 rounded-full" style={{ background: TEAL }} /> Accepting new patients · Smithtown, NY
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-6 text-[3rem] leading-[1] font-semibold tracking-[-0.04em] sm:text-7xl lg:text-[5.4rem]">
                Gentle dentistry for <span style={{ color: TEAL }}>the whole family.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-7 max-w-md text-lg leading-relaxed opacity-75">
                Calm rooms, clear prices, and a team that explains everything before we start.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[17px] font-semibold text-white shadow-lg transition hover:-translate-y-0.5" style={{ background: TEAL, boxShadow: `0 16px 40px -14px ${TEAL}` }}>
                  Book your first visit
                </a>
                <a href={tel} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-[17px] font-semibold shadow-sm ring-1 ring-black/10">
                  <PhoneIcon /> {PHONE}
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="blob aspect-square" style={{ background: `linear-gradient(140deg, #7FD6C2, ${TEAL})` }} />
              <div className="absolute inset-0 flex items-center justify-center"><svg viewBox="0 0 100 100" className="h-1/2 w-1/2 drop-shadow-xl" aria-hidden><path d="M50 18c-8-6-30-10-34 10-3 15 4 24 7 34 3 11 3 26 10 26 8 0 7-22 17-22s9 22 17 22c7 0 7-15 10-26 3-10 10-19 7-34-4-20-26-16-34-10Z" fill="#fff" /><path d="M36 30c4-3 10-3 14 0" stroke="#BFE7DC" strokeWidth="3" fill="none" strokeLinecap="round" /></svg></div>
              <div className="absolute -bottom-4 -left-4 rounded-2xl bg-white p-4 shadow-xl sm:-left-10">
                <p className="text-sm font-semibold">Open evenings</p>
                <p className="text-sm opacity-65">Mon–Thu until 7pm</p>
              </div>
              <div className="absolute -top-2 -right-2 rounded-2xl bg-white p-4 shadow-xl sm:-right-8">
                <p className="text-sm font-semibold">Most PPO plans</p>
                <p className="text-sm opacity-65">checked before you come</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="scroll-mt-24" style={{ background: "#F6FBF9" }}>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className="max-w-xl text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Everything your smile needs, in one place.</h2>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(([t, d, e], i) => (
              <Reveal key={t} delay={(i % 3) * 0.06}>
                <div className="h-full rounded-[28px] bg-white p-7 shadow-[0_10px_40px_-24px_rgba(14,124,107,0.5)] transition hover:-translate-y-1">
                  <span className="blob flex h-14 w-14 items-center justify-center text-2xl" style={{ background: MINT, animationDelay: `${i * -1.4}s` }}>{e}</span>
                  <h3 className={`mt-6 text-xl font-semibold tracking-tight ${sans}`}>{t}</h3>
                  <p className="mt-2 opacity-70">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="visit" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Your first visit</h2>
        </Reveal>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {VISIT.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.08} className="relative rounded-[28px] p-8" >
              <div className="absolute inset-0 rounded-[28px]" style={{ background: i === 1 ? MINT : "#F6FBF9" }} />
              <div className="relative">
                <span className="flex h-11 w-11 items-center justify-center rounded-full text-lg font-semibold text-white" style={{ background: TEAL }}>
                  {i + 1}
                </span>
                <h3 className={`mt-6 text-xl font-semibold ${sans}`}>{t}</h3>
                <p className="mt-2 opacity-70">{d}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-5 pb-20 sm:px-8 md:pb-28">
        <h2 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Questions</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group rounded-2xl p-6" style={{ background: "#F6FBF9" }}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white transition group-open:rotate-45" style={{ color: TEAL }}>+</span>
              </summary>
              <p className="mt-3 opacity-75">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-4 pb-4">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px] px-6 py-16 text-center text-white md:py-24" style={{ background: TEAL }}>
          <div aria-hidden className="blob absolute -bottom-20 -left-20 h-72 w-72 bg-white/10" />
          <h2 className="relative text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">Ready when you are.</h2>
          <a href={tel} className="relative mt-9 inline-flex rounded-full bg-white px-8 py-4 text-[17px] font-semibold" style={{ color: TEAL }}>
            Book your first visit
          </a>
        </div>
      </section>
      <footer className="px-5 py-8 text-center text-sm opacity-60">
        © {new Date().getFullYear()} Northshore Family Dental · A fictional practice, made by Ryvia to show what we build.
      </footer>
      <DemoTag />
      <MobileBar href={tel} label="Book your first visit" className="text-white" style={{ background: TEAL }} />
    </div>
  )
}

export function DentistPoster() {
  return (
    <div className={`relative flex h-full flex-col overflow-hidden bg-white ${sans}`} style={{ color: INK }}>
      <div className="blob absolute -top-10 -right-10 h-44 w-44" style={{ background: MINT }} />
      <p className="relative px-4 pt-4 text-[11px] font-semibold">Northshore Family Dental</p>
      <p className="relative mt-4 px-4 text-[30px] leading-[1] font-semibold tracking-[-0.04em]">
        Gentle dentistry for <span style={{ color: TEAL }}>the whole family.</span>
      </p>
      <span className="relative mx-4 mt-4 w-fit rounded-full px-3 py-1.5 text-[10px] font-semibold text-white" style={{ background: TEAL }}>
        Book your first visit
      </span>
      <div className="blob absolute -right-6 -bottom-8 flex h-36 w-36 items-center justify-center text-5xl" style={{ background: `linear-gradient(140deg, #7FD6C2, ${TEAL})` }}>
        <svg viewBox="0 0 100 100" className="h-1/2 w-1/2 drop-shadow-xl" aria-hidden><path d="M50 18c-8-6-30-10-34 10-3 15 4 24 7 34 3 11 3 26 10 26 8 0 7-22 17-22s9 22 17 22c7 0 7-15 10-26 3-10 10-19 7-34-4-20-26-16-34-10Z" fill="#fff" /><path d="M36 30c4-3 10-3 14 0" stroke="#BFE7DC" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
      </div>
    </div>
  )
}
