// src/components/three/StarField.jsx
import { useRef, useMemo, useEffect } from 'react'
import { useFrame }        from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE          from 'three'

const STAR_COUNT  = 320
const FIELD_SIZE  = 28     // half-extent of star field cube
const STAR_SIZE   = 0.085

// Seeded random — stable across renders
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export default function StarField({ gyroTilt }) {
  const groupRef = useRef(null)
  const shouldReduce = useReducedMotion()

  // Build star geometry with position and per-star brightness once
  const geometry = useMemo(() => {
    const posRng = seeded(7)
    const colRng = seeded(13)
    const positions = new Float32Array(STAR_COUNT * 3)
    const colors = new Float32Array(STAR_COUNT * 3)
    const baseColor = new THREE.Color('#c4b5fd')

    for (let i = 0; i < STAR_COUNT; i++) {
      positions[i * 3]     = (posRng() - 0.5) * FIELD_SIZE * 2
      positions[i * 3 + 1] = (posRng() - 0.5) * FIELD_SIZE * 2
      positions[i * 3 + 2] = (posRng() - 0.5) * FIELD_SIZE * 2

      // Varied star brightness (0.25 to 0.95)
      const brightness = 0.25 + colRng() * 0.70
      colors[i * 3]     = baseColor.r * brightness
      colors[i * 3 + 1] = baseColor.g * brightness
      colors[i * 3 + 2] = baseColor.b * brightness
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return geo
  }, [])

  // Dispose batched geometry from GPU VRAM on unmount
  useEffect(() => {
    return () => {
      geometry.dispose()
    }
  }, [geometry])

  // Smooth gyro lerp state
  const tiltRef = useRef({ x: 0, y: 0 })

  useFrame(({ clock }) => {
    if (!groupRef.current || shouldReduce) return

    const elapsed = clock.elapsedTime

    // Lerp toward gyro target (or 0 on desktop)
    const targetX = gyroTilt?.current ? gyroTilt.current.x : (gyroTilt?.x ?? 0)
    const targetY = gyroTilt?.current ? gyroTilt.current.y : (gyroTilt?.y ?? 0)
    tiltRef.current.x += (targetX - tiltRef.current.x) * 0.04
    tiltRef.current.y += (targetY - tiltRef.current.y) * 0.04

    // Slow drift rotation
    groupRef.current.rotation.y =
      elapsed * 0.0018 + tiltRef.current.x * 0.08
    groupRef.current.rotation.x =
      Math.sin(elapsed * 0.0009) * 0.04 + tiltRef.current.y * 0.06
  })

  return (
    <group ref={groupRef}>
      {/* 1 single draw call for all 320 stars via batched BufferGeometry */}
      <points geometry={geometry} raycast={() => null}>
        <pointsMaterial
          size={STAR_SIZE}
          sizeAttenuation
          vertexColors
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
