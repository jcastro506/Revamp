"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Sparkles } from "@react-three/drei"
import * as THREE from "three"
import type { MotionValue } from "framer-motion"
import { loadSitePhotos, SITE_PAIRS, TEX_H, TEX_W } from "@/lib/site-textures"

const PANEL_W = 8
const PANEL_H = PANEL_W * (TEX_H / TEX_W)

// One cycle per business: show the old site, rebuild it, hold the new one,
// then wipe to the next business's old site.
const HOLD_OLD = 1.5
const BUILD = 2.6
const HOLD_NEW = 3.0
const WIPE = 0.5
const CYCLE = HOLD_OLD + BUILD + HOLD_NEW + WIPE
const NOW_YEAR = 2026

export type HeroStatus = { index: number; phase: "old" | "building" | "new"; year: number }

type Tile = {
  x: number
  y: number
  w: number
  h: number
  u0: number
  v0: number
  u1: number
  v1: number
  delay: number
  sweep: number
  lift: number
  spin: number
  drift: number
}

function cssFont(variable: string, fallback: string) {
  const value = getComputedStyle(document.body).getPropertyValue(variable).trim()
  return value ? `${value}, ${fallback}` : fallback
}

type Pair = { old: THREE.Texture; next: THREE.Texture }

function useSiteTextures() {
  const [pairs, setPairs] = useState<Pair[] | null>(null)

  useEffect(() => {
    let cancelled = false
    const made: THREE.Texture[] = []
    const make = (draw: (ctx: CanvasRenderingContext2D) => void) => {
      const canvas = document.createElement("canvas")
      canvas.width = TEX_W
      canvas.height = TEX_H
      draw(canvas.getContext("2d")!)
      const tex = new THREE.CanvasTexture(canvas)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 8
      made.push(tex)
      return tex
    }
    Promise.all([document.fonts.ready, loadSitePhotos()]).then(() => {
      if (cancelled) return
      const fonts = {
        serif: cssFont("--font-display", "'Times New Roman', serif"),
        sans: cssFont("--font-body", "Helvetica, Arial, sans-serif"),
      }
      setPairs(SITE_PAIRS.map((p) => ({ old: make(p.old), next: make((ctx) => p.next(ctx, fonts)) })))
    })
    return () => {
      cancelled = true
      made.forEach((t) => t.dispose())
    }
  }, [])

  return pairs
}

function makeTiles(cols: number, rows: number): Tile[] {
  const tiles: Tile[] = []
  const w = PANEL_W / cols
  const h = PANEL_H / rows
  let seed = 7
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const sweep = (c / (cols - 1)) * 0.65 + (r / (rows - 1)) * 0.35
      tiles.push({
        x: -PANEL_W / 2 + w * (c + 0.5),
        y: PANEL_H / 2 - h * (r + 0.5),
        w,
        h,
        u0: c / cols,
        u1: (c + 1) / cols,
        v1: 1 - r / rows,
        v0: 1 - (r + 1) / rows,
        delay: sweep * 0.42 + rand() * 0.1,
        sweep,
        lift: 1.6 + rand() * 3.4,
        spin: (rand() - 0.5) * 1.8,
        drift: 0.18 + rand() * 0.38,
      })
    }
  }
  return tiles
}

function planeFor(tile: Tile) {
  const geo = new THREE.PlaneGeometry(tile.w * 1.002, tile.h * 1.002)
  const uv = geo.attributes.uv as THREE.BufferAttribute
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, tile.u0 + uv.getX(i) * (tile.u1 - tile.u0), tile.v0 + uv.getY(i) * (tile.v1 - tile.v0))
  }
  uv.needsUpdate = true
  return geo
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))

function Panel({
  pairs,
  compact,
  leave,
  onStatus,
}: {
  pairs: Pair[]
  compact: boolean
  leave: MotionValue<number>
  onStatus: (status: HeroStatus) => void
}) {
  const tiles = useMemo(() => (compact ? makeTiles(8, 5) : makeTiles(12, 8)), [compact])
  const geos = useMemo(() => tiles.map(planeFor), [tiles])
  const core = useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])
  // One material per picture; faces switch between them rather than editing one.
  const oldMats = useMemo(() => pairs.map((p) => new THREE.MeshBasicMaterial({ map: p.old, toneMapped: false })), [pairs])
  const newMats = useMemo(() => pairs.map((p) => new THREE.MeshBasicMaterial({ map: p.next, toneMapped: false })), [pairs])
  const fronts = useRef<(THREE.Mesh | null)[]>([])
  const backs = useRef<(THREE.Mesh | null)[]>([])
  const shown = useRef({ front: 0, back: 0 })
  const coreMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#0d0d0f", roughness: 0.18, metalness: 0.85 }), [])
  const tileRefs = useRef<(THREE.Group | null)[]>([])
  const rig = useRef<THREE.Group>(null)
  const clock = useRef(0)
  const leaveSmoothed = useRef(0)
  const last = useRef<string>("")
  const { pointer, viewport } = useThree()

  useEffect(
    () => () => {
      geos.forEach((g) => g.dispose())
      oldMats.forEach((m) => m.dispose())
      newMats.forEach((m) => m.dispose())
    },
    [geos, oldMats, newMats],
  )

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.1)
    clock.current += dt
    const total = clock.current
    const index = Math.floor(total / CYCLE) % pairs.length
    const nextIndex = (index + 1) % pairs.length
    const t = total % CYCLE

    // Swap a face's picture only while that face is turned away.
    let phase: HeroStatus["phase"]
    let year: number
    let front = shown.current.front
    let back = shown.current.back
    if (t < HOLD_OLD) {
      phase = "old"
      year = SITE_PAIRS[index].year
      front = index
      back = index
    } else if (t < HOLD_OLD + BUILD) {
      phase = "building"
      const k = (t - HOLD_OLD) / BUILD
      year = Math.round(SITE_PAIRS[index].year + clamp01(k / 0.85) * (NOW_YEAR - SITE_PAIRS[index].year))
    } else if (t < HOLD_OLD + BUILD + HOLD_NEW) {
      phase = "new"
      year = NOW_YEAR
    } else {
      phase = "new"
      year = NOW_YEAR
      front = nextIndex
    }
    if (front !== shown.current.front || back !== shown.current.back) {
      shown.current = { front, back }
      fronts.current.forEach((m) => m && (m.material = oldMats[front]))
      backs.current.forEach((m) => m && (m.material = newMats[back]))
    }

    const key = `${index}:${phase}:${year}`
    if (key !== last.current) {
      last.current = key
      onStatus({ index, phase, year })
    }

    tiles.forEach((tile, i) => {
      const g = tileRefs.current[i]
      if (!g) return
      let angle = 0
      let arc = 0
      let pop = 0
      if (t >= HOLD_OLD && t < HOLD_OLD + BUILD) {
        const k = ease(clamp01(((t - HOLD_OLD) / BUILD - tile.delay) / 0.5))
        angle = k * Math.PI
        arc = Math.sin(k * Math.PI)
      } else if (t >= HOLD_OLD + BUILD && t < HOLD_OLD + BUILD + HOLD_NEW) {
        angle = Math.PI
      } else if (t >= HOLD_OLD + BUILD + HOLD_NEW) {
        // A quick cascade back to the front face, no explosion.
        const k = ease(clamp01(((t - HOLD_OLD - BUILD - HOLD_NEW) / WIPE - tile.sweep * 0.5) / 0.5))
        angle = Math.PI + k * Math.PI
        pop = Math.sin(k * Math.PI) * 0.35
      }
      g.position.set(tile.x * (1 + arc * tile.drift), tile.y * (1 + arc * tile.drift), arc * tile.lift + pop)
      g.rotation.set(arc * tile.spin, angle, arc * tile.spin * 0.5)
    })

    if (rig.current) {
      leaveSmoothed.current = THREE.MathUtils.damp(leaveSmoothed.current, leave.get(), 8, dt)
      const out = leaveSmoothed.current
      const portrait = viewport.aspect < 1.25
      const fit = portrait
        ? Math.min((viewport.width * 0.9) / PANEL_W, (viewport.height * 0.4) / PANEL_H)
        : Math.min(1.05, (viewport.width * 0.46) / PANEL_W)
      rig.current.scale.setScalar(fit * (1 - out * 0.18))
      const rightEdge = viewport.width / 2 - viewport.width * 0.03
      const baseX = portrait ? 0 : rightEdge - (PANEL_W * fit) / 2
      const baseY = portrait ? -viewport.height / 2 + (PANEL_H * fit) / 2 + viewport.height * 0.11 : -0.1
      rig.current.position.x = THREE.MathUtils.damp(rig.current.position.x, baseX, 4, dt)
      rig.current.position.y = THREE.MathUtils.damp(rig.current.position.y, baseY - out * viewport.height * 0.32, 6, dt)
      // Scrolling away tips the panel back, like setting a laptop down.
      const tiltY = -0.3 + pointer.x * 0.14 + Math.sin(total * 0.35) * 0.04
      const tiltX = 0.1 - pointer.y * 0.08 + out * 0.9
      rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, portrait ? tiltY * 0.4 : tiltY, 4, dt)
      rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, tiltX, 6, dt)
    }
  })

  return (
    <group ref={rig}>
      {tiles.map((tile, i) => (
        <group key={i} ref={(el) => void (tileRefs.current[i] = el)}>
          <mesh geometry={core} material={coreMat} scale={[tile.w * 0.99, tile.h * 0.99, 0.05]} />
          <mesh ref={(el) => void (fronts.current[i] = el)} geometry={geos[i]} material={oldMats[0]} position={[0, 0, 0.026]} />
          <mesh
            ref={(el) => void (backs.current[i] = el)}
            geometry={geos[i]}
            material={newMats[0]}
            position={[0, 0, -0.026]}
            rotation={[0, Math.PI, 0]}
          />
        </group>
      ))}
    </group>
  )
}

export default function RebuildScene({
  leave,
  onStatus,
}: {
  leave: MotionValue<number>
  onStatus: (status: HeroStatus) => void
}) {
  const pairs = useSiteTextures()
  const [compact, setCompact] = useState(false)
  const [visible, setVisible] = useState(true)
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const update = () => setCompact(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  // Stop drawing once the hero is off screen.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={compact ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 13], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        aria-hidden
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 8]} intensity={1.4} />
        <pointLight position={[-6, -2, 4]} intensity={24} color="#ffffff" />
        {pairs ? <Panel pairs={pairs} compact={compact} leave={leave} onStatus={onStatus} /> : null}
        <Sparkles count={compact ? 30 : 70} scale={[18, 10, 6]} size={2.2} speed={0.25} opacity={0.35} color="#ffffff" />
      </Canvas>
    </div>
  )
}
