"use client"

import Image from "next/image"
import { Reveal } from "@/components/home/reveal"
import { MadeBy, MobileBar, PhoneIcon, telHref } from "@/components/demos/shared"

const PHONE = "(631) 555-0108"
const TEAL = "#0E7C6B"
const MINT = "#DDF4EC"
const SOFT = "#F6FBF9"
const INK = "#0F2A2A"
const sans = "[font-family:var(--f-dm),sans-serif]"

function ToothIcon({ className = "h-6 w-6", color = "#fff" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <path d="M50 18c-8-6-30-10-34 10-3 15 4 24 7 34 3 11 3 26 10 26 8 0 7-22 17-22s9 22 17 22c7 0 7-15 10-26 3-10 10-19 7-34-4-20-26-16-34-10Z" fill={color} />
    </svg>
  )
}

const IMG = "/demos/dentist"

const SERVICES = [
  ["Cleanings & checkups", "Gentle, thorough, and done in under an hour."],
  ["Kids’ dentistry", "First visits that make kids want to come back."],
  ["Whitening", "In-office in one visit, or custom trays to use at home."],
  ["Invisalign", "Straighter teeth with clear aligners, planned from a 3D scan."],
  ["Crowns & implants", "Natural-looking, made to last, many in a single visit."],
  ["Emergencies", "Same-day visits for pain, swelling or a broken tooth."],
]

const TECH = [
  ["Digital X-rays", "Up to 80% less radiation than film, and on the screen in seconds."],
  ["3D scans, no goop", "We scan your teeth instead of filling your mouth with impression putty."],
  ["Same-day crowns", "Designed and milled in the office while you wait. One visit, not two."],
]

const VISIT = [
  ["Book online in a minute", "Pick a time that fits. Evenings and Saturdays too."],
  ["Meet us, no rush", "A full checkup, X-rays only if you need them, and a plan in plain words."],
  ["Leave knowing the cost", "We check your insurance first, so there are no surprise bills."],
]

const PLANS = ["Delta Dental", "MetLife", "Cigna", "Aetna", "Guardian", "United Concordia", "Humana", "Ameritas"]

const DOCTORS = [
  ["Dr. Priya Nair", "DDS, general & cosmetic", "Calm hands, clear explanations, and a soft spot for nervous patients.", "nair"],
  ["Dr. Sam Okafor", "DMD, family & implants", "Father of three. Great with kids, and with grown-ups who haven’t been in a while.", "okafor"],
] as const

const FAQ = [
  ["Do you take my insurance?", "We work with most PPO plans and will check your coverage before your visit."],
  ["I haven’t been in years. Is that OK?", "Completely. No lectures. We start where you are."],
  ["Do you see children?", "Yes, from their first tooth. Families can book back-to-back."],
  ["What if I don’t have insurance?", "Our membership plan covers two cleanings, exams and X-rays for $29 a month, plus 20% off treatment."],
  ["Is there parking?", "Yes, a free lot right behind the building, with a ramp at the back door."],
]

export function DentistDemo() {
  const tel = telHref(PHONE)
  return (
    <div className={`min-h-screen bg-white pb-24 md:pb-0 ${sans}`} style={{ color: INK, "--font-display": "var(--f-dm)" } as React.CSSProperties}>
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight">
            <span className="blob flex h-10 w-10 items-center justify-center" style={{ background: TEAL }}>
              <ToothIcon />
            </span>
            Northshore Family Dental
          </a>
          <nav className="hidden gap-7 text-[15px] opacity-75 lg:flex">
            <a href="#services">Services</a>
            <a href="#visit">First visit</a>
            <a href="#insurance">Insurance</a>
            <a href="#team">Our dentists</a>
            <a href="#faq">Questions</a>
          </nav>
          <a href={tel} className="hidden rounded-full px-5 py-2.5 text-[15px] font-semibold text-white sm:inline-flex" style={{ background: TEAL }}>
            Book a visit
          </a>
        </div>
      </header>

      {/* Hero */}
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
              <p className="mt-7 max-w-md text-lg leading-relaxed opacity-75">Calm rooms, clear prices, and a team that explains everything before we start.</p>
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
            <div className="relative mx-auto aspect-square w-full max-w-[460px]">
              <div className="blob absolute inset-6 opacity-50" style={{ background: MINT, animationDelay: "-4s" }} />
              <div className="blob relative h-full w-full overflow-hidden" style={{ background: MINT }}>
                <Image src={`${IMG}/family.jpg`} alt="A mother and daughter laughing together" fill priority sizes="(min-width: 768px) 460px, 100vw" className="object-cover" />
              </div>
              <div className="absolute bottom-2 -left-2 rounded-2xl bg-white p-4 shadow-xl sm:-left-10">
                <p className="text-sm font-semibold">Open evenings</p>
                <p className="text-sm opacity-65">Mon–Thu until 7pm</p>
              </div>
              <div className="absolute top-2 -right-2 rounded-2xl bg-white p-4 shadow-xl sm:-right-8">
                <p className="text-sm font-semibold">Most PPO plans</p>
                <p className="text-sm opacity-65">checked before you come</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Office */}
      <section className="px-4 pb-4">
        <div className="relative mx-auto aspect-[4/3] max-w-7xl overflow-hidden rounded-[40px] md:aspect-[21/9]">
          <Image src={`${IMG}/office.jpg`} alt="A bright treatment room looking out on a garden" fill sizes="(min-width: 1280px) 1280px, 100vw" className="object-cover" />
          <p className="absolute bottom-4 left-4 max-w-[16rem] rounded-2xl bg-white/95 p-4 text-[15px] font-medium shadow-lg sm:bottom-8 sm:left-8">
            A garden view from the chair. Headphones and a blanket if you want them.
          </p>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-24" style={{ background: SOFT }}>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className="max-w-xl text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Everything your smile needs, in one place.</h2>
          </Reveal>
          <div className="mt-12 grid items-center gap-8 md:grid-cols-2">
            <Reveal>
              <div className="relative aspect-square overflow-hidden rounded-[32px] md:aspect-[5/4]">
                <Image src={`${IMG}/kids.jpg`} alt="A boy giving a thumbs up from the dental chair" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[center_35%]" />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Kids leave giving a thumbs up.</h3>
              <p className="mt-4 max-w-md text-lg opacity-70">We show them every tool before we use it, go at their pace, and there’s a sticker drawer at the end.</p>
            </Reveal>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 0.06}>
                <div className="h-full rounded-[28px] bg-white p-7 shadow-[0_10px_40px_-24px_rgba(14,124,107,0.5)] transition hover:-translate-y-1">
                  <span className="blob flex h-14 w-14 items-center justify-center" style={{ background: MINT, animationDelay: `${i * -1.4}s` }}>
                    <ToothIcon className="h-7 w-7" color={TEAL} />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{t}</h3>
                  <p className="mt-2 opacity-70">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Modern tools, so visits are shorter.</h2>
            <p className="mt-5 max-w-sm text-lg opacity-70">Less waiting, less discomfort, fewer return trips.</p>
            <div className="relative mt-8 aspect-square max-w-md overflow-hidden rounded-[32px]">
              <Image src={`${IMG}/scan.jpg`} alt="A handheld 3D scanner beside a scan of a full set of teeth" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="grid gap-4">
            {TECH.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08}>
                <div className="flex items-start gap-5 rounded-[24px] border border-black/[0.06] p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-lg font-semibold text-white" style={{ background: TEAL }}>
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{t}</h3>
                    <p className="mt-1 opacity-70">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* First visit */}
      <section id="visit" className="scroll-mt-24" style={{ background: SOFT }}>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Your first visit</h2>
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {VISIT.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="relative rounded-[28px] bg-white p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-full text-lg font-semibold text-white" style={{ background: TEAL }}>
                  {i + 1}
                </span>
                <h3 className="mt-6 text-xl font-semibold">{t}</h3>
                <p className="mt-2 opacity-70">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Insurance */}
      <section id="insurance" className="mx-auto grid max-w-7xl scroll-mt-24 gap-6 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
        <Reveal>
          <div className="h-full rounded-[32px] border border-black/[0.06] p-8 sm:p-10">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Insurance we work with</h2>
            <ul className="mt-8 flex flex-wrap gap-2">
              {PLANS.map((p) => (
                <li key={p} className="rounded-full px-4 py-2 text-[15px] font-medium" style={{ background: MINT, color: TEAL }}>{p}</li>
              ))}
            </ul>
            <p className="mt-6 opacity-70">Don’t see yours? Call us. We check every plan for free before your visit.</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="relative h-full overflow-hidden rounded-[32px] p-8 text-white sm:p-10" style={{ background: TEAL }}>
            <div aria-hidden className="blob absolute -right-16 -bottom-16 h-64 w-64 bg-white/10" />
            <p className="text-sm font-semibold tracking-[0.15em] uppercase opacity-80">No insurance?</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">The Northshore membership</h2>
            <div className="mt-6 flex items-end gap-2">
              <span className="text-6xl font-semibold">$29</span>
              <span className="mb-2 opacity-80">a month</span>
            </div>
            <ul className="mt-6 space-y-2 opacity-90">
              {["Two cleanings and exams a year", "All routine X-rays", "One emergency exam", "20% off any treatment"].map((x) => (
                <li key={x}>✓ {x}</li>
              ))}
            </ul>
            <a href={tel} className="mt-8 inline-flex rounded-full bg-white px-6 py-3 font-semibold" style={{ color: TEAL }}>
              Join the plan
            </a>
          </div>
        </Reveal>
      </section>

      {/* Doctors */}
      <section id="team" className="scroll-mt-24" style={{ background: SOFT }}>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Meet your dentists</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {DOCTORS.map(([n, r, b, img], i) => (
              <Reveal key={n} delay={i * 0.08}>
                <div className="h-full overflow-hidden rounded-[32px] bg-white">
                  <div className="relative aspect-square sm:aspect-[4/3]">
                    <Image src={`${IMG}/${img}.jpg`} alt={n} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[center_20%]" />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-semibold">{n}</h3>
                    <p className="font-medium" style={{ color: TEAL }}>{r}</p>
                    <p className="mt-2 opacity-70">{b}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hours + location */}
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
        <Reveal>
          <h2 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Hours &amp; location</h2>
          <dl className="mt-8 divide-y divide-black/[0.06] border-y border-black/[0.06]">
            {[
              ["Monday–Thursday", "8am – 7pm"],
              ["Friday", "8am – 3pm"],
              ["Saturday", "9am – 2pm"],
              ["Sunday", "Closed"],
            ].map(([d, h]) => (
              <div key={d} className="flex justify-between py-4 text-lg">
                <dt>{d}</dt>
                <dd className="font-semibold">{h}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="relative h-full min-h-[280px] overflow-hidden rounded-[32px]" style={{ background: SOFT }}>
            <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
              <path d="M0 120 H400 M0 210 H400 M120 0 V300 M280 0 V300" stroke="#D6EDE6" strokeWidth="18" />
              <path d="M0 60 C120 90 260 30 400 70" stroke="#E3EEFF" strokeWidth="26" fill="none" />
              <circle cx="200" cy="160" r="40" fill={TEAL} opacity="0.15">
                <animate attributeName="r" values="20;46;20" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="200" cy="160" r="14" fill={TEAL} />
            </svg>
            <div className="absolute right-5 bottom-5 left-5 rounded-2xl bg-white p-5 shadow-lg">
              <p className="font-semibold">55 Main Street, Smithtown, NY</p>
              <p className="opacity-65">Free parking behind the building</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-5 pb-20 sm:px-8 md:pb-28">
        <h2 className="text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">Questions</h2>
        <div className="mt-8 space-y-3">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group rounded-2xl p-6" style={{ background: SOFT }}>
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
      <footer className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-4">
        <div>
          <p className="font-semibold">Northshore Family Dental</p>
          <p className="mt-2 opacity-65">55 Main Street, Smithtown, NY</p>
        </div>
        <div className="opacity-75">
          <p className="font-semibold">Call</p>
          <a href={tel} className="mt-2 block">{PHONE}</a>
        </div>
        <div className="opacity-75">
          <p className="font-semibold">Hours</p>
          <p className="mt-2">Mon–Thu 8–7 · Fri 8–3 · Sat 9–2</p>
        </div>
        <div className="opacity-75">
          <p className="font-semibold">Patients</p>
          <p className="mt-2">Forms · Insurance · Membership</p>
        </div>
        <p className="flex justify-between text-sm opacity-60 md:col-span-4">
          <span>© {new Date().getFullYear()} Northshore Family Dental · Demo site · AI-generated imagery</span>
          <MadeBy />
        </p>
      </footer>
      <MobileBar href={tel} label="Book your first visit" style={{ background: TEAL, color: "#fff" }} />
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
      <div className="blob absolute -right-6 -bottom-8 h-40 w-40 overflow-hidden">
        <Image src={`${IMG}/family.jpg`} alt="" fill sizes="200px" className="object-cover" />
      </div>
    </div>
  )
}
