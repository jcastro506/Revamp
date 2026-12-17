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
  const ember = "#0F5C4D"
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
