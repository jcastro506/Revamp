"use client"

import { useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { Environment, Float, Lightformer } from "@react-three/drei"
import * as THREE from "three"

function Glass() {
  const ref = useRef<THREE.Group>(null)
  // Profile of the glass, bottom to top, so faces point outward.
  const glass = useMemo(() => {
    const pts = [
      [0.0, -1.6],
      [0.7, -1.6],
      [0.72, -1.56],
      [0.1, -1.5],
      [0.07, -1.3],
      [0.06, -0.3],
      [0.1, -0.15],
      [0.45, 0.05],
      [0.72, 0.4],
      [0.82, 0.85],
      [0.78, 1.35],
      [0.72, 1.6],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(pts, 96)
  }, [])
  const wine = useMemo(() => {
    const pts = [
      [0.0, -0.08],
      [0.38, 0.06],
      [0.64, 0.38],
      [0.74, 0.72],
      [0.0, 0.72],
    ].map(([x, y]) => new THREE.Vector2(x, y))
    return new THREE.LatheGeometry(pts, 96)
  }, [])
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.25
  })
  return (
    <group ref={ref}>
      <mesh geometry={wine}>
        <meshPhysicalMaterial color="#7A0F1E" roughness={0.12} clearcoat={1} envMapIntensity={1.5} />
      </mesh>
      <mesh geometry={glass}>
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0}
          clearcoat={1}
          clearcoatRoughness={0}
          transparent
          opacity={0.2}
          depthWrite={false}
          side={THREE.DoubleSide}
          envMapIntensity={2.5}
        />
      </mesh>
    </group>
  )
}

function Grapes() {
  const grapes = useMemo(() => {
    const out: [number, number, number][] = []
    for (let row = 0; row < 4; row++) {
      for (let i = 0; i <= 3 - row; i++) out.push([(i - (3 - row) / 2) * 0.28, -row * 0.24, (i % 2) * 0.1])
    }
    return out
  }, [])
  return (
    <group position={[1.35, -0.9, 0.4]} rotation={[0, 0, -0.3]}>
      {grapes.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.15, 24, 24]} />
          <meshPhysicalMaterial color="#4A1A3A" roughness={0.25} clearcoat={1} sheen={1} sheenColor="#B98BC2" />
        </mesh>
      ))}
    </group>
  )
}

export default function WineGlassScene() {
  return (
    <Canvas camera={{ position: [0, 0.2, 5.6], fov: 38 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }} aria-hidden>
      <ambientLight intensity={0.3} />
      <spotLight position={[3, 5, 4]} intensity={40} angle={0.5} penumbra={1} color="#FFD9B0" />
      <Environment resolution={256}>
        <Lightformer intensity={3} color="#FFD9B0" position={[0, 3, 4]} scale={[5, 2, 1]} />
        <Lightformer intensity={1.5} position={[-4, 0, 1]} rotation-y={Math.PI / 2} scale={[3, 6, 1]} />
        <Lightformer intensity={1} color="#E4572E" position={[4, -1, 1]} rotation-y={-Math.PI / 2} scale={[3, 4, 1]} />
      </Environment>
      <Float speed={1.2} floatIntensity={0.4} rotationIntensity={0.1}>
        <Glass />
      </Float>
      <Grapes />
    </Canvas>
  )
}
