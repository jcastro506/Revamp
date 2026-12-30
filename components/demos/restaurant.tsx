"use client"

import Image from "next/image"
import { useRef, useState, useEffect } from "react"
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Reveal } from "@/components/home/reveal"
import { MadeBy, MobileBar, telHref } from "@/components/demos/shared"

const PHONE = "(631) 555-0119"
const BG = "#15100C"
const PANEL = "#211812"
const CREAM = "#F3E9DA"
const TOMATO = "#E4572E"
const GOLD = "#F0B98A"
const serif = "[font-family:var(--f-playfair),serif]"
const sans = "[font-family:var(--f-dm),sans-serif]"
const img = (name: string) => `/demos/restaurant/${name}.jpg`

type Dish = [name: string, desc: string, price: string, tags?: string]

const MENU: Record<string, Dish[]> = {
  Antipasti: [
    ["Burrata", "heirloom tomato, basil oil, grilled sourdough", "16", "V"],
    ["Fried calamari", "lemon, cherry peppers, spicy marinara", "17"],
    ["Nonna’s meatballs", "beef & pork, ricotta, Sunday sauce", "15", "★"],
    ["Arancini", "saffron risotto, mozzarella, pea purée", "13", "V"],
    ["Carpaccio", "shaved beef, arugula, Parmigiano, capers", "18", "GF"],
    ["Eggplant rollatini", "ricotta, spinach, baked in pomodoro", "14", "V"],
  ],
  Pasta: [
    ["Rigatoni alla vodka", "tomato cream, pecorino, Calabrian chili", "24", "★"],
    ["Cacio e pepe", "tonnarelli, black pepper, Pecorino Romano", "22", "V"],
    ["Lasagna della nonna", "seven layers, six-hour ragù, béchamel", "26"],
    ["Linguine vongole", "littleneck clams, garlic, white wine, chili", "29"],
    ["Pappardelle ragù", "slow-braised short rib, Parmigiano", "28"],
    ["Gnocchi sorrentina", "potato gnocchi, tomato, baked mozzarella", "23", "V"],
  ],
  Secondi: [
    ["Chicken parm", "hand-pounded cutlet, fresh mozzarella, rigatoni", "27", "★"],
    ["Veal Marsala", "cremini mushrooms, Marsala wine sauce", "32"],
    ["Branzino", "whole roasted, lemon, capers, olive oil", "34", "GF"],
    ["Shrimp scampi", "garlic, butter, white wine, over linguine", "29"],
    ["Bistecca", "16oz ribeye, rosemary potatoes, salsa verde", "44", "GF"],
  ],
  Pizza: [
    ["Margherita", "San Marzano, fior di latte, basil", "17", "V"],
    ["Grandma pie", "thin square, garlic, plum tomato, pecorino", "19", "V"],
    ["Salsiccia", "fennel sausage, broccoli rabe, provolone", "21"],
    ["Bianca", "ricotta, mozzarella, garlic, lemon zest", "19", "V"],
  ],
  Dolci: [
    ["Tiramisu", "made every morning, ladyfingers, espresso", "11", "★"],
    ["Cannoli", "ricotta, chocolate chip, pistachio", "9"],
    ["Affogato", "vanilla gelato drowned in espresso", "8", "GF"],
    ["Torta della nonna", "lemon custard tart, pine nuts", "10"],
  ],
}

const SPECIALS = [
  ["Lobster ravioli", "Hand-folded, brown butter, sage, a squeeze of lemon.", "36", "ravioli"],
  ["Osso buco", "Veal shank braised for four hours, saffron risotto.", "42", "ossobuco"],
  ["Truffle tagliatelle", "Fresh egg pasta, black truffle, Parmigiano.", "34", "truffle"],
  ["Short rib pappardelle", "Braised overnight, shaved Parmigiano, black pepper.", "28", "ragu"],
] as const

const PHOTOS: Record<string, string> = {
  "Burrata": "burrata",
  "Nonna’s meatballs": "sauce",
  "Rigatoni alla vodka": "hero-tall",
  "Pappardelle ragù": "ragu",
  "Chicken parm": "parm",
  "Tiramisu": "tiramisu",
}

const COURSE_PHOTO: Record<string, string> = { Antipasti: "burrata", Pasta: "ragu", Secondi: "parm", Dolci: "tiramisu" }

const STEPS = [
  ["7am", "Flour and eggs", "Semolina and farm eggs, mixed into a well on the same wooden board every morning.", "rolling"],
  ["9am", "Cut by hand", "Pappardelle and tonnarelli, cut with a knife and curled into nests.", "cutting"],
  ["11am", "The pot goes on", "Tomatoes, garlic, meatballs and Rosa’s patience. It stays on for six hours.", "sauce"],
  ["5pm", "To your table", "Finished with pecorino while you watch. Then we bring the bread.", "hero-tall"],
] as const

const EVENTS = [
  ["Every Wed", "Wine Wednesday", "Half-price bottles, all night."],
  ["Every Fri", "Accordion night", "Live music from 7pm. Singing along is encouraged."],
  ["2nd Sunday", "Pasta class with Gina", "Roll, cut and eat your own pappardelle. 12 seats."],
  ["Every Sun", "Sunday supper", "Family style from 1pm. $45 a person, kids half."],
]

const ROOM = [
  ["The long table", "Seats 22 under the grapevine lights.", "table", "col-span-2 row-span-2"],
  ["The bar", "Negronis and amaro.", "bar", ""],
  ["The pasta board", "Watch it get rolled.", "rolling", ""],
  ["The garden patio", "Open May to October.", "patio", "col-span-2"],
] as const

const DAYS = ["Tonight", "Tomorrow", "Fri", "Sat", "Sun"]
const TIMES = ["5:30", "6:00", "6:45", "7:30", "8:15", "9:00"]

function Header() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])
  return (
    <header
      className="fixed inset-x-0 top-0 z-40 transition-colors duration-500"
      style={solid ? { background: `${BG}E6`, backdropFilter: "blur(18px)" } : { background: "linear-gradient(#000000b0, transparent)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#" className={`text-3xl italic ${serif}`}>Nonna’s</a>
        <nav className="hidden gap-8 text-sm lg:flex">
          {[["Menu", "#menu"], ["Specials", "#specials"], ["Wine", "#wine"], ["Events", "#events"], ["Private dining", "#private"], ["Visit", "#visit"]].map(([l, h]) => (
            <a key={l} href={h} className="opacity-85 transition hover:opacity-100">{l}</a>
          ))}
        </nav>
        <a href="#reserve" className="rounded-full px-5 py-2.5 text-sm font-medium text-white transition hover:brightness-110" style={{ background: TOMATO }}>
          Reserve
        </a>
      </div>
    </header>
  )
}

function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const rise = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 30 } as const),
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] as const },
  })
  return (
    <section ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y }}>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.14, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ scale: { duration: 7, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 1.4 } }}
        >
          <Image src={img("hero")} alt="Rigatoni in Sunday sauce, finished with pecorino" fill priority sizes="100vw" className="hidden object-cover object-[70%_50%] sm:block" />
          <Image src={img("hero-tall")} alt="Rigatoni in Sunday sauce, finished with pecorino" fill priority sizes="100vw" className="object-cover object-top sm:hidden" />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 hidden sm:block" style={{ background: `linear-gradient(90deg, ${BG}E6 0%, ${BG}8C 35%, transparent 62%)` }} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5" style={{ background: `linear-gradient(transparent, ${BG}B3 30%, ${BG}E6 65%, ${BG})` }} />
      <motion.div style={{ opacity: fade }} className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-32 sm:justify-center sm:px-8 sm:pb-10">
        <motion.p {...rise(0.2)} className="text-[10px] tracking-[0.22em] uppercase [text-shadow:0_1px_10px_#000,0_0_4px_#000] sm:text-[12px] sm:tracking-[0.3em]" style={{ color: GOLD }}>
          Family kitchen · Northport, NY · Since 2011
        </motion.p>
        <motion.h1 {...rise(0.35)} className={`mt-5 text-[3.7rem] leading-[0.9] sm:text-8xl lg:text-[8.5rem] ${serif}`}>
          Sunday sauce,<em className="block" style={{ color: GOLD }}>every night.</em>
        </motion.h1>
        <motion.p {...rise(0.55)} className="mt-6 max-w-md text-lg leading-relaxed opacity-90">
          Handmade pasta, a long table under the grapevine lights, and the recipes we grew up on.
        </motion.p>
        <motion.div {...rise(0.7)} className="mt-8 hidden gap-3 sm:flex">
          <a href="#reserve" className="rounded-full px-8 py-4 font-medium text-white transition hover:brightness-110" style={{ background: TOMATO }}>Reserve a table</a>
          <a href="#menu" className="rounded-full border px-8 py-4 font-medium backdrop-blur transition hover:bg-white/10" style={{ borderColor: `${CREAM}55` }}>See the menu</a>
        </motion.div>
      </motion.div>
    </section>
  )
}

/** The morning-to-table story: the photo holds still while the day scrolls past it. */
function Story() {
  const [step, setStep] = useState(0)
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
      <Reveal>
        <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: TOMATO }}>How dinner gets made</p>
        <h2 className={`mt-4 max-w-2xl text-5xl leading-[0.98] sm:text-7xl ${serif}`}>Every morning, <em>by hand.</em></h2>
      </Reveal>
      <div className="mt-12 md:grid md:grid-cols-2 md:gap-16">
        <div className="hidden md:block">
          <div className="sticky top-24 h-[calc(100vh-8rem)] max-h-[640px] overflow-hidden rounded-[32px]">
            {STEPS.map(([, h, , photo], i) => (
              <Image key={photo} src={img(photo)} alt={h} fill sizes="50vw" className={`object-cover transition-all duration-1000 ${i === step ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
            ))}
          </div>
        </div>
        <ol>
          {STEPS.map(([t, h, d, photo], i) => (
            <motion.li key={h} onViewportEnter={() => setStep(i)} viewport={{ margin: "-45% 0px -45% 0px" }} className="pb-14 md:flex md:min-h-[70vh] md:flex-col md:justify-center md:pb-0">
              <div className="relative mb-6 aspect-square overflow-hidden rounded-[28px] md:hidden">
                <Image src={img(photo)} alt={h} fill sizes="100vw" className="object-cover" />
              </div>
              <span className={`text-6xl italic sm:text-7xl ${serif}`} style={{ color: GOLD }}>{t}</span>
              <h3 className={`mt-3 text-4xl ${serif}`}>{h}</h3>
              <p className="mt-3 max-w-sm text-lg leading-relaxed opacity-80">{d}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Menu() {
  const [course, setCourse] = useState("Pasta")
  const [photo, setPhoto] = useState("ragu")
  return (
    <section id="menu" className="scroll-mt-16" style={{ background: PANEL }}>
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <h2 className={`text-6xl sm:text-8xl ${serif}`}>The <em>menu</em></h2>
          <p className="mt-4 text-sm opacity-75">★ Nonna’s favorite · V vegetarian · GF gluten-free on request</p>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-2" role="tablist">
          {Object.keys(MENU).map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={course === c}
              onClick={() => { setCourse(c); setPhoto(COURSE_PHOTO[c] ?? "supper") }}
              className="rounded-full px-5 py-2.5 text-sm transition"
              style={course === c ? { background: TOMATO, color: "#fff" } : { border: `1px solid ${CREAM}33` }}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <AnimatePresence mode="wait">
            <motion.ul key={course} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="space-y-1">
              {MENU[course].map(([n, d, p, tag]) => {
                const shot = PHOTOS[n]
                return (
                  <li key={n}>
                    <button
                      type="button"
                      onMouseEnter={() => shot && setPhoto(shot)}
                      onFocus={() => shot && setPhoto(shot)}
                      onClick={() => shot && setPhoto(shot)}
                      className="flex w-full items-center gap-4 rounded-2xl py-3 text-left transition lg:px-4 lg:hover:bg-white/[0.04]"
                    >
                      {shot ? (
                        <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl lg:hidden">
                          <Image src={img(shot)} alt="" fill sizes="64px" className="object-cover" />
                        </span>
                      ) : null}
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline gap-3">
                          <span className={`text-2xl ${serif}`}>{n}</span>
                          {tag ? <span className="rounded-full px-2 py-0.5 text-[11px]" style={{ background: tag === "★" ? GOLD : `${CREAM}22`, color: tag === "★" ? BG : CREAM }}>{tag}</span> : null}
                          <span className="hidden flex-1 border-b border-dotted sm:block" style={{ borderColor: `${CREAM}40` }} />
                          <span className={`ml-auto text-2xl ${serif}`} style={{ color: GOLD }}>{p}</span>
                        </span>
                        <span className="mt-1 block text-[15px] italic opacity-75">{d}</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </motion.ul>
          </AnimatePresence>
          <div className="hidden lg:block">
            <div className="sticky top-24 aspect-[4/5] overflow-hidden rounded-[32px]">
              <AnimatePresence initial={false}>
                <motion.div key={photo} className="absolute inset-0" initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                  <Image src={img(photo)} alt="" fill sizes="45vw" className="object-cover" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <p className="mt-12 text-sm opacity-65">Most pastas can be made gluten-free. Please tell your server about allergies.</p>
      </div>
    </section>
  )
}

export function RestaurantDemo() {
  const tel = telHref(PHONE)
  const [party, setParty] = useState(2)
  const [day, setDay] = useState("Tonight")
  const [time, setTime] = useState("7:30")

  return (
    <div className={`min-h-screen pb-24 md:pb-0 ${sans}`} style={{ background: BG, color: CREAM, "--font-display": "var(--f-playfair)" } as React.CSSProperties}>
      <Header />
      <Hero />

      {/* Reservation finder */}
      <div id="reserve" className="relative z-10 mx-auto -mt-16 max-w-7xl scroll-mt-28 px-5 pb-16 sm:px-8 md:pb-20">
        <div className="rounded-[28px] border border-white/10 p-5 shadow-2xl backdrop-blur-xl sm:p-7" style={{ background: `${PANEL}EB` }}>
          <div className="grid gap-6 lg:grid-cols-[auto_1fr_1.4fr_auto] lg:items-end">
            <div>
              <p className="text-[12px] tracking-[0.2em] uppercase opacity-70">Party</p>
              <div className="mt-2 flex items-center gap-3">
                <button type="button" aria-label="Fewer guests" onClick={() => setParty((p) => Math.max(1, p - 1))} className="h-11 w-11 rounded-full border border-white/20 text-lg">−</button>
                <span className={`w-10 text-center text-3xl ${serif}`}>{party}</span>
                <button type="button" aria-label="More guests" onClick={() => setParty((p) => Math.min(12, p + 1))} className="h-11 w-11 rounded-full border border-white/20 text-lg">+</button>
              </div>
            </div>
            <div>
              <p className="text-[12px] tracking-[0.2em] uppercase opacity-70">Day</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DAYS.map((d) => (
                  <button key={d} type="button" onClick={() => setDay(d)} aria-pressed={day === d} className="min-h-11 rounded-full px-4 py-2 text-sm transition" style={day === d ? { background: CREAM, color: BG } : { border: `1px solid ${CREAM}33` }}>{d}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[12px] tracking-[0.2em] uppercase opacity-70">Time</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {TIMES.map((t) => (
                  <button key={t} type="button" onClick={() => setTime(t)} aria-pressed={time === t} className="min-h-11 rounded-full px-4 py-2 text-sm tabular-nums transition" style={time === t ? { background: GOLD, color: BG } : { border: `1px solid ${CREAM}33` }}>{t}</button>
                ))}
              </div>
            </div>
            <a href={tel} className="rounded-full px-7 py-4 text-center font-medium text-white transition hover:brightness-110" style={{ background: TOMATO }}>
              Book {party} · {day} {time}
            </a>
          </div>
        </div>
      </div>

      <div className="overflow-hidden border-y border-white/[0.07] py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" aria-hidden>
        <div className={`marquee flex w-max gap-10 text-3xl whitespace-nowrap italic opacity-75 ${serif}`}>
          {[...Array(2)].flatMap(() => ["Rigatoni alla vodka", "Cacio e pepe", "Chicken parm", "Tiramisu", "Burrata", "Lasagna della nonna", "Grandma pie"]).map((d, i) => (
            <span key={i} className="flex items-center gap-10">{d} <span style={{ color: TOMATO }}>✦</span></span>
          ))}
        </div>
      </div>

      {/* Family story */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-32">
        <Reveal>
          <figure className="mx-auto max-w-[460px] -rotate-2 bg-[#F3E9DA] p-4 pb-5 shadow-[0_40px_90px_-20px_#000]">
            <div className="relative aspect-square">
              <Image src={img("rosa")} alt="Rosa stirring the sauce in her kitchen in Bari" fill sizes="(min-width: 768px) 460px, 100vw" className="object-cover" />
            </div>
            <figcaption className={`mt-4 text-center text-xl italic text-[#3A2418] ${serif}`}>Nonna Rosa, Bari, 1962</figcaption>
          </figure>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: TOMATO }}>Our story</p>
          <h2 className={`mt-5 text-5xl leading-[0.98] sm:text-7xl ${serif}`}>Three generations, <em>one sauce.</em></h2>
          <p className="mt-6 text-lg leading-relaxed opacity-85">Rosa brought the recipe from Bari and cooked it every Sunday for whoever showed up. Her granddaughter Gina opened Nonna’s so the table could finally be big enough.</p>
          <p className="mt-4 text-lg leading-relaxed opacity-85">The pasta is rolled every morning. The sauce still simmers for six hours. And there’s always room for one more.</p>
        </Reveal>
      </section>

      {/* Specials */}
      <section id="specials" className="scroll-mt-24 pb-8">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-5 sm:px-8">
          <Reveal>
            <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: TOMATO }}>Off the menu</p>
            <h2 className={`mt-4 text-5xl sm:text-7xl ${serif}`}>Tonight’s <em>specials</em></h2>
          </Reveal>
          <p className="hidden max-w-xs opacity-75 md:block">Written on the chalkboard every afternoon. When they’re gone, they’re gone.</p>
        </div>
        <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 [scrollbar-width:none] md:mx-auto md:grid md:max-w-7xl md:grid-cols-4 md:overflow-visible">
          {SPECIALS.map(([n, d, p, photo], i) => (
            <Reveal key={n} delay={i * 0.08} className="w-[78vw] shrink-0 snap-center md:w-auto">
              <article className="group relative aspect-[3/4] overflow-hidden rounded-[24px]">
                <Image src={img(photo)} alt={n} fill sizes="(min-width: 768px) 25vw, 78vw" className="object-cover transition duration-1000 group-hover:scale-110" />
                <div className="absolute inset-x-0 bottom-0 p-5 pt-24" style={{ background: "linear-gradient(transparent, #0D0906F2 55%)" }}>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className={`text-2xl leading-tight ${serif}`}>{n}</h3>
                    <span className={`text-xl ${serif}`} style={{ color: GOLD }}>{p}</span>
                  </div>
                  <p className="mt-2 text-sm opacity-85">{d}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Story />
      <Menu />

      {/* Sunday supper */}
      <section className="relative flex min-h-[90svh] items-center justify-center overflow-hidden px-5 py-24 text-center">
        <Image src={img("supper")} alt="A family passing plates at Sunday supper" fill sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0" style={{ background: "radial-gradient(60% 55% at 50% 50%, #0D0906E6, #0D090666)" }} />
        <Reveal className="relative">
          <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: GOLD }}>Every Sunday, 1–8</p>
          <h2 className={`mt-4 text-6xl leading-[0.95] sm:text-8xl ${serif}`}>Sunday <em>supper.</em></h2>
          <p className="mx-auto mt-5 max-w-lg text-lg">Family style for the whole table: antipasti, two pastas, meatballs, salad and cannoli. $45 a person, kids half.</p>
          <a href="#reserve" className="mt-8 inline-flex rounded-full px-8 py-4 font-medium text-white" style={{ background: TOMATO }}>Book Sunday supper</a>
        </Reveal>
      </section>

      {/* Wine */}
      <section id="wine" className="mx-auto grid max-w-7xl scroll-mt-24 items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:py-28">
        <Reveal>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
            <Image src={img("wine")} alt="Red wine being poured by candlelight" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
        <div>
          <Reveal>
            <p className="text-[12px] tracking-[0.3em] uppercase" style={{ color: TOMATO }}>Mostly southern Italy</p>
            <h2 className={`mt-4 text-5xl sm:text-6xl ${serif}`}>From the <em>cellar</em></h2>
          </Reveal>
          <ul className="mt-10 space-y-5">
            {[
              ["Montepulciano d’Abruzzo", "Abruzzo · red · soft and generous", "12 / 46"],
              ["Primitivo", "Puglia · red · dark fruit, Rosa’s favorite", "13 / 50"],
              ["Nero d’Avola", "Sicily · red · with the ragù", "14 / 54"],
              ["Vermentino", "Sardinia · white · crisp, with the clams", "12 / 44"],
              ["Falanghina", "Campania · white · bright, a little salty", "13 / 48"],
              ["Prosecco", "Veneto · sparkling", "11 / 42"],
            ].map(([n, d, p]) => (
              <li key={n} className="flex items-baseline gap-3">
                <span className="min-w-0">
                  <span className={`block text-2xl ${serif}`}>{n}</span>
                  <span className="text-sm italic opacity-75">{d}</span>
                </span>
                <span className="mb-2 flex-1 self-end border-b border-dotted" style={{ borderColor: `${CREAM}40` }} />
                <span className={`text-xl whitespace-nowrap ${serif}`} style={{ color: GOLD }}>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm opacity-65">Glass / bottle. Half-price bottles every Wednesday. Corkage $20.</p>
        </div>
      </section>

      {/* The room */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 md:pb-28">
        <Reveal>
          <h2 className={`text-5xl sm:text-7xl ${serif}`}>The <em>room</em></h2>
        </Reveal>
        <div className="mt-10 grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[260px] md:grid-cols-4">
          {ROOM.map(([t, d, photo, span], i) => (
            <Reveal key={t} delay={i * 0.06} className={`group relative overflow-hidden rounded-[24px] ${span}`}>
              <Image src={img(photo)} alt={t} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-1000 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 p-4 pt-16 sm:p-5 sm:pt-20" style={{ background: "linear-gradient(transparent, #0D0906E6)" }}>
                <p className={`text-xl sm:text-2xl ${serif}`}>{t}</p>
                <p className="text-sm opacity-85">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Events */}
      <section id="events" className="scroll-mt-24" style={{ background: PANEL }}>
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
          <Reveal>
            <h2 className={`text-5xl sm:text-6xl ${serif}`}>What’s <em>on</em></h2>
          </Reveal>
          <ul className="mt-10 divide-y border-y" style={{ borderColor: `${CREAM}1F` }}>
            {EVENTS.map(([when, t, d], i) => (
              <Reveal as="li" key={t} delay={i * 0.05} className="grid gap-2 py-7 sm:grid-cols-[10rem_1fr_auto] sm:items-center sm:gap-8">
                <span className="text-sm tracking-[0.15em] uppercase" style={{ color: TOMATO }}>{when}</span>
                <span>
                  <span className={`block text-3xl ${serif}`}>{t}</span>
                  <span className="opacity-80">{d}</span>
                </span>
                <a href="#reserve" className="w-fit rounded-full border px-5 py-3 text-sm" style={{ borderColor: `${CREAM}40` }}>Reserve</a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Private dining & catering */}
      <section id="private" className="mx-auto grid max-w-7xl scroll-mt-24 gap-6 px-5 py-20 sm:px-8 md:grid-cols-3 md:py-28">
        {[
          ["Private dining", "The back room seats 30 for birthdays, showers and rehearsal dinners. Set menus from $55.", "Plan an event"],
          ["Catering", "Half and full trays of everything on the menu, ready for pickup or delivered on Long Island.", "Order trays"],
          ["Gift cards", "For the person who already has everything except a reason to come in for dinner.", "Buy a gift card"],
        ].map(([t, d, c], i) => (
          <Reveal key={t} delay={i * 0.08}>
            <div className="flex h-full flex-col rounded-[28px] p-8" style={{ background: PANEL }}>
              <h3 className={`text-4xl ${serif}`}>{t}</h3>
              <p className="mt-3 flex-1 opacity-85">{d}</p>
              <a href={tel} className="mt-8 font-medium" style={{ color: GOLD }}>{c} →</a>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Visit */}
      <section id="visit" className="scroll-mt-24 px-4">
        <div className="mx-auto grid max-w-7xl gap-10 overflow-hidden rounded-[36px] p-8 sm:p-14 md:grid-cols-2" style={{ background: PANEL }}>
          <div>
            <h2 className={`text-5xl leading-[0.95] sm:text-6xl ${serif}`}>
              Pull up a <em>chair.</em>
            </h2>
            <p className="mt-5 text-lg opacity-85">140 Main Street, Northport, NY. Free parking in the village lot across the street.</p>
            <dl className="mt-8 grid grid-cols-2 gap-6 text-[15px]">
              {[
                ["Tue–Thu", "5–9:30"],
                ["Fri–Sat", "5–10:30"],
                ["Sunday", "1–8, family style"],
                ["Monday", "Closed"],
              ].map(([d, h]) => (
                <div key={d} className="border-t pt-4" style={{ borderColor: `${CREAM}26` }}>
                  <dt className="opacity-70">{d}</dt>
                  <dd className={`mt-1 text-2xl ${serif}`}>{h}</dd>
                </div>
              ))}
            </dl>
            <a href={tel} className="mt-8 inline-flex rounded-full px-7 py-4 font-medium text-white" style={{ background: TOMATO }}>
              Call {PHONE}
            </a>
          </div>
          <div className="relative min-h-[300px] overflow-hidden rounded-[24px]" style={{ background: "#2A1F18" }}>
            <svg viewBox="0 0 400 320" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
              <path d="M0 40 C120 70 260 10 400 50 V0 H0Z" fill="#1E3A4A" />
              <path d="M0 150 H400 M0 240 H400 M90 0 V320 M230 0 V320 M330 0 V320" stroke="#3A2D24" strokeWidth="16" />
              <rect x="246" y="160" width="70" height="60" rx="6" fill="#3A2D24" />
              <text x="252" y="196" fontSize="11" fill={CREAM} opacity="0.6" fontFamily="sans-serif">P lot</text>
              <circle cx="180" cy="190" r="40" fill={TOMATO} opacity="0.2">
                <animate attributeName="r" values="18;44;18" dur="3s" repeatCount="indefinite" />
              </circle>
              <circle cx="180" cy="190" r="12" fill={TOMATO} />
            </svg>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8 md:py-28">
        <h2 className={`text-4xl sm:text-5xl ${serif}`}>
          The <em>Sunday letter</em>
        </h2>
        <p className="mx-auto mt-4 max-w-md opacity-85">One short email a month: new specials, event dates, and the occasional recipe from Rosa’s notebook.</p>
        <a href="mailto:hello@nonnaskitchen.example?subject=Add%20me%20to%20the%20Sunday%20letter" className="mt-8 inline-flex rounded-full border px-7 py-4 font-medium" style={{ borderColor: `${CREAM}55` }}>
          Sign me up
        </a>
      </section>

      <footer className="border-t" style={{ borderColor: `${CREAM}1A` }}>
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-4">
          <div>
            <p className={`text-4xl italic ${serif}`}>Nonna’s</p>
            <p className="mt-2 opacity-75">Family kitchen since 2011</p>
          </div>
          <div className="opacity-85">
            <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: TOMATO }}>Find us</p>
            <p className="mt-2">140 Main Street, Northport, NY</p>
          </div>
          <div className="opacity-85">
            <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: TOMATO }}>Call</p>
            <a href={tel} className="mt-2 block">{PHONE}</a>
          </div>
          <div className="opacity-85">
            <p className="text-[12px] tracking-[0.2em] uppercase" style={{ color: TOMATO }}>Follow</p>
            <p className="mt-2">@nonnaskitchen.northport</p>
          </div>
        </div>
        <p className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row justify-between px-5 pb-8 text-sm opacity-65 sm:px-8">
          <span>© {new Date().getFullYear()} Nonna’s Kitchen</span>
          <span className="flex gap-4"><span>Demo site · AI-generated imagery</span><MadeBy /></span>
        </p>
      </footer>
      <MobileBar href="#reserve" label="Reserve a table" style={{ background: TOMATO, color: "#fff" }} />
    </div>
  )
}

export function RestaurantPoster() {
  return (
    <div className={`relative flex h-full flex-col overflow-hidden ${sans}`} style={{ background: BG, color: CREAM }}>
      <Image src={img("hero-tall")} alt="" fill sizes="340px" className="object-cover object-[50%_40%]" />
      <div aria-hidden className="absolute inset-0" style={{ background: "linear-gradient(#000000a6, transparent 30%, transparent 52%, #15100CF2 82%)" }} />
      <div className="relative flex items-center justify-between px-4 py-3 text-[10px]">
        <span className={`text-lg italic [font-family:var(--f-playfair,var(--font-display)),serif]`}>Nonna’s</span>
        <span className="rounded-full px-2.5 py-1 text-white" style={{ background: TOMATO }}>Reserve</span>
      </div>
      <p className={`relative mt-auto px-4 pb-5 text-[34px] leading-[0.92] [font-family:var(--f-playfair,var(--font-display)),serif]`}>
        Sunday sauce, <em style={{ color: GOLD }}>every night.</em>
      </p>
    </div>
  )
}
