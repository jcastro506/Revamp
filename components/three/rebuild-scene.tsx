"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Sparkles } from "@react-three/drei"
import * as THREE from "three"
import type { MotionValue } from "framer-motion"
import { drawNewSite, drawOldSite, TEX_H, TEX_W } from "@/lib/site-textures"

const PANEL_W = 8
const PANEL_H = PANEL_W * (TEX_H / TEX_W)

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
  lift: number
  spin: number
  drift: number
}

function cssFont(variable: string, fallback: string) {
  if (typeof window === "undefined") return fallback
  const value = getComputedStyle(document.body).getPropertyValue(variable).trim()
  return value ? `${value}, ${fallback}` : fallback
}

function useSiteTextures() {
  const [textures, setTextures] = useState<{ old: THREE.Texture; next: THREE.Texture } | null>(null)

  useEffect(() => {
    let cancelled = false
    const make = (draw: (ctx: CanvasRenderingContext2D) => void) => {
      const canvas = document.createElement("canvas")
      canvas.width = TEX_W
      canvas.height = TEX_H
      const ctx = canvas.getContext("2d")!
      draw(ctx)
      const tex = new THREE.CanvasTexture(canvas)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 8
      return tex
    }
    document.fonts.ready.then(() => {
      if (cancelled) return
      const fonts = {
        serif: cssFont("--font-display", "'Times New Roman', serif"),
        sans: cssFont("--font-body", "Helvetica, Arial, sans-serif"),
      }
      setTextures({ old: make(drawOldSite), next: make((ctx) => drawNewSite(ctx, fonts)) })
    })
    return () => {
      cancelled = true
    }
  }, [])

  return textures
}

function makeTiles(cols: number, rows: number): Tile[] {
  const tiles: Tile[] = []
  const w = PANEL_W / cols
  const h = PANEL_H / rows
  // Seeded so the shatter is the same on every visit.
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
        lift: 1.4 + rand() * 3.2,
        spin: (rand() - 0.5) * 1.6,
        drift: 0.15 + rand() * 0.35,
      })
    }
  }
  return tiles
}

function planeFor(tile: Tile) {
  const geo = new THREE.PlaneGeometry(tile.w * 1.002, tile.h * 1.002)
  const uv = geo.attributes.uv as THREE.BufferAttribute
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i)
    const v = uv.getY(i)
    uv.setXY(i, tile.u0 + u * (tile.u1 - tile.u0), tile.v0 + v * (tile.v1 - tile.v0))
  }
  uv.needsUpdate = true
  return geo
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))

function Panel({
  progress,
  textures,
  compact,
}: {
  progress: MotionValue<number>
  textures: { old: THREE.Texture; next: THREE.Texture }
  compact: boolean
}) {
  const tiles = useMemo(() => (compact ? makeTiles(8, 5) : makeTiles(12, 8)), [compact])
  const geos = useMemo(() => tiles.map(planeFor), [tiles])
  const core = useMemo(() => new THREE.BoxGeometry(1, 1, 1), [])
  const oldMat = useMemo(() => new THREE.MeshBasicMaterial({ map: textures.old, toneMapped: false }), [textures])
  const newMat = useMemo(() => new THREE.MeshBasicMaterial({ map: textures.next, toneMapped: false }), [textures])
  const coreMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#0d0d0f", roughness: 0.18, metalness: 0.85 }), [])
  const tileRefs = useRef<(THREE.Group | null)[]>([])
  const rig = useRef<THREE.Group>(null)
  const smoothed = useRef(0)
  const { pointer, viewport } = useThree()

  useEffect(
    () => () => {
      geos.forEach((g) => g.dispose())
      oldMat.dispose()
      newMat.dispose()
    },
    [geos, oldMat, newMat],
  )

  useFrame((_, dt) => {
    const target = progress.get()
    smoothed.current = THREE.MathUtils.damp(smoothed.current, target, 6, dt)
    // The rebuild plays over the first 80% of the scroll; the rest is a hold.
    const p = clamp01(smoothed.current / 0.8)

    tiles.forEach((tile, i) => {
      const g = tileRefs.current[i]
      if (!g) return
      const t = ease(clamp01((p - tile.delay) / 0.5))
      const arc = Math.sin(t * Math.PI)
      g.position.set(tile.x * (1 + arc * tile.drift), tile.y * (1 + arc * tile.drift), arc * tile.lift)
      g.rotation.set(arc * tile.spin, t * Math.PI, arc * tile.spin * 0.5)
    })

    if (rig.current) {
      // Wide screens: the panel owns the right side. Narrow or square: it sits
      // under the copy, sized to the space left there.
      const portrait = viewport.aspect < 1.25
      const scale = portrait
        ? Math.min((viewport.width * 0.9) / PANEL_W, (viewport.height * 0.4) / PANEL_H)
        : Math.min(1.05, (viewport.width * 0.46) / PANEL_W)
      rig.current.scale.setScalar(scale)
      const settle = ease(clamp01((smoothed.current - 0.55) / 0.45))
      const rightEdge = viewport.width / 2 - viewport.width * 0.03
      const baseX = portrait ? 0 : rightEdge - (PANEL_W * scale) / 2 - THREE.MathUtils.lerp(0.2, 0, settle)
      const baseY = portrait ? -viewport.height / 2 + (PANEL_H * scale) / 2 + viewport.height * 0.11 : -0.1
      rig.current.position.x = THREE.MathUtils.damp(rig.current.position.x, baseX, 4, dt)
      rig.current.position.y = THREE.MathUtils.damp(rig.current.position.y, baseY, 4, dt)
      const tiltY = THREE.MathUtils.lerp(-0.42, -0.22, settle) + pointer.x * 0.12
      const tiltX = THREE.MathUtils.lerp(0.18, 0.08, settle) - pointer.y * 0.08
      rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, portrait ? tiltY * 0.4 : tiltY, 5, dt)
      rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, tiltX, 5, dt)
    }
  })

  return (
    <group ref={rig}>
      {tiles.map((tile, i) => (
        <group key={i} ref={(el) => void (tileRefs.current[i] = el)}>
          <mesh geometry={core} material={coreMat} scale={[tile.w * 0.99, tile.h * 0.99, 0.05]} />
          <mesh geometry={geos[i]} material={oldMat} position={[0, 0, 0.026]} />
          <mesh geometry={geos[i]} material={newMat} position={[0, 0, -0.026]} rotation={[0, Math.PI, 0]} />
        </group>
      ))}
    </group>
  )
}

export default function RebuildScene({ progress }: { progress: MotionValue<number> }) {
  const textures = useSiteTextures()
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const update = () => setCompact(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  return (
    <Canvas
      dpr={compact ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 13], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-hidden
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 8]} intensity={1.4} />
      <pointLight position={[-6, -2, 4]} intensity={24} color="#ffffff" />
      {textures ? <Panel progress={progress} textures={textures} compact={compact} /> : null}
      <Sparkles count={compact ? 30 : 70} scale={[18, 10, 6]} size={2.2} speed={0.25} opacity={0.35} color="#ffffff" />
    </Canvas>
  )
}
