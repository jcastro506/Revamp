"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { Reveal } from "@/components/home/reveal"
import { MadeBy, MobileBar, telHref } from "@/components/demos/shared"

const PHONE = "(631) 555-0163"
const CREAM = "#F7F0E8"
const INK = "#2A1F1A"
const GOLD = "#B08D57"
const BLUSH = "#F2DCCF"
const serif = "[font-family:var(--f-cormorant),serif]"
const sans = "[font-family:var(--f-dm),sans-serif]"

const IMG = "/demos/salon"

const MENU: [string, [string, string][]][] = [
  ["Cut & style", [["Signature cut", "$65"], ["Cut for short hair", "$45"], ["Blowout", "$45"], ["Children (under 12)", "$30"], ["Bridal trial", "$120"]]],
  ["Color", [["Single process", "$85"], ["Balayage", "from $180"], ["Full highlights", "from $150"], ["Gloss", "$50"], ["Root touch-up", "$70"]]],
  ["Treatments & nails", [["Keratin smoothing", "from $250"], ["Scalp ritual", "$40"], ["Gel manicure", "$45"], ["Pedicure", "$55"], ["Nail art", "from $10"]]],
]

const SIGNATURE = [
  ["Lived-in balayage", "Hand-painted color that grows out softly. Most clients come back every four months, not four weeks.", "color"],
  ["The bridal morning", "A trial, the day-of styling, and a calm room for you and the people you love. We come to you, or you come to us.", "bridal"],
  ["Gel nails that last", "Careful prep, two weeks without a chip, and time to sit still with a coffee.", "nails"],
] as const

const TEAM = [
  ["Isabella", "Owner · Color", "Twelve years of color, trained in London. Ask her about grey blending."],
  ["Maya", "Cuts & texture", "Curly cuts, dry cuts, and the best blowout on the North Shore."],
  ["Renée", "Nails", "Clean, long-wearing gel and quiet, careful nail art."],
] as const

const VISIT = [
  ["Booking", "Book online any time, or call during opening hours. New clients: please allow fifteen extra minutes."],
  ["Changes", "Need to move? Give us 24 hours and there’s no charge."],
  ["Parking", "Free two-hour parking behind the studio on Wall Street."],
]

function Arch({ img, alt, className = "", priority }: { img: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-t-full ${className}`}>
      <Image src={`${IMG}/${img}.jpg`} alt={alt} fill priority={priority} sizes="(min-width: 640px) 33vw, 40vw" className="object-cover" />
    </div>
  )
}

export function SalonDemo() {
  const tel = telHref(PHONE)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const left = useTransform(scrollYProgress, [0, 1], [0, 80])
  const right = useTransform(scrollYProgress, [0, 1], [0, 140])
  return (
    <div className={`min-h-screen pb-24 md:pb-0 ${sans}`} style={{ background: CREAM, color: INK, "--font-display": "var(--f-cormorant)" } as React.CSSProperties}>
      <div className="py-2 text-center text-[12px] tracking-[0.2em] uppercase" style={{ background: INK, color: CREAM }}>
        New clients welcome · Gift cards in the studio
      </div>
      <header className="sticky top-0 z-40 backdrop-blur-xl" style={{ background: `${CREAM}E6` }}>
        <div className="mx-auto grid max-w-7xl grid-cols-3 items-center px-5 py-5 sm:px-8">
          <nav className="hidden gap-8 text-[13px] tracking-[0.18em] uppercase md:flex">
            <a href="#menu">Menu</a>
            <a href="#team">Stylists</a>
            <a href="#studio">Studio</a>
          </nav>
          <a href="#" className={`col-start-1 text-4xl italic md:col-start-2 md:text-center ${serif}`}>
            Bella
          </a>
          <div className="col-start-3 flex justify-end">
            <a href="#book" className="rounded-full px-5 py-2.5 text-[13px] tracking-[0.14em] text-white uppercase" style={{ background: INK }}>
              Book
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section ref={ref} className="relative mx-auto max-w-7xl overflow-hidden px-5 pt-10 pb-20 text-center sm:px-8 md:pt-10">
        <Reveal>
          <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: GOLD }}>
            Hair · Color · Nails — Huntington Village
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className={`mx-auto mt-6 max-w-4xl text-[3.6rem] leading-[0.9] sm:text-8xl lg:text-[6.8rem] ${serif}`}>
            Hair that feels
            <br />
            <em>like you.</em>
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mx-auto mt-7 max-w-md text-lg leading-relaxed opacity-75">A small studio where someone remembers how you like it, and the coffee is always on.</p>
          <a href="#book" className="mt-9 inline-flex rounded-full px-8 py-4 text-[13px] tracking-[0.16em] text-white uppercase transition hover:opacity-90" style={{ background: INK }}>
            Book a chair
          </a>
        </Reveal>
        <div className="mt-12 grid grid-cols-[1fr_1.5fr_1fr] md:mt-8 items-end gap-2 sm:gap-6">
          <motion.div style={{ y: left }}>
            <Arch img="curls" alt="Defined copper curls" className="h-48 sm:h-96" priority />
          </motion.div>
          <Arch img="balayage" alt="Long lived-in balayage waves" className="h-72 sm:h-[38rem]" priority />
          <motion.div style={{ y: right }}>
            <Arch img="bob" alt="A glossy chin-length bob" className="h-56 sm:h-[28rem]" priority />
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-8 md:py-24">
        <Reveal>
          <p className={`text-3xl leading-[1.3] sm:text-5xl ${serif}`}>
            “We don’t do <em>trends</em>. We do the version of you that you’ll still love in six weeks, when it’s grown out and it’s just
            you and a hairdryer.”
          </p>
          <p className="mt-8 text-[12px] tracking-[0.3em] uppercase" style={{ color: GOLD }}>Isabella, owner</p>
        </Reveal>
      </section>

      {/* Signature */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 md:pb-28">
        <Reveal>
          <h2 className={`text-6xl sm:text-7xl ${serif}`}>
            Signature <em>services</em>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SIGNATURE.map(([t, d, img], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <div className="group">
                <div className="relative h-80 overflow-hidden rounded-[28px] sm:h-[28rem]">
                  <Image src={`${IMG}/${img}.jpg`} alt={t} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  <span className={`absolute bottom-5 left-6 text-7xl text-white italic drop-shadow-lg ${serif}`}>0{i + 1}</span>
                </div>
                <h3 className={`mt-6 text-3xl ${serif}`}>{t}</h3>
                <p className="mt-2 opacity-75">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="scroll-mt-24 bg-white/60">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className={`text-center text-6xl sm:text-7xl ${serif}`}>
              The <em>menu</em>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-center opacity-70">Prices start with a stylist. Your exact price is confirmed at your consultation.</p>
          </Reveal>
          <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
            {MENU.map(([group, items], gi) => (
              <Reveal key={group} delay={gi * 0.08}>
                <h3 className={`text-3xl italic ${serif}`} style={{ color: GOLD }}>
                  {group}
                </h3>
                <ul className="mt-5 space-y-4">
                  {items.map(([n, p]) => (
                    <li key={n} className="flex items-baseline gap-2 text-[15px]">
                      <span>{n}</span>
                      <span className="flex-1 border-b border-dotted" style={{ borderColor: `${INK}40` }} />
                      <span className="tabular-nums">{p}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className={`text-6xl sm:text-7xl ${serif}`}>
            Your <em>stylists</em>
          </h2>
        </Reveal>
        <Reveal>
          <div className="relative mt-12 aspect-[4/3] overflow-hidden rounded-[32px] sm:aspect-video">
            <Image src={`${IMG}/team.jpg`} alt="Isabella, Maya and Renée laughing together in the studio" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {TEAM.map(([name, role, bio], i) => (
            <Reveal key={name} delay={i * 0.08}>
              <p className={`text-3xl ${serif}`}>{name}</p>
              <p className="text-[13px] tracking-[0.16em] uppercase opacity-60">{role}</p>
              <p className="mt-3 opacity-75">{bio}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Studio gallery */}
      <section id="studio" className="scroll-mt-24 px-4">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <h2 className={`px-1 text-6xl sm:text-7xl ${serif}`}>
              The <em>studio</em>
            </h2>
          </Reveal>
          <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[260px] md:grid-cols-4">
            {[
              ["studio", "col-span-2 row-span-2", "Four chairs, big windows"],
              ["color", "", "Color bar"],
              ["nails", "", "The nail corner"],
              ["bridal", "col-span-2", "Wedding mornings"],
            ].map(([img, span, label], i) => (
              <Reveal key={label} delay={i * 0.06} className={`relative overflow-hidden rounded-[24px] ${span}`}>
                <Image src={`${IMG}/${img}.jpg`} alt={label} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent to-50%" />
                <span className={`absolute bottom-4 left-5 text-2xl text-white italic ${serif}`}>{label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gift + visit */}
      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
        <Reveal>
          <div className="relative h-full overflow-hidden rounded-[32px] p-10" style={{ background: BLUSH }}>
            <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full border-[18px] border-white/50" />
            <h3 className={`relative text-5xl ${serif}`}>
              Give the <em>gift</em> of a good hair day.
            </h3>
            <p className="relative mt-4 max-w-sm opacity-75">Gift cards in any amount, by email or wrapped in the studio.</p>
            <a href={tel} className="relative mt-8 inline-flex rounded-full px-7 py-3.5 text-[13px] tracking-[0.16em] text-white uppercase" style={{ background: INK }}>
              Buy a gift card
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="h-full rounded-[32px] border p-10" style={{ borderColor: `${INK}26` }}>
            <h3 className={`text-5xl ${serif}`}>
              Before you <em>visit</em>
            </h3>
            <dl className="mt-6 space-y-5">
              {VISIT.map(([t, d]) => (
                <div key={t}>
                  <dt className="text-[13px] tracking-[0.16em] uppercase" style={{ color: GOLD }}>{t}</dt>
                  <dd className="mt-1 opacity-80">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      {/* Book */}
      <section id="book" className="scroll-mt-24 px-4 pb-4">
        <div className="mx-auto max-w-7xl rounded-[40px] px-6 py-20 text-center text-[#F7F0E8] md:py-28" style={{ background: INK }}>
          <h2 className={`text-6xl leading-[0.95] sm:text-8xl ${serif}`}>
            Come <em>sit</em> with us.
          </h2>
          <p className="mx-auto mt-6 max-w-sm opacity-75">Tue–Fri 10–7 · Sat 9–4 · Walk-ins when there’s a chair free.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={tel} className="rounded-full px-8 py-4 text-[13px] tracking-[0.16em] text-[#2A1F1A] uppercase" style={{ background: BLUSH }}>
              Book online
            </a>
            <a href={tel} className="rounded-full border border-white/30 px-8 py-4 text-[13px] tracking-[0.16em] uppercase">
              Call {PHONE}
            </a>
          </div>
        </div>
      </section>
      <footer className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-4">
        <div>
          <p className={`text-4xl italic ${serif}`}>Bella</p>
          <p className="mt-2 opacity-70">Hair · Color · Nails</p>
        </div>
        <div className="opacity-80">
          <p className="text-[13px] tracking-[0.16em] uppercase" style={{ color: GOLD }}>Visit</p>
          <p className="mt-2">27 Wall Street, Huntington, NY</p>
        </div>
        <div className="opacity-80">
          <p className="text-[13px] tracking-[0.16em] uppercase" style={{ color: GOLD }}>Hours</p>
          <p className="mt-2">Tue–Fri 10–7 · Sat 9–4</p>
        </div>
        <div className="opacity-80">
          <p className="text-[13px] tracking-[0.16em] uppercase" style={{ color: GOLD }}>Follow</p>
          <p className="mt-2">@bellastudio.huntington</p>
        </div>
        <p className="flex justify-between text-sm opacity-60 md:col-span-4">
          <span>© {new Date().getFullYear()} Bella Studio · Demo site · AI-generated imagery</span>
          <MadeBy />
        </p>
      </footer>
      <MobileBar href={tel} label="Book a chair" style={{ background: INK, color: "#fff" }} />
    </div>
  )
}

export function SalonPoster() {
  return (
    <div className={`flex h-full flex-col overflow-hidden text-center ${sans}`} style={{ background: CREAM, color: INK }}>
      <p className={`pt-4 text-2xl italic ${serif}`}>Bella</p>
      <p className={`mt-3 px-3 text-[34px] leading-[0.9] ${serif}`}>
        Hair that feels <em>like you.</em>
      </p>
      <div className="mt-auto grid grid-cols-[1fr_1.3fr_1fr] items-end gap-2 px-3">
        <Arch img="curls" alt="" className="h-24" />
        <Arch img="balayage" alt="" className="h-36" />
        <Arch img="bob" alt="" className="h-28" />
      </div>
    </div>
  )
}
