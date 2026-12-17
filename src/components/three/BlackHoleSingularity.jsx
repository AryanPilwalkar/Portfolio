// src/components/three/BlackHoleSingularity.jsx
import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Photorealistic Gravitational Black Hole with Glowing Accretion Disk & Event Horizon.
 * Renders dynamically when the user clicks/holds anywhere in 3D space.
 */
export function BlackHoleSingularity({ position, strength }) {
  const groupRef = useRef(null)
  const accretionRef = useRef(null)
  const photonRingRef = useRef(null)
  const lensingRef = useRef(null)

  useFrame((_, delta) => {
    if (!groupRef.current) return
    const s = strength.current

    if (s <= 0.01) {
      groupRef.current.visible = false
      return
    }

    groupRef.current.visible = true
    groupRef.current.position.copy(position.current)
    groupRef.current.scale.setScalar(s)

    // Spin accretion disk & photon ring
    if (accretionRef.current) {
      accretionRef.current.rotation.z += delta * 2.8
    }
    if (photonRingRef.current) {
      photonRingRef.current.rotation.z -= delta * 1.4
    }
    if (lensingRef.current) {
      lensingRef.current.rotation.z += delta * 0.6
    }
  })

  return (
    <group ref={groupRef} visible={false}>
      {/* 1. Pure Pitch Black Event Horizon (Light Cannot Escape) */}
      <mesh>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      {/* 2. Intense Photon Ring (Edge of the Singularity) */}
      <mesh ref={photonRingRef}>
        <ringGeometry args={[0.22, 0.25, 64]} />
        <meshBasicMaterial
          color="#ffffff"
          side={THREE.DoubleSide}
          transparent
          opacity={0.95}
        />
      </mesh>

      {/* 3. Plasma Accretion Disk (Glowing Purple / Electric Cyan Swirl) */}
      <mesh ref={accretionRef} rotation={[-Math.PI / 3, 0, 0]}>
        <ringGeometry args={[0.25, 0.95, 64]} />
        <meshBasicMaterial
          color="#a855f7"
          side={THREE.DoubleSide}
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* 4. Gravitational Lensing Halo */}
      <mesh ref={lensingRef}>
        <ringGeometry args={[0.95, 1.35, 64]} />
        <meshBasicMaterial
          color="#38bdf8"
          side={THREE.DoubleSide}
          transparent
          opacity={0.35}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}

