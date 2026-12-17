"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Reveal } from "@/components/home/reveal"
import { MadeBy, MobileBar, telHref } from "@/components/demos/shared"

const PHONE = "(631) 555-0163"
const CREAM = "#F7F0E8"
const INK = "#2A1F1A"
const GOLD = "#B08D57"
const BLUSH = "#F2DCCF"
const serif = "[font-family:var(--f-cormorant),serif]"
const sans = "[font-family:var(--f-dm),sans-serif]"

const MENU: [string, [string, string][]][] = [
  ["Cut & style", [["Signature cut", "$65"], ["Cut for short hair", "$45"], ["Blowout", "$45"], ["Children (under 12)", "$30"], ["Bridal trial", "$120"]]],
  ["Color", [["Single process", "$85"], ["Balayage", "from $180"], ["Full highlights", "from $150"], ["Gloss", "$50"], ["Root touch-up", "$70"]]],
  ["Treatments & nails", [["Keratin smoothing", "from $250"], ["Scalp ritual", "$40"], ["Gel manicure", "$45"], ["Pedicure", "$55"], ["Nail art", "from $10"]]],
]

const SIGNATURE = [
  ["Lived-in balayage", "Hand-painted color that grows out softly. Most clients come back every four months, not four weeks.", ["#E9C1AE", "#8C5A4A"]],
  ["The bridal morning", "A trial, the day-of styling, and a calm room for you and the people you love. We come to you, or you come to us.", ["#EFD3C6", "#B78A7A"]],
  ["Keratin smoothing", "Frizz gone for three months. Formaldehyde-free, and still swingy, not flat.", ["#D9C3B0", "#7D6556"]],
] as const

const TEAM = [
  ["Isabella", "Owner · Color", "Twelve years of color, trained in London. Ask her about grey blending.", ["#E9C1AE", "#A9705C"]],
  ["Maya", "Cuts & texture", "Curly cuts, dry cuts, and the best blowout on the North Shore.", ["#D9C3B0", "#7D6556"]],
  ["Renée", "Nails", "Clean, long-wearing gel and quiet, careful nail art.", ["#EFD3C6", "#B78A7A"]],
] as const

const VISIT = [
  ["Booking", "Book online any time, or call during opening hours. New clients: please allow fifteen extra minutes."],
  ["Changes", "Need to move? Give us 24 hours and there’s no charge."],
  ["Parking", "Free two-hour parking behind the studio on Wall Street."],
]

function Arch({ from, to, className = "", children }: { from: string; to: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={`relative overflow-hidden rounded-t-full ${className}`} style={{ background: `linear-gradient(160deg, ${from}, ${to})` }}>
      <svg viewBox="0 0 200 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={i}
            d={`M${40 + i * 14} 300 C ${20 + i * 18} 210, ${110 + i * 8} 150, ${80 + i * 12} 40`}
            fill="none"
            stroke="rgba(255,245,238,0.45)"
            strokeWidth="2"
            className="salon-hair"
            style={{ animationDelay: `${i * -0.6}s` }}
          />
        ))}
      </svg>
      {children}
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
        Now booking holiday blowouts · Gift cards in the studio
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
          <div className="flex justify-end">
            <a href="#book" className="rounded-full px-5 py-2.5 text-[13px] tracking-[0.14em] text-white uppercase" style={{ background: INK }}>
              Book
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section ref={ref} className="relative mx-auto max-w-7xl overflow-hidden px-5 pt-10 pb-20 text-center sm:px-8 md:pt-16">
        <Reveal>
          <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: GOLD }}>
            Hair · Color · Nails — Huntington Village
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className={`mx-auto mt-6 max-w-4xl text-[3.6rem] leading-[0.9] sm:text-8xl lg:text-[8.5rem] ${serif}`}>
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
        <div className="mt-16 grid grid-cols-3 items-end gap-3 sm:gap-6">
          <motion.div style={{ y: left }}>
            <Arch from="#EFD3C6" to="#B78A7A" className="h-48 sm:h-80" />
          </motion.div>
          <Arch from="#E9C1AE" to="#8C5A4A" className="h-64 sm:h-[30rem]" />
          <motion.div style={{ y: right }}>
            <Arch from="#D9C3B0" to="#7D6556" className="h-56 sm:h-96" />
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
          {SIGNATURE.map(([t, d, [a, b]], i) => (
            <Reveal key={t} delay={i * 0.08}>
              <div className="group">
                <div className="relative h-72 overflow-hidden rounded-[28px] sm:h-96">
                  <div className="absolute inset-0 transition duration-700 group-hover:scale-105" style={{ background: `linear-gradient(170deg, ${a}, ${b})` }} />
                  <span className={`absolute bottom-5 left-6 text-7xl text-white/80 italic ${serif}`}>0{i + 1}</span>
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
        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          {TEAM.map(([name, role, bio, [a, b]], i) => (
            <Reveal key={name} delay={i * 0.08}>
              <Arch from={a} to={b} className="h-80 sm:h-[26rem]">
                <span className={`absolute inset-0 flex items-center justify-center text-[9rem] text-white/40 italic ${serif}`}>{name[0]}</span>
              </Arch>
              <p className={`mt-5 text-3xl ${serif}`}>{name}</p>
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
          <div className="mt-10 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[220px] md:grid-cols-4">
            {[
              ["#EADBCB", "#C9A88F", "md:row-span-2", "Four chairs, big windows"],
              ["#F2DCCF", "#D7A99A", "", "Wash station"],
              ["#D9C3B0", "#9C7E69", "", "Color bar"],
              ["#E9C1AE", "#A9705C", "md:col-span-2", "The nail corner"],
            ].map(([a, b, span, label], i) => (
              <Reveal key={label} delay={i * 0.06} className={`relative overflow-hidden rounded-[24px] ${span}`}>
                <div className="absolute inset-0" style={{ background: `linear-gradient(150deg, ${a}, ${b})` }} />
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
          <span>© {new Date().getFullYear()} Bella Studio</span>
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
      <div className="mt-auto grid grid-cols-3 items-end gap-2 px-3">
        <Arch from="#EFD3C6" to="#B78A7A" className="h-20" />
        <Arch from="#E9C1AE" to="#8C5A4A" className="h-32" />
        <Arch from="#D9C3B0" to="#7D6556" className="h-24" />
      </div>
    </div>
  )
}
