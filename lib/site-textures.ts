/**
 * The two websites the hero rebuilds, drawn on a canvas so the 3D scene needs
 * no image downloads. Both are fictional: "Harbor & Main Plumbing" is a sample.
 */

export const TEX_W = 1600
export const TEX_H = 1000

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

/** The same business, rebuilt the way Ryvia builds it. */
export function drawNewSite(
  ctx: CanvasRenderingContext2D,
  fonts: { serif: string; sans: string } = { serif: "'Times New Roman', serif", sans: "Helvetica, Arial, sans-serif" },
) {
  const W = TEX_W
  const H = TEX_H
  const ink = "#101012"
  const paper = "#F6F3ED"
  const ember = "#0F5C4D" // the plumber's brand green
  const { serif, sans } = fonts

  ctx.fillStyle = paper
  ctx.fillRect(0, 0, W, H)

  // Modern chrome
  ctx.fillStyle = "#E9E5DD"
  ctx.fillRect(0, 0, W, 64)
  ;["#FF5F57", "#FEBC2E", "#28C840"].forEach((c, i) => {
    ctx.fillStyle = c
    ctx.beginPath()
    ctx.arc(34 + i * 30, 32, 9, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.fillStyle = "#fff"
  roundRect(ctx, W / 2 - 300, 16, 600, 32, 16)
  ctx.fill()
  ctx.fillStyle = "#6B6B66"
  ctx.font = `18px ${sans}`
  ctx.textAlign = "center"
  ctx.fillText("harborandmain.example", W / 2, 38)
  ctx.textAlign = "left"

  // Nav
  ctx.fillStyle = ink
  ctx.font = `600 30px ${sans}`
  ctx.fillText("Harbor & Main", 80, 132)
  const markEnd = 80 + ctx.measureText("Harbor & Main").width
  ctx.fillStyle = ember
  ctx.beginPath()
  ctx.arc(markEnd + 12, 122, 6, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = "#55554F"
  ctx.font = `22px ${sans}`
  ;["Services", "Areas", "About", "Reviews"].forEach((l, i) => ctx.fillText(l, 620 + i * 150, 130))
  ctx.fillStyle = ink
  roundRect(ctx, W - 330, 96, 250, 56, 28)
  ctx.fill()
  ctx.fillStyle = "#fff"
  ctx.font = `600 21px ${sans}`
  ctx.fillText("Call (631) 555-0142", W - 302, 131)

  // Hero copy
  ctx.fillStyle = ember
  ctx.font = `600 18px ${sans}`
  ctx.fillText("LICENSED PLUMBERS  ·  NORTH SHORE", 80, 250)
  ctx.fillStyle = ink
  ctx.font = `104px ${serif}`
  ctx.fillText("On site the", 74, 360)
  ctx.font = `italic 104px ${serif}`
  ctx.fillText("same day.", 74, 460)
  ctx.fillStyle = "#55554F"
  ctx.font = `26px ${sans}`
  ctx.fillText("Leaks, water heaters and slow drains, fixed by", 80, 530)
  ctx.fillText("a crew that picks up the phone.", 80, 566)

  ctx.fillStyle = ember
  roundRect(ctx, 80, 616, 300, 72, 36)
  ctx.fill()
  ctx.fillStyle = "#fff"
  ctx.font = `600 24px ${sans}`
  ctx.fillText("Tap to call now", 140, 661)
  ctx.strokeStyle = ink
  ctx.lineWidth = 2
  roundRect(ctx, 400, 616, 240, 72, 36)
  ctx.stroke()
  ctx.fillStyle = ink
  ctx.fillText("Book a visit", 455, 661)

  // Hero visual
  const gx = 820
  const gy = 196
  const gw = 700
  const gh = 520
  roundRect(ctx, gx, gy, gw, gh, 28)
  ctx.save()
  ctx.clip()
  const g = ctx.createLinearGradient(gx, gy, gx + gw, gy + gh)
  g.addColorStop(0, "#1B2A3A")
  g.addColorStop(1, "#0D1117")
  ctx.fillStyle = g
  ctx.fillRect(gx, gy, gw, gh)
  const plumberPhoto = photos.plumber
  if (plumberPhoto) {
    // fill the panel, keeping the plumber (right side of the shot) in frame
    const pw = (gh * plumberPhoto.width) / plumberPhoto.height
    ctx.drawImage(plumberPhoto, gx + gw - pw + 40, gy, pw, gh)
  } else {
    // pipes
    ctx.strokeStyle = "#C9A27A"
    ctx.lineCap = "round"
    ctx.lineWidth = 34
    ctx.beginPath()
    ctx.moveTo(gx - 20, gy + 380)
    ctx.lineTo(gx + 300, gy + 380)
    ctx.arcTo(gx + 380, gy + 380, gx + 380, gy + 300, 80)
    ctx.lineTo(gx + 380, gy + 140)
    ctx.arcTo(gx + 380, gy + 60, gx + 460, gy + 60, 80)
    ctx.lineTo(gx + gw + 20, gy + 60)
    ctx.stroke()
    ctx.strokeStyle = "#E8C49C"
    ctx.lineWidth = 8
    ctx.stroke()
    const glow = ctx.createRadialGradient(gx + 520, gy + 330, 10, gx + 520, gy + 330, 300)
    glow.addColorStop(0, "rgba(255,90,31,0.55)")
    glow.addColorStop(1, "rgba(255,90,31,0)")
    ctx.fillStyle = glow
    ctx.fillRect(gx, gy, gw, gh)
  }
  ctx.restore()

  // Trust chips
  ctx.fillStyle = "#fff"
  roundRect(ctx, gx + 30, gy + gh - 96, 420, 66, 33)
  ctx.fill()
  ctx.fillStyle = ink
  ctx.font = `600 21px ${sans}`
  ctx.fillText("Licensed & insured  ·  Upfront pricing", gx + 58, gy + gh - 55)

  // Services strip
  const services = ["Leaks & bursts", "Water heaters", "Slow drains", "Remodels"]
  services.forEach((s, i) => {
    const x = 80 + i * 365
    ctx.fillStyle = "#fff"
    roundRect(ctx, x, 780, 340, 150, 20)
    ctx.fill()
    ctx.fillStyle = ember
    ctx.font = `600 16px ${sans}`
    ctx.fillText(`0${i + 1}`, x + 28, 822)
    ctx.fillStyle = ink
    ctx.font = `34px ${serif}`
    ctx.fillText(s, x + 28, 880)
  })
  void H
}

type Fonts = { serif: string; sans: string }

type DatedSite = {
  name: string
  tagline: string
  phone: string
  url: string
  /** Header gradient, top to bottom. */
  header: [string, string]
  nav: [string, string]
  accent: string
  /** Slideshow gradient and its overlay line. */
  banner: [string, string]
  bannerText: string
  font: string
  columns: [string, string][]
  sideTitle: string
  sideBody: string[]
  footer: string
}

/**
 * The site most local businesses still have: a 2012 template. Not ugly on
 * purpose, just dated: tiny gray text, a stock slideshow, a buried phone
 * number, and nothing built for a phone.
 */
function drawDatedSite(ctx: CanvasRenderingContext2D, site: DatedSite) {
  const W = TEX_W
  const H = TEX_H
  // 2012 browser chrome
  const bar = ctx.createLinearGradient(0, 0, 0, 84)
  bar.addColorStop(0, "#E8E8E8")
  bar.addColorStop(1, "#CFCFCF")
  ctx.fillStyle = bar
  ctx.fillRect(0, 0, W, 84)
  ctx.fillStyle = "#F4F4F4"
  ctx.beginPath()
  ctx.moveTo(20, 40)
  ctx.lineTo(36, 10)
  ctx.lineTo(330, 10)
  ctx.lineTo(346, 40)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = "#444"
  ctx.font = "17px Arial, sans-serif"
  ctx.fillText(site.name.slice(0, 26), 52, 31)
  ctx.fillStyle = "#fff"
  ctx.fillRect(110, 48, W - 220, 28)
  ctx.strokeStyle = "#A8A8A8"
  ctx.lineWidth = 1.5
  ctx.strokeRect(110, 48, W - 220, 28)
  ctx.fillStyle = "#555"
  ctx.fillText(site.url, 124, 68)

  // page background
  ctx.fillStyle = "#E9E9E6"
  ctx.fillRect(0, 84, W, H - 84)
  const px = 170
  const pw = W - 340
  ctx.fillStyle = "#FFFFFF"
  ctx.fillRect(px, 84, pw, H - 84)
  ctx.fillStyle = "rgba(0,0,0,0.08)"
  ctx.fillRect(px - 6, 84, 6, H)
  ctx.fillRect(px + pw, 84, 6, H)

  // header
  const head = ctx.createLinearGradient(0, 84, 0, 214)
  head.addColorStop(0, site.header[0])
  head.addColorStop(1, site.header[1])
  ctx.fillStyle = head
  ctx.fillRect(px, 84, pw, 130)
  ctx.fillStyle = "rgba(0,0,0,0.35)"
  ctx.font = `bold 46px ${site.font}`
  ctx.fillText(site.name, px + 32, 152)
  ctx.fillStyle = "#FFFFFF"
  ctx.fillText(site.name, px + 30, 150)
  ctx.font = `italic 19px ${site.font}`
  ctx.fillStyle = "rgba(255,255,255,0.85)"
  ctx.fillText(site.tagline, px + 32, 184)
  ctx.textAlign = "right"
  ctx.font = "15px Arial, sans-serif"
  ctx.fillStyle = "rgba(255,255,255,0.75)"
  ctx.fillText(`Call: ${site.phone}`, px + pw - 30, 120)
  ctx.textAlign = "left"

  // nav
  const nav = ctx.createLinearGradient(0, 214, 0, 258)
  nav.addColorStop(0, site.nav[0])
  nav.addColorStop(1, site.nav[1])
  ctx.fillStyle = nav
  ctx.fillRect(px, 214, pw, 44)
  ctx.font = "bold 15px Arial, sans-serif"
  ;["HOME", "ABOUT US", "SERVICES", "GALLERY", "TESTIMONIALS", "CONTACT US"].forEach((label, i) => {
    const x = px + 26 + i * 150
    if (i === 0) {
      ctx.fillStyle = "rgba(255,255,255,0.18)"
      ctx.fillRect(x - 16, 214, 96, 44)
    }
    ctx.fillStyle = "#FFFFFF"
    ctx.fillText(label, x, 242)
    ctx.fillStyle = "rgba(0,0,0,0.25)"
    ctx.fillRect(x + 128, 222, 1, 28)
  })

  // slideshow
  const sy = 278
  const sh = 300
  const slide = ctx.createLinearGradient(px + 20, sy, px + pw - 20, sy + sh)
  slide.addColorStop(0, site.banner[0])
  slide.addColorStop(1, site.banner[1])
  ctx.fillStyle = slide
  ctx.fillRect(px + 20, sy, pw - 40, sh)
  // soft "stock photo" shapes
  ctx.fillStyle = "rgba(255,255,255,0.14)"
  ctx.beginPath()
  ctx.ellipse(px + pw - 300, sy + 170, 220, 140, -0.2, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = "rgba(0,0,0,0.12)"
  ctx.beginPath()
  ctx.ellipse(px + 260, sy + 260, 260, 90, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = "rgba(0,0,0,0.45)"
  ctx.fillRect(px + 20, sy + sh - 70, pw - 40, 70)
  ctx.fillStyle = "#FFFFFF"
  ctx.font = `bold 30px ${site.font}`
  ctx.fillText(site.bannerText, px + 50, sy + sh - 26)
  ;[0, 1, 2, 3].forEach((i) => {
    ctx.fillStyle = i === 0 ? "#FFFFFF" : "rgba(255,255,255,0.45)"
    ctx.beginPath()
    ctx.arc(px + pw - 120 + i * 22, sy + sh - 35, 6, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.fillStyle = "rgba(255,255,255,0.7)"
  ctx.font = "bold 36px Arial, sans-serif"
  ctx.fillText("‹", px + 34, sy + 150)
  ctx.fillText("›", px + pw - 56, sy + 150)

  // three columns + sidebar
  const cy = 610
  const colW = 250
  site.columns.forEach(([title, body], i) => {
    const x = px + 20 + i * (colW + 22)
    ctx.fillStyle = site.accent
    ctx.font = `bold 21px ${site.font}`
    ctx.fillText(title, x, cy + 20)
    ctx.fillStyle = "#8A8A8A"
    ctx.font = "13px Arial, sans-serif"
    const words = body.split(" ")
    let line = ""
    let ly = cy + 50
    for (const word of words) {
      const test = line ? `${line} ${word}` : word
      if (ctx.measureText(test).width > colW - 10) {
        ctx.fillText(line, x, ly)
        line = word
        ly += 18
      } else line = test
    }
    ctx.fillText(line, x, ly)
    ctx.fillStyle = site.accent
    ctx.fillText("Read more »", x, ly + 28)
  })
  const sx = px + 20 + 3 * (colW + 22)
  const sw = pw - 40 - 3 * (colW + 22)
  ctx.fillStyle = "#F3F3F0"
  ctx.fillRect(sx, cy - 6, sw, 250)
  ctx.strokeStyle = "#DDDDDA"
  ctx.strokeRect(sx, cy - 6, sw, 250)
  ctx.fillStyle = site.accent
  ctx.fillRect(sx, cy - 6, sw, 38)
  ctx.fillStyle = "#FFFFFF"
  ctx.font = "bold 16px Arial, sans-serif"
  ctx.fillText(site.sideTitle, sx + 14, cy + 19)
  ctx.fillStyle = "#777"
  ctx.font = "13px Arial, sans-serif"
  site.sideBody.forEach((line, i) => ctx.fillText(line, sx + 14, cy + 62 + i * 22))

  // footer
  ctx.fillStyle = "#3A3A3A"
  ctx.fillRect(px, 900, pw, 100)
  ctx.fillStyle = "#9A9A9A"
  ctx.font = "13px Arial, sans-serif"
  ctx.fillText(site.footer, px + 30, 942)
  ctx.fillText("Home  |  About Us  |  Services  |  Contact Us  |  Sitemap", px + 30, 966)
}

export function drawOldSite(ctx: CanvasRenderingContext2D) {
  drawDatedSite(ctx, {
    name: "Harbor & Main Plumbing",
    tagline: "Serving the North Shore since 1998",
    phone: "(631) 555-0142",
    url: "http://www.harborandmain.example/index.php",
    header: ["#2B6CB0", "#1A4A80"],
    nav: ["#3B3B3B", "#1E1E1E"],
    accent: "#1F5FA8",
    banner: ["#6B8FB5", "#2E4F73"],
    bannerText: "Quality Service You Can Trust!",
    font: "Georgia, 'Times New Roman', serif",
    columns: [
      ["Residential", "We provide a full range of residential plumbing services including repairs, installations and maintenance for your home."],
      ["Commercial", "Our experienced technicians handle commercial plumbing projects of all sizes. Contact us today to learn more about our services."],
      ["Emergency", "Plumbing emergencies can happen at any time. Please call our office during business hours for emergency service."],
    ],
    sideTitle: "Contact Us Today!",
    sideBody: ["Office hours: Mon–Fri 8–4", "Phone: (631) 555-0142", "Fax: (631) 555-0143", "Email: info@harborandmain.example", "", "Print this page for", "$25 off your next visit!"],
    footer: "© 2013 Harbor & Main Plumbing. All Rights Reserved.  Powered by WordPress",
  })
}

export function drawSalonOld(ctx: CanvasRenderingContext2D) {
  drawDatedSite(ctx, {
    name: "Bella's Hair Studio",
    tagline: "A full service salon for the whole family",
    phone: "(555) 018-2231",
    url: "http://bellashairstudio.webs.com/home",
    header: ["#9B6BB5", "#6E4488"],
    nav: ["#C79BD6", "#A274B8"],
    accent: "#8A4FA3",
    banner: ["#E7B8C9", "#A9789C"],
    bannerText: "Welcome to Bella's! Walk-ins Welcome",
    font: "'Trebuchet MS', Verdana, sans-serif",
    columns: [
      ["Our Services", "Haircuts, color, highlights, perms, waxing and nails. Please see our price list page for a full list of our services and prices."],
      ["Meet the Team", "Our talented stylists have years of experience and attend classes regularly to stay up to date on the latest trends."],
      ["Specials", "Ask about our monthly specials! Follow us on Facebook for updates, specials and photos of our work."],
    ],
    sideTitle: "Hours & Appointments",
    sideBody: ["Tue–Fri 10am–7pm", "Sat 9am–4pm", "Sun–Mon Closed", "", "To book an appointment", "please call the salon.", "(555) 018-2231"],
    footer: "© 2012 Bella's Hair Studio  |  Website by Webs.com  |  Like us on Facebook!",
  })
}

export function drawRestaurantOld(ctx: CanvasRenderingContext2D) {
  drawDatedSite(ctx, {
    name: "Nonna's Italian Kitchen",
    tagline: "Authentic Italian Cuisine · Family Owned",
    phone: "(555) 017-4410",
    url: "http://www.nonnasitaliankitchen.com/home.html",
    header: ["#7A2E1F", "#4E1B12"],
    nav: ["#2F5A2C", "#1E3D1C"],
    accent: "#8B2E1E",
    banner: ["#C98B4E", "#6B3A1E"],
    bannerText: "Now Open for Lunch! Catering Available",
    font: "Georgia, 'Times New Roman', serif",
    columns: [
      ["Our Menu", "View our full menu featuring pasta, pizza, veal, chicken and seafood. Click here to download our menu (PDF 4.2MB)."],
      ["Catering", "Planning a party? We offer full and half trays for all occasions. Please call the restaurant for pricing and availability."],
      ["Gift Certificates", "Gift certificates are available in the restaurant. They make a great gift for birthdays and holidays!"],
    ],
    sideTitle: "Hours & Location",
    sideBody: ["Mon–Thu 11–9  |  Fri–Sat 11–10", "Sun 12–8", "", "123 Main Street", "Reservations for parties", "of 6 or more only.", "(555) 017-4410"],
    footer: "© 2014 Nonna's Italian Kitchen. All rights reserved.  Site designed by LocalWeb Solutions",
  })
}

function modernChrome(ctx: CanvasRenderingContext2D, url: string, bar: string, dim: string, sans: string) {
  ctx.fillStyle = bar
  ctx.fillRect(0, 0, TEX_W, 64)
  ;["#FF5F57", "#FEBC2E", "#28C840"].forEach((c, i) => {
    ctx.fillStyle = c
    ctx.beginPath()
    ctx.arc(34 + i * 30, 32, 9, 0, Math.PI * 2)
    ctx.fill()
  })
  ctx.fillStyle = dim
  roundRect(ctx, TEX_W / 2 - 300, 16, 600, 32, 16)
  ctx.fill()
  ctx.fillStyle = "#8A8A86"
  ctx.font = `18px ${sans}`
  ctx.textAlign = "center"
  ctx.fillText(url, TEX_W / 2, 38)
  ctx.textAlign = "left"
}

export function drawSalonNew(ctx: CanvasRenderingContext2D, fonts: Fonts) {
  const W = TEX_W
  const { serif, sans } = fonts
  const ink = "#1E1A18"
  ctx.fillStyle = "#F7EFE8"
  ctx.fillRect(0, 0, W, TEX_H)
  modernChrome(ctx, "bellastudio.com", "#EDE3DA", "#FFFFFF", sans)
  ctx.fillStyle = ink
  ctx.font = `italic 40px ${serif}`
  ctx.fillText("Bella Studio", 80, 140)
  ctx.font = `21px ${sans}`
  ctx.fillStyle = "#6B605A"
  ;["Services", "Stylists", "Gift cards"].forEach((l, i) => ctx.fillText(l, 700 + i * 150, 136))
  ctx.fillStyle = ink
  roundRect(ctx, W - 290, 100, 210, 56, 28)
  ctx.fill()
  ctx.fillStyle = "#fff"
  ctx.font = `600 21px ${sans}`
  ctx.fillText("Book online", W - 245, 135)

  ctx.fillStyle = "#A0645A"
  ctx.font = `600 18px ${sans}`
  ctx.fillText("HAIR · COLOR · NAILS", 80, 262)
  ctx.fillStyle = ink
  ctx.font = `112px ${serif}`
  ctx.fillText("Hair that", 72, 380)
  ctx.font = `italic 112px ${serif}`
  ctx.fillText("feels like you.", 72, 488)
  ctx.fillStyle = "#6B605A"
  ctx.font = `26px ${sans}`
  ctx.fillText("Cuts, color and nails by a small team that", 80, 560)
  ctx.fillText("remembers how you like it.", 80, 596)
  ctx.fillStyle = ink
  roundRect(ctx, 80, 640, 290, 72, 36)
  ctx.fill()
  ctx.fillStyle = "#fff"
  ctx.font = `600 24px ${sans}`
  ctx.fillText("Book a chair", 152, 685)

  // arch image
  const ax = 900
  const ay = 200
  const aw = 560
  const ah = 640
  ctx.save()
  ctx.beginPath()
  ctx.moveTo(ax, ay + ah)
  ctx.lineTo(ax, ay + aw / 2)
  ctx.arc(ax + aw / 2, ay + aw / 2, aw / 2, Math.PI, 0)
  ctx.lineTo(ax + aw, ay + ah)
  ctx.closePath()
  ctx.clip()
  const salonPhoto = photos.salon
  if (salonPhoto) {
    const pw = (ah * salonPhoto.width) / salonPhoto.height
    ctx.drawImage(salonPhoto, ax - (pw - aw) / 2, ay, pw, ah)
  } else {
    const g = ctx.createLinearGradient(ax, ay, ax + aw, ay + ah)
    g.addColorStop(0, "#E9B9A4")
    g.addColorStop(0.55, "#C47A68")
    g.addColorStop(1, "#7E4A44")
    ctx.fillStyle = g
    ctx.fillRect(ax, ay, aw, ah)
    ctx.fillStyle = "rgba(255,255,255,0.18)"
    ctx.beginPath()
    ctx.ellipse(ax + 330, ay + 300, 150, 210, -0.3, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = "rgba(255,240,230,0.55)"
    ctx.lineWidth = 6
    for (let i = 0; i < 7; i++) {
      ctx.beginPath()
      ctx.moveTo(ax + 120 + i * 40, ay + ah)
      ctx.bezierCurveTo(ax + 60 + i * 50, ay + 420, ax + 260 + i * 30, ay + 260, ax + 220 + i * 36, ay + 120)
      ctx.stroke()
    }
  }
  ctx.restore()
  ctx.fillStyle = "#fff"
  roundRect(ctx, 820, 740, 330, 70, 35)
  ctx.fill()
  ctx.fillStyle = ink
  ctx.font = `600 20px ${sans}`
  ctx.fillText("Open Tue–Sat · Walk-ins OK", 850, 783)
  ctx.font = `30px ${serif}`
  ;["Cut & style", "Color", "Nails"].forEach((s, i) => {
    ctx.fillStyle = ink
    ctx.fillText(s, 80 + i * 220, 860)
  })
}

const photos: Record<string, HTMLImageElement | undefined> = {}

const PHOTO_SOURCES = {
  plumber: "/demos/plumber/hero.jpg",
  salon: "/demos/salon/balayage.jpg",
  restaurant: "/demos/restaurant/hero.jpg",
}

/** Photos the canvases draw. Call before drawing; a failed load just leaves them out. */
export function loadSitePhotos() {
  return Promise.all(
    Object.entries(PHOTO_SOURCES).map(
      ([key, src]) =>
        new Promise<void>((resolve) => {
          const image = new Image()
          image.onload = () => {
            photos[key] = image
            resolve()
          }
          image.onerror = () => resolve()
          image.src = src
        }),
    ),
  )
}

export function drawRestaurantNew(ctx: CanvasRenderingContext2D, fonts: Fonts) {
  const W = TEX_W
  const { serif, sans } = fonts
  const cream = "#F3E9DA"
  ctx.fillStyle = "#17110D"
  ctx.fillRect(0, 0, W, TEX_H)
  modernChrome(ctx, "nonnaskitchen.com", "#221A15", "#2E2520", sans)
  ctx.fillStyle = cream
  ctx.font = `italic 42px ${serif}`
  ctx.fillText("Nonna's", 80, 142)
  ctx.font = `21px ${sans}`
  ctx.fillStyle = "rgba(243,233,218,0.7)"
  ;["Menu", "Private dining", "Hours"].forEach((l, i) => ctx.fillText(l, 660 + i * 170, 136))
  ctx.fillStyle = "#E4572E"
  roundRect(ctx, W - 300, 100, 220, 56, 28)
  ctx.fill()
  ctx.fillStyle = "#fff"
  ctx.font = `600 21px ${sans}`
  ctx.fillText("Reserve a table", W - 268, 135)

  // the dish, faded into the page on its left edge
  const restaurantPhoto = photos.restaurant
  if (restaurantPhoto) {
    const py = 182
    const ph = 580
    const pw = (ph * restaurantPhoto.width) / restaurantPhoto.height
    ctx.drawImage(restaurantPhoto, W - pw, py, pw, ph)
    const fade = ctx.createLinearGradient(W - pw, 0, W - pw + 420, 0)
    fade.addColorStop(0, "#17110D")
    fade.addColorStop(1, "rgba(23,17,13,0)")
    ctx.fillStyle = fade
    ctx.fillRect(W - pw - 2, py, 424, ph)
  }

  ctx.fillStyle = "#E4572E"
  ctx.font = `600 18px ${sans}`
  ctx.fillText("FAMILY KITCHEN · SINCE 2011", 80, 262)
  ctx.fillStyle = cream
  ctx.font = `112px ${serif}`
  ctx.fillText("Sunday sauce,", 72, 380)
  ctx.font = `italic 112px ${serif}`
  ctx.fillText("every night.", 72, 488)
  ctx.fillStyle = "rgba(243,233,218,0.72)"
  ctx.font = `26px ${sans}`
  ctx.fillText("Handmade pasta and the recipes we grew up on.", 80, 560)
  ctx.fillStyle = "#E4572E"
  roundRect(ctx, 80, 616, 290, 72, 36)
  ctx.fill()
  ctx.fillStyle = "#fff"
  ctx.font = `600 24px ${sans}`
  ctx.fillText("Reserve a table", 128, 661)
  ctx.strokeStyle = cream
  ctx.lineWidth = 2
  roundRect(ctx, 390, 616, 240, 72, 36)
  ctx.stroke()
  ctx.fillStyle = cream
  ctx.fillText("Order pickup", 438, 661)

  const dishes = ["Rigatoni alla vodka", "Chicken parm", "Tiramisu"]
  dishes.forEach((d, i) => {
    const x = 80 + i * 330
    ctx.strokeStyle = "rgba(243,233,218,0.18)"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(x, 790)
    ctx.lineTo(x + 290, 790)
    ctx.stroke()
    ctx.fillStyle = cream
    ctx.font = `32px ${serif}`
    ctx.fillText(d, x, 850)
  })
}

export const SITE_PAIRS = [
  { label: "Plumber", year: 2013, old: drawOldSite, next: drawNewSite },
  { label: "Hair salon", year: 2012, old: drawSalonOld, next: drawSalonNew },
  { label: "Restaurant", year: 2014, old: drawRestaurantOld, next: drawRestaurantNew },
] as const
