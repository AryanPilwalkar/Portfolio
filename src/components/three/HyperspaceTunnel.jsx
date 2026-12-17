// src/components/three/HyperspaceTunnel.jsx
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function createPseudoRandom(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/**
 * Hyperspace Star-Streak Warp Tunnel.
 * Generates high-speed light streaks that rush past the camera during mode transition.
 */
export function HyperspaceTunnel({ isWarping, toCreative }) {
  const meshRef = useRef(null)
  const count = 350

  const [positions, colors] = useMemo(() => {
    const rng = createPseudoRandom(42)
    const pos = new Float32Array(count * 6)
    const cols = new Float32Array(count * 6)

    const colorViolet = new THREE.Color('#a855f7')
    const colorCyan = new THREE.Color('#38bdf8')
    const colorWhite = new THREE.Color('#ffffff')

    for (let i = 0; i < count; i++) {
      const angle = rng() * Math.PI * 2
      const radius = 1.2 + rng() * 8.5
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      const z = (rng() - 0.5) * 60

      const idx = i * 6
      pos[idx] = x
      pos[idx + 1] = y
      pos[idx + 2] = z

      pos[idx + 3] = x
      pos[idx + 4] = y
      pos[idx + 5] = z - 2.5

      const pickColor = toCreative
        ? (rng() > 0.4 ? colorViolet : colorWhite)
        : (rng() > 0.4 ? colorCyan : colorWhite)

      cols[idx] = pickColor.r
      cols[idx + 1] = pickColor.g
      cols[idx + 2] = pickColor.b
      cols[idx + 3] = pickColor.r * 0.3
      cols[idx + 4] = pickColor.g * 0.3
      cols[idx + 5] = pickColor.b * 0.3
    }
    return [pos, cols]
  }, [count, toCreative])

  useFrame((_, delta) => {
    const mesh = meshRef.current
    if (!mesh) return
    const posAttr = mesh.geometry.attributes.position
    const speed = isWarping ? 75.0 : 0

    if (!isWarping) {
      mesh.visible = false
      return
    }

    mesh.visible = true

    for (let i = 0; i < count; i++) {
      const idx = i * 6
      posAttr.array[idx + 2] += speed * delta
      posAttr.array[idx + 5] += speed * delta

      if (posAttr.array[idx + 2] > 15) {
        posAttr.array[idx + 2] -= 60
        posAttr.array[idx + 5] -= 60
      }
    }
    posAttr.needsUpdate = true
  })

  return (
    <lineSegments ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count * 2}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count * 2}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={isWarping ? 0.9 : 0}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </lineSegments>
  )
}
