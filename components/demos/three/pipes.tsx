"use client"

import { useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Float, Lightformer } from "@react-three/drei"
import * as THREE from "three"

// Pipe runs with square bends, in world space.
const RUNS: [number, number, number][][] = [
  [[-3.2, -1.2, 0], [-0.6, -1.2, 0], [-0.6, 0.9, 0], [3.2, 0.9, 0]],
  [[-3.2, 0.3, -0.8], [0.9, 0.3, -0.8], [0.9, -1.8, -0.8]],
  [[-1.8, 2.4, 0.4], [-1.8, 0.3, 0.4], [-3.2, 0.3, 0.4]],
]

function useRun(points: [number, number, number][]) {
  return useMemo(() => {
    const path = new THREE.CurvePath<THREE.Vector3>()
    for (let i = 0; i < points.length - 1; i++) {
      path.add(new THREE.LineCurve3(new THREE.Vector3(...points[i]), new THREE.Vector3(...points[i + 1])))
    }
    return path
  }, [points])
}

function Run({ points, speed, offset }: { points: [number, number, number][]; speed: number; offset: number }) {
  const path = useRun(points)
  const tube = useMemo(() => new THREE.TubeGeometry(path as unknown as THREE.Curve<THREE.Vector3>, 160, 0.26, 24, false), [path])
  const drops = useRef<(THREE.Mesh | null)[]>([])
  const count = 14
  useFrame(({ clock }) => {
    drops.current.forEach((m, i) => {
      if (!m) return
      const t = (clock.elapsedTime * speed + offset + i / count) % 1
      m.position.copy(path.getPointAt(t))
      const s = 0.12 + 0.05 * Math.sin(clock.elapsedTime * 6 + i)
      m.scale.setScalar(s / 0.14)
    })
  })
  return (
    <group>
      <mesh geometry={tube}>
        {/* Clear glass: see-through on any background, with bright reflections. */}
        <meshPhysicalMaterial color="#cfefff" roughness={0} metalness={0} clearcoat={1} clearcoatRoughness={0} transparent opacity={0.28} depthWrite={false} envMapIntensity={2.2} side={THREE.DoubleSide} />
      </mesh>
      {Array.from({ length: count }).map((_, i) => (
        <mesh key={i} ref={(el) => void (drops.current[i] = el)}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color="#3FB6FF" emissive="#1C8FE0" emissiveIntensity={1.4} toneMapped={false} />
        </mesh>
      ))}
      {/* copper fittings at every bend and end */}
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.36, 32, 32]} />
          <meshStandardMaterial color="#D9894F" metalness={0.85} roughness={0.3} envMapIntensity={1.8} />
        </mesh>
      ))}
    </group>
  )
}

function Rig() {
  const g = useRef<THREE.Group>(null)
  useFrame(({ pointer }, dt) => {
    if (!g.current) return
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, -0.45 + pointer.x * 0.3, 4, dt)
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, 0.15 - pointer.y * 0.2, 4, dt)
  })
  return (
    <group ref={g}>
      <Float speed={1.2} floatIntensity={0.3} rotationIntensity={0.05}>
        {RUNS.map((r, i) => (
          <Run key={i} points={r} speed={0.12 + i * 0.03} offset={i * 0.3} />
        ))}
        {/* a valve wheel on the main run */}
        <group position={[-0.6, -0.1, 0.42]}>
          <mesh rotation={[0, 0, 0]}>
            <torusGeometry args={[0.42, 0.06, 16, 48]} />
            <meshStandardMaterial color="#E04A3A" metalness={0.4} roughness={0.35} />
          </mesh>
          {[0, 1, 2].map((k) => (
            <mesh key={k} rotation={[0, 0, (k * Math.PI) / 3]}>
              <boxGeometry args={[0.84, 0.06, 0.06]} />
              <meshStandardMaterial color="#E04A3A" metalness={0.4} roughness={0.35} />
            </mesh>
          ))}
        </group>
      </Float>
    </group>
  )
}

export default function PipesScene() {
  return (
    <Canvas camera={{ position: [0, 0.4, 8.2], fov: 38 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }} aria-hidden>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <pointLight position={[0, 0, 3]} intensity={10} color="#7FD8FF" />
      <Environment resolution={256}>
        <Lightformer intensity={2.5} position={[0, 4, 5]} scale={[8, 3, 1]} />
        <Lightformer intensity={1.4} color="#FFD23F" position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer intensity={1.2} color="#7FD8FF" position={[5, -1, 2]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} />
      </Environment>
      <Rig />
    </Canvas>
  )
}
