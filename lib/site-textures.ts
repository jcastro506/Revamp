/**
 * The two websites the hero rebuilds, drawn on a canvas so the 3D scene needs
 * no image downloads. Both are fictional: "Miller Plumbing" is a sample.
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

/** A 2009 small-business site: every bad habit at once. */
export function drawOldSite(ctx: CanvasRenderingContext2D) {
  const W = TEX_W
  const H = TEX_H

  // Browser chrome, Windows XP era
  const chrome = ctx.createLinearGradient(0, 0, 0, 70)
  chrome.addColorStop(0, "#3A6EA5")
  chrome.addColorStop(1, "#245EDC")
  ctx.fillStyle = chrome
  ctx.fillRect(0, 0, W, 46)
  ctx.fillStyle = "#fff"
  ctx.font = "bold 22px Tahoma, Verdana, sans-serif"
  ctx.fillText("Miller Plumbing & Heat - Home - Microsoft Internet Explorer", 20, 31)
  ctx.fillStyle = "#ECE9D8"
  ctx.fillRect(0, 46, W, 44)
  ctx.fillStyle = "#fff"
  ctx.fillRect(130, 54, W - 260, 28)
  ctx.strokeStyle = "#7F9DB9"
  ctx.strokeRect(130, 54, W - 260, 28)
  ctx.fillStyle = "#000"
  ctx.font = "18px Tahoma, sans-serif"
  ctx.fillText("http://www.millerplumbing-heat.com/index.htm", 140, 75)
  ctx.fillText("Address", 50, 75)

  // Tiled background
  ctx.fillStyle = "#B8C4C8"
  ctx.fillRect(0, 90, W, H - 90)
  ctx.fillStyle = "#AAB6BA"
  for (let y = 90; y < H; y += 24) {
    for (let x = (y / 24) % 2 === 0 ? 0 : 12; x < W; x += 24) ctx.fillRect(x, y, 12, 12)
  }

  // Banner
  ctx.fillStyle = "#000080"
  ctx.fillRect(40, 110, W - 80, 130)
  ctx.fillStyle = "#FFFF00"
  ctx.font = "bold 64px 'Times New Roman', Times, serif"
  ctx.textAlign = "center"
  ctx.fillText("MILLER PLUMBING & HEAT", W / 2, 190)
  ctx.fillStyle = "#FF6666"
  ctx.font = "italic 26px 'Times New Roman', serif"
  ctx.fillText("~*~ WELCOME TO OUR WEBSITE ~*~", W / 2, 226)
  ctx.textAlign = "left"

  // Left nav
  ctx.fillStyle = "#E0E0E0"
  ctx.fillRect(40, 260, 250, 520)
  ctx.strokeStyle = "#808080"
  ctx.lineWidth = 3
  ctx.strokeRect(40, 260, 250, 520)
  const links = ["Home", "About Us", "Coupons!!", "Links", "Guestbook", "Contact"]
  ctx.font = "26px 'Times New Roman', serif"
  links.forEach((label, i) => {
    const y = 315 + i * 70
    ctx.fillStyle = i === 2 ? "#800080" : "#0000EE"
    ctx.fillText(label, 70, y)
    ctx.fillRect(70, y + 5, ctx.measureText(label).width, 2)
  })

  // Main panel
  ctx.fillStyle = "#FFFFFF"
  ctx.fillRect(320, 260, W - 360, 520)
  ctx.strokeStyle = "#808080"
  ctx.strokeRect(320, 260, W - 360, 520)

  // Under construction stripe
  for (let x = 320; x < W - 40; x += 40) {
    ctx.fillStyle = (x / 40) % 2 === 0 ? "#FFD800" : "#111"
    ctx.beginPath()
    ctx.moveTo(x, 260)
    ctx.lineTo(x + 40, 260)
    ctx.lineTo(x + 20, 296)
    ctx.lineTo(x - 20, 296)
    ctx.closePath()
    ctx.fill()
  }

  ctx.fillStyle = "#FF0000"
  ctx.font = "bold 58px 'Comic Sans MS', 'Comic Sans', cursive"
  ctx.fillText("CLICK HERE!!!", 380, 380)
  ctx.fillStyle = "#000"
  ctx.font = "30px 'Comic Sans MS', cursive"
  ctx.fillText("We do all kinds of plumbing!!!!", 380, 440)
  ctx.font = "24px 'Times New Roman', serif"
  ctx.fillText("Thank you for visiting. Please look around our pages and", 380, 492)
  ctx.fillText("call the office if you can find the number.", 380, 522)

  // Beveled button
  ctx.fillStyle = "#D4D0C8"
  ctx.fillRect(380, 560, 220, 60)
  ctx.fillStyle = "#fff"
  ctx.fillRect(380, 560, 220, 4)
  ctx.fillRect(380, 560, 4, 60)
  ctx.fillStyle = "#404040"
  ctx.fillRect(380, 616, 220, 4)
  ctx.fillRect(596, 560, 4, 60)
  ctx.fillStyle = "#000"
  ctx.font = "26px Tahoma, sans-serif"
  ctx.fillText("Enter Site >>", 412, 599)

  // Visitor counter
  ctx.fillStyle = "#000"
  ctx.fillRect(380, 660, 420, 70)
  ctx.fillStyle = "#00FF41"
  ctx.font = "bold 36px 'Courier New', monospace"
  ctx.fillText("VISITOR #000184", 400, 708)

  // Coupon burst
  ctx.save()
  ctx.translate(1290, 520)
  ctx.rotate(-0.18)
  ctx.fillStyle = "#FFFF66"
  ctx.beginPath()
  for (let i = 0; i < 28; i++) {
    const r = i % 2 === 0 ? 170 : 130
    const a = (i / 28) * Math.PI * 2
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r)
  }
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = "#CC0000"
  ctx.textAlign = "center"
  ctx.font = "bold 40px 'Times New Roman', serif"
  ctx.fillText("$10 OFF", 0, -6)
  ctx.font = "22px 'Times New Roman', serif"
  ctx.fillText("ask about our special", 0, 30)
  ctx.textAlign = "left"
  ctx.restore()

  // Footer
  ctx.fillStyle = "#333"
  ctx.font = "italic 22px 'Times New Roman', serif"
  ctx.textAlign = "center"
  ctx.fillText("Best viewed in Internet Explorer 6 at 800x600  •  Last updated 03/14/2009", W / 2, 840)
  ctx.fillStyle = "#0000EE"
  ctx.fillText("Phone number is in the Yellow Pages", W / 2, 880)
  ctx.textAlign = "left"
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
  ctx.fillText("millerplumbing.com", W / 2, 38)
  ctx.textAlign = "left"

  // Nav
  ctx.fillStyle = ink
  ctx.font = `600 30px ${sans}`
  ctx.fillText("Miller", 80, 132)
  ctx.fillStyle = ember
  ctx.beginPath()
  ctx.arc(182, 122, 6, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = "#55554F"
  ctx.font = `22px ${sans}`
  ;["Services", "Areas", "About", "Reviews"].forEach((l, i) => ctx.fillText(l, 620 + i * 150, 130))
  ctx.fillStyle = ink
  roundRect(ctx, W - 330, 96, 250, 56, 28)
  ctx.fill()
  ctx.fillStyle = "#fff"
  ctx.font = `600 21px ${sans}`
  ctx.fillText("Call (555) 014-0198", W - 302, 131)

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

function xpChrome(ctx: CanvasRenderingContext2D, title: string, url: string) {
  const W = TEX_W
  const chrome = ctx.createLinearGradient(0, 0, 0, 46)
  chrome.addColorStop(0, "#3A6EA5")
  chrome.addColorStop(1, "#245EDC")
  ctx.fillStyle = chrome
  ctx.fillRect(0, 0, W, 46)
  ctx.fillStyle = "#fff"
  ctx.font = "bold 22px Tahoma, Verdana, sans-serif"
  ctx.fillText(`${title} - Microsoft Internet Explorer`, 20, 31)
  ctx.fillStyle = "#ECE9D8"
  ctx.fillRect(0, 46, W, 44)
  ctx.fillStyle = "#fff"
  ctx.fillRect(130, 54, W - 260, 28)
  ctx.strokeStyle = "#7F9DB9"
  ctx.lineWidth = 2
  ctx.strokeRect(130, 54, W - 260, 28)
  ctx.fillStyle = "#000"
  ctx.font = "18px Tahoma, sans-serif"
  ctx.fillText("Address", 50, 75)
  ctx.fillText(url, 140, 75)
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

/** A 2008 salon site: glitter, Comic Sans and a price table in four colors. */
export function drawSalonOld(ctx: CanvasRenderingContext2D) {
  const W = TEX_W
  const H = TEX_H
  xpChrome(ctx, "~*Bella's Hair & Nails*~", "http://www.geocities.com/bellas_hair_nails/home.html")
  ctx.fillStyle = "#FF69B4"
  ctx.fillRect(0, 90, W, H - 90)
  // glitter
  let seed = 3
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
  for (let i = 0; i < 420; i++) {
    ctx.fillStyle = ["#FFFFFF", "#FFFF66", "#C0FFFF", "#FFC0FF"][i % 4]
    const x = rand() * W
    const y = 90 + rand() * (H - 90)
    const s = 2 + rand() * 4
    ctx.fillRect(x, y, s, s)
  }
  ctx.textAlign = "center"
  ctx.fillStyle = "#800080"
  ctx.font = "bold 76px 'Comic Sans MS', 'Comic Sans', cursive"
  ctx.fillText("~*~ Bella's Hair & Nails ~*~", W / 2, 200)
  ctx.fillStyle = "#FFFF00"
  ctx.font = "bold 34px 'Comic Sans MS', cursive"
  ctx.fillText("!!! NOW TAKING APPOINTMENTS !!! CALL US !!!", W / 2, 258)
  // rainbow divider
  const rb = ctx.createLinearGradient(160, 0, W - 160, 0)
  ;["#f00", "#f80", "#ff0", "#0c0", "#00f", "#80f"].forEach((c, i) => rb.addColorStop(i / 5, c))
  ctx.fillStyle = rb
  ctx.fillRect(160, 290, W - 320, 14)
  // price table
  ctx.fillStyle = "#FFFFCC"
  ctx.fillRect(240, 340, 700, 420)
  ctx.strokeStyle = "#000"
  ctx.lineWidth = 4
  ctx.strokeRect(240, 340, 700, 420)
  ctx.textAlign = "left"
  const rows: [string, string, string][] = [
    ["HAIRCUT", "$25", "#FF0000"],
    ["COLOR!!", "$60+", "#0000FF"],
    ["Highlites", "$75", "#008000"],
    ["MANI/PEDI", "$40", "#FF00FF"],
    ["Up-do's for PROM", "call", "#FF6600"],
  ]
  rows.forEach(([label, price, color], i) => {
    const y = 410 + i * 72
    ctx.fillStyle = color
    ctx.font = "bold 38px 'Times New Roman', serif"
    ctx.fillText(label, 280, y)
    ctx.fillText(price, 780, y)
    ctx.strokeStyle = "#999"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(250, y + 22)
    ctx.lineTo(930, y + 22)
    ctx.stroke()
  })
  // sidebar
  ctx.fillStyle = "#9933FF"
  ctx.fillRect(1000, 340, 360, 420)
  ctx.fillStyle = "#FFFFFF"
  ctx.font = "bold 32px 'Comic Sans MS', cursive"
  ctx.fillText("Sign our", 1050, 420)
  ctx.fillText("GUESTBOOK!!", 1050, 466)
  ctx.fillStyle = "#00FFFF"
  ctx.font = "26px 'Times New Roman', serif"
  ctx.fillText("<< Click here >>", 1050, 540)
  ctx.fillStyle = "#000"
  ctx.fillRect(1040, 600, 280, 70)
  ctx.fillStyle = "#00FF41"
  ctx.font = "bold 32px 'Courier New', monospace"
  ctx.fillText("HITS: 002211", 1056, 646)
  ctx.textAlign = "center"
  ctx.fillStyle = "#FFFFFF"
  ctx.font = "italic 26px 'Times New Roman', serif"
  ctx.fillText("This site is best viewed with Netscape Navigator 4.0", W / 2, 860)
  ctx.fillStyle = "#0000EE"
  ctx.fillText("Walk-ins welcome sometimes", W / 2, 900)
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

/** A 2007 restaurant site: checkerboard, a 4 MB PDF menu and a MIDI song. */
export function drawRestaurantOld(ctx: CanvasRenderingContext2D) {
  const W = TEX_W
  const H = TEX_H
  xpChrome(ctx, "NONNAS ITALIAN KITCHEN - WELCOME", "http://www.nonnaskitchen-ny.com/index2.html")
  for (let y = 90; y < H; y += 50) {
    for (let x = 0; x < W; x += 50) {
      ctx.fillStyle = ((x + y) / 50) % 2 === 0 ? "#CC0000" : "#FFFFFF"
      ctx.fillRect(x, y, 50, 50)
    }
  }
  ctx.fillStyle = "#FFFFCC"
  ctx.fillRect(160, 140, W - 320, 760)
  ctx.strokeStyle = "#006600"
  ctx.lineWidth = 10
  ctx.strokeRect(160, 140, W - 320, 760)
  ctx.textAlign = "center"
  ctx.fillStyle = "#663300"
  ctx.font = "bold 74px Papyrus, 'Times New Roman', serif"
  ctx.fillText("Nonna's Italian Kitchen", W / 2 + 4, 254)
  ctx.fillStyle = "#006600"
  ctx.fillText("Nonna's Italian Kitchen", W / 2, 250)
  ctx.fillStyle = "#CC0000"
  ctx.font = "italic 34px 'Times New Roman', serif"
  ctx.fillText("~ Authentic Italian Cuisine Since 1987 ~", W / 2, 310)
  ctx.fillStyle = "#0000EE"
  ctx.font = "bold 40px 'Times New Roman', serif"
  ctx.fillText("CLICK HERE FOR OUR MENU", W / 2, 400)
  ctx.fillRect(W / 2 - 280, 408, 560, 3)
  ctx.fillStyle = "#333"
  ctx.font = "24px 'Times New Roman', serif"
  ctx.fillText("(PDF, 4.2 MB, requires Adobe Acrobat Reader)", W / 2, 446)
  ctx.textAlign = "left"
  // clipart chef
  ctx.fillStyle = "#fff"
  ctx.beginPath()
  ctx.arc(330, 600, 70, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = "#000"
  ctx.lineWidth = 4
  ctx.stroke()
  ctx.fillStyle = "#FFDAB9"
  ctx.beginPath()
  ctx.arc(330, 660, 56, 0, Math.PI * 2)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = "#000"
  ctx.font = "bold 28px 'Comic Sans MS', cursive"
  ctx.fillText("Mangia!!", 270, 770)
  // MIDI player
  ctx.fillStyle = "#C0C0C0"
  ctx.fillRect(520, 520, 760, 90)
  ctx.fillStyle = "#000"
  ctx.font = "26px Tahoma, sans-serif"
  ctx.fillText("▶  ■  ♫ Now playing: thats_amore.mid", 550, 575)
  ctx.fillStyle = "#FF0000"
  ctx.font = "bold 36px 'Comic Sans MS', cursive"
  ctx.fillText("NOW WITH ONLINE COUPONS!!!", 520, 690)
  ctx.fillStyle = "#000"
  ctx.font = "24px 'Times New Roman', serif"
  ctx.fillText("Directions: take exit 49 and look for the big sign", 520, 750)
  ctx.fillStyle = "#000"
  ctx.fillRect(520, 790, 360, 60)
  ctx.fillStyle = "#00FF41"
  ctx.font = "bold 30px 'Courier New', monospace"
  ctx.fillText("VISITORS: 004417", 536, 832)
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

  // plate
  const cx = 1130
  const cy = 500
  const glow = ctx.createRadialGradient(cx, cy, 40, cx, cy, 430)
  glow.addColorStop(0, "rgba(228,87,46,0.35)")
  glow.addColorStop(1, "rgba(228,87,46,0)")
  ctx.fillStyle = glow
  ctx.fillRect(cx - 450, cy - 450, 900, 900)
  ctx.fillStyle = "#EFE6D8"
  ctx.beginPath()
  ctx.arc(cx, cy, 270, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = "#E2D6C4"
  ctx.beginPath()
  ctx.arc(cx, cy, 200, 0, Math.PI * 2)
  ctx.fill()
  // pasta swirl
  ctx.strokeStyle = "#E8B04B"
  ctx.lineWidth = 9
  ctx.lineCap = "round"
  for (let r = 30; r < 170; r += 14) {
    ctx.beginPath()
    ctx.arc(cx + Math.sin(r) * 6, cy + Math.cos(r) * 6, r, r * 0.05, Math.PI * 1.7 + r * 0.05)
    ctx.stroke()
  }
  ctx.fillStyle = "#B8321F"
  ctx.beginPath()
  ctx.arc(cx - 20, cy - 10, 74, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = "#4E8A3E"
  ;[
    [-40, -40],
    [10, -30],
    [-10, 20],
  ].forEach(([dx, dy]) => {
    ctx.beginPath()
    ctx.ellipse(cx + dx, cy + dy, 22, 12, 0.6, 0, Math.PI * 2)
    ctx.fill()
  })

  ctx.fillStyle = "#E4572E"
  ctx.font = `600 18px ${sans}`
  ctx.fillText("FAMILY KITCHEN · SINCE 1987", 80, 262)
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
  { label: "Plumber", year: 2009, old: drawOldSite, next: drawNewSite },
  { label: "Hair salon", year: 2008, old: drawSalonOld, next: drawSalonNew },
  { label: "Restaurant", year: 2007, old: drawRestaurantOld, next: drawRestaurantNew },
] as const
