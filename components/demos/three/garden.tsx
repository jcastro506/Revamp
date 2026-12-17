"use client"

import { useMemo } from "react"
import { Canvas } from "@react-three/fiber"
import { ContactShadows, OrbitControls } from "@react-three/drei"

/** A small yard plan you can turn: lawn, patio, path, beds, trees and a fire pit. */
function Yard() {
  const trees = useMemo(
    () => [
      [-2.6, -1.8, 1.1],
      [2.5, -2.0, 1.3],
      [-2.8, 1.6, 0.9],
      [2.7, 1.9, 1.0],
      [0.2, -2.6, 0.8],
    ],
    [],
  )
  const shrubs = useMemo(() => Array.from({ length: 14 }, (_, i) => [-2 + (i % 7) * 0.66, i < 7 ? -1.05 : 1.05]), [])
  return (
    <group>
      {/* ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[7, 6]} />
        <meshStandardMaterial color="#7FA65F" roughness={1} />
      </mesh>
      {/* stone patio */}
      <mesh position={[1.4, 0.05, 0]} receiveShadow castShadow>
        <boxGeometry args={[2.2, 0.1, 1.6]} />
        <meshStandardMaterial color="#CBBFA6" roughness={0.9} />
      </mesh>
      {/* fire pit */}
      <mesh position={[1.4, 0.18, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.38, 0.18, 24]} />
        <meshStandardMaterial color="#6B5E50" />
      </mesh>
      <mesh position={[1.4, 0.3, 0]}>
        <coneGeometry args={[0.18, 0.35, 12]} />
        <meshBasicMaterial color="#F2A65A" />
      </mesh>
      {/* path */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[-2.9 + i * 0.6, 0.03, 0]} receiveShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.05, 16]} />
          <meshStandardMaterial color="#D9CFBC" />
        </mesh>
      ))}
      {/* beds */}
      {[-1.05, 1.05].map((z) => (
        <mesh key={z} position={[-1, 0.06, z]} receiveShadow>
          <boxGeometry args={[4.6, 0.12, 0.5]} />
          <meshStandardMaterial color="#5B4636" />
        </mesh>
      ))}
      {shrubs.map(([x, z], i) => (
        <mesh key={i} position={[x, 0.3, z]} castShadow>
          <sphereGeometry args={[0.24, 12, 12]} />
          <meshStandardMaterial color={i % 3 === 0 ? "#C4693F" : i % 3 === 1 ? "#3E5E37" : "#9DB38A"} flatShading />
        </mesh>
      ))}
      {trees.map(([x, z, s], i) => (
        <group key={i} position={[x, 0, z]} scale={s}>
          <mesh position={[0, 0.45, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.1, 0.9, 8]} />
            <meshStandardMaterial color="#5B4636" />
          </mesh>
          <mesh position={[0, 1.1, 0]} castShadow>
            <icosahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial color="#2F4A2C" flatShading />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function GardenScene() {
  return (
    <Canvas shadows camera={{ position: [6, 5.5, 6], fov: 35 }} dpr={[1, 2]} gl={{ antialias: true }}>
      <color attach="background" args={["#EFE8DA"]} />
      <hemisphereLight args={["#fff8e7", "#7FA65F", 0.8]} />
      <directionalLight position={[5, 8, 3]} intensity={1.6} castShadow shadow-mapSize={[1024, 1024]} />
      <Yard />
      <ContactShadows position={[0, 0.01, 0]} opacity={0.25} scale={10} blur={2} />
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.6} minPolarAngle={0.5} maxPolarAngle={1.25} />
    </Canvas>
  )
}
