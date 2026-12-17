"use client"

import { useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Float, RoundedBox } from "@react-three/drei"
import * as THREE from "three"

const LIME = new THREE.Color("#C6FF3D")

// Traces on the board: polylines in board space (x, z).
const TRACES: [number, number][][] = [
  [[-2.6, -1.4], [-1.2, -1.4], [-0.8, -0.9]],
  [[2.6, -1.5], [1.3, -1.5], [0.85, -0.9]],
  [[-2.6, 1.3], [-1.4, 1.3], [-0.85, 0.9]],
  [[2.6, 1.4], [1.2, 1.4], [0.8, 0.9]],
  [[0, -2.0], [0, -0.95]],
  [[0, 2.0], [0, 0.95]],
  [[-2.6, 0], [-0.95, 0]],
  [[2.6, 0.1], [0.95, 0.1]],
]

function Trace({ points, offset }: { points: [number, number][]; offset: number }) {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0.13, z)), false, "catmullrom", 0),
    [points],
  )
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 40, 0.025, 6, false), [curve])
  const pulse = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * 0.6 + offset) % 1
    pulse.current?.position.copy(curve.getPointAt(t))
  })
  return (
    <group>
      <mesh geometry={tube}>
        <meshStandardMaterial color="#3d4a2a" emissive={LIME} emissiveIntensity={0.25} />
      </mesh>
      <mesh ref={pulse}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial color={LIME} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Board() {
  const group = useRef<THREE.Group>(null)
  useFrame(({ pointer }, dt) => {
    if (!group.current) return
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, 0.9 - pointer.y * 0.25, 4, dt)
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, -pointer.x * 0.25, 4, dt)
  })
  return (
    <group ref={group} rotation={[0.9, 0, 0]}>
      <RoundedBox args={[5.6, 0.2, 4.4]} radius={0.12}>
        <meshStandardMaterial color="#0d1310" roughness={0.6} metalness={0.3} />
      </RoundedBox>
      {TRACES.map((t, i) => (
        <Trace key={i} points={t} offset={i * 0.13} />
      ))}
      {/* the chip */}
      <RoundedBox args={[1.7, 0.3, 1.7]} radius={0.08} position={[0, 0.25, 0]}>
        <meshStandardMaterial color="#111317" roughness={0.3} metalness={0.7} />
      </RoundedBox>
      {Array.from({ length: 16 }).map((_, i) => {
        const side = Math.floor(i / 4)
        const k = (i % 4) - 1.5
        const pos: [number, number, number] =
          side === 0 ? [k * 0.35, 0.15, -0.95] : side === 1 ? [k * 0.35, 0.15, 0.95] : side === 2 ? [-0.95, 0.15, k * 0.35] : [0.95, 0.15, k * 0.35]
        return (
          <mesh key={i} position={pos}>
            <boxGeometry args={side < 2 ? [0.12, 0.05, 0.25] : [0.25, 0.05, 0.12]} />
            <meshStandardMaterial color="#c9c9c9" metalness={1} roughness={0.25} />
          </mesh>
        )
      })}
      {/* the bolt, glowing on the chip */}
      <Float speed={2} floatIntensity={0.4} rotationIntensity={0.2}>
        <mesh position={[0, 0.55, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={0.5}>
          <shapeGeometry
            args={[
              new THREE.Shape([
                new THREE.Vector2(0.2, 1),
                new THREE.Vector2(-0.55, -0.1),
                new THREE.Vector2(0.05, -0.1),
                new THREE.Vector2(-0.2, -1),
                new THREE.Vector2(0.6, 0.15),
                new THREE.Vector2(0, 0.15),
              ]),
            ]}
          />
          <meshBasicMaterial color={LIME} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      </Float>
      {/* small components */}
      {[
        [-1.9, -0.6],
        [1.9, 0.7],
        [-1.6, 0.6],
        [1.7, -0.7],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.22, z]}>
          <cylinderGeometry args={[0.18, 0.18, 0.3, 20]} />
          <meshStandardMaterial color={i % 2 ? "#2a2f38" : "#1f3a2a"} metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
    </group>
  )
}

export default function CircuitBoard() {
  return (
    <Canvas camera={{ position: [0, 3.2, 6.5], fov: 40 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }} aria-hidden>
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 6, 4]} intensity={1.6} />
      <pointLight position={[0, 2, 0]} intensity={8} color="#C6FF3D" distance={6} />
      <Board />
    </Canvas>
  )
}
