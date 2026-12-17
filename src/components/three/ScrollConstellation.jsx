// src/components/three/ScrollConstellation.jsx
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame }                         from '@react-three/fiber'
import { AdaptiveDpr, AdaptiveEvents }              from '@react-three/drei'
import { useReducedMotion }                         from 'framer-motion'
import gsap                                         from 'gsap'
import * as THREE                                   from 'three'

import StarField                from './StarField'
import { HyperspaceTunnel }     from './HyperspaceTunnel'
import { HyperspaceCameraRig }  from './HyperspaceCameraRig'
import { BlackHoleSingularity } from './BlackHoleSingularity'
import { playGravitationalVortexSound } from '../../utils/audioFx'

// ─────────────────────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────
const N                 = 90
const CORE_SIZE         = 9
const MAX_PER_NODE      = 3
const MAX_LINES         = 150
const CONNECT_DIST_SQ   = 4.84       // 2.2²
const TRANSITION_SECS   = 1.45

// Sections that show interactive nodes
const INFO_SECTIONS = new Set(['about', 'skills', 'projects', 'contact'])

const noopRaycast = () => null

// ─────────────────────────────────────────────────────────────────────────────
// SEEDED RANDOM
// ─────────────────────────────────────────────────────────────────────────────
function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// REMOVAL ORDER
// ─────────────────────────────────────────────────────────────────────────────
function buildRemovalOrder(n) {
  const r       = seeded(99)
  const indices = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[indices[i], indices[j]] = [indices[j], indices[i]]
  }
  return indices
}

// ─────────────────────────────────────────────────────────────────────────────
// FADE
// ─────────────────────────────────────────────────────────────────────────────
function getFade(rank, progress) {
  if (rank >= N - CORE_SIZE) return 1
  const nonCore      = N - CORE_SIZE
  // Spread removal across progress range 0.25 → 4.5 (5 unified sections)
  const removalStart = 0.25 + (rank / (nonCore - 1)) * 3.4
  const removalEnd   = removalStart + 0.85
  if (progress <= removalStart) return 1
  if (progress >= removalEnd)   return 0
  const t = (progress - removalStart) / (removalEnd - removalStart)
  return 1 - t * t * (3 - 2 * t)
}

// ─────────────────────────────────────────────────────────────────────────────
// KEYFRAMES — 5 steps (Hero → About → Skills → Projects → Contact)
// ─────────────────────────────────────────────────────────────────────────────
function buildKeyframes(n) {
  const r0 = seeded(1), r1 = seeded(2)
  const r2 = seeded(3)

  // k0 — dense sphere (Hero / SYSTEM_INIT)
  const k0 = Array.from({ length: n }, (_, i) => {
    const phi   = Math.acos(-1 + (2 * i) / n)
    const theta = Math.sqrt(n * Math.PI) * phi
    const radius = 2.4 + (r0() - 0.5) * 1.4
    return new THREE.Vector3(
      radius * Math.cos(theta) * Math.sin(phi),
      radius * Math.sin(theta) * Math.sin(phi),
      radius * Math.cos(phi)
    )
  })

  // k1 — tighter sphere (About / ORIGIN)
  const k1 = Array.from({ length: n }, (_, i) => {
    const phi    = Math.acos(-1 + (2 * i) / n)
    const theta  = Math.sqrt(n * Math.PI) * phi
    const radius = 2.1 + (r1() - 0.5) * 0.25
    return new THREE.Vector3(
      radius * Math.cos(theta) * Math.sin(phi),
      radius * Math.sin(theta) * Math.sin(phi),
      radius * Math.cos(phi)
    )
  })

  // k2 — spread clusters (Skills / CAPACITY)
  const k2 = Array.from({ length: n }, (_, i) => {
    const cx = (i % 2 === 0 ? 1 : -1) * 2.2
    const cy = (i % 4 < 2   ? 1 : -1) * 1.2
    return new THREE.Vector3(
      cx + (r2() - 0.5) * 2.0,
      cy + (r2() - 0.5) * 2.0,
           (r2() - 0.5) * 1.2
    )
  })

  // k3 — structured constellation ring (Projects / OUTPUT)
  const k3 = Array.from({ length: n }, (_, i) => {
    const angle  = (i / CORE_SIZE) * Math.PI * 2
    const radius = 1.8 + (r0() - 0.5) * 0.4
    return new THREE.Vector3(
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      (r1() - 0.5) * 0.5
    )
  })

  // k4 — calm harmonic horizon (Contact / CONVERGENCE)
  // Ambient nodes settle into a serene horizon plane;
  // Core nodes form a balanced, prominent focal arc in front of the camera.
  const k4 = Array.from({ length: n }, (_, i) => {
    const isCore = i >= n - CORE_SIZE
    if (isCore) {
      const slot = i - (n - CORE_SIZE)
      const x = (slot - (CORE_SIZE - 1) / 2) * 1.3
      const y = -0.25 + Math.sin(slot * 0.8) * 0.25
      const z = 2.2
      return new THREE.Vector3(x, y, z)
    }
    const angle  = (i / (n - CORE_SIZE)) * Math.PI * 2
    const radius = 2.4 + r2() * 2.2
    return new THREE.Vector3(
      Math.cos(angle) * radius,
      -1.3 + (r0() - 0.5) * 0.45,
      Math.sin(angle) * (radius * 0.5) - 0.5
    )
  })

  return [k0, k1, k2, k3, k4]
}

function getInteractiveIndices(removalOrder) {
  return removalOrder.slice(N - CORE_SIZE)
}

function getScreenPos(event) {
  const src = event.nativeEvent || event
  return { x: src.clientX ?? 0, y: src.clientY ?? 0 }
}

const _vec = new THREE.Vector3()

// ─────────────────────────────────────────────────────────────────────────────
// MORPH SCENE
// ─────────────────────────────────────────────────────────────────────────────
function MorphScene({
  progressRef,
  activeSection,
  interactionEnabled,
  selectedNodeIndex,
  gyroTilt,
  isMobile,
  onNodeHover,
  onNodeSelect,
}) {
  const groupRef        = useRef(null)
  const instancedMeshRef = useRef(null)
  const hitRefs         = useRef([])
  const hRingRefs       = useRef([])   // hover rings
  const hRingMats       = useRef([])
  const cRingRefs       = useRef([])   // click rings
  const cRingMats       = useRef([])

  const hoveredRef  = useRef(null)
  const selectedRef = useRef(null)
  const clickTimes  = useRef(new Map())
  const shouldReduce = useReducedMotion()

  // Gravitational Vortex Distortion State
  const gravityNodeRef   = useRef(null) // node index currently exerting gravity
  const gravityPosRef    = useRef(new THREE.Vector3())
  const gravityStrength  = useRef(0)    // 0 to 1 smooth interpolated strength

  const dummy = useMemo(() => new THREE.Object3D(), [])
  const positions = useMemo(() => Array.from({ length: N }, () => new THREE.Vector3()), [])
  const visibleIndicesRef = useRef(new Int16Array(N))
  const connCountRef    = useRef(new Int8Array(N))

  const colorNormal   = useMemo(() => new THREE.Color('#a78bfa'), [])
  const colorInteract = useMemo(() => new THREE.Color('#c4b5fd'), [])
  const colorHover    = useMemo(() => new THREE.Color('#ffffff'), [])

  const keyframes  = useMemo(() => buildKeyframes(N), [])
  const removalOrder = useMemo(() => buildRemovalOrder(N), [])
  const rank = useMemo(() => {
    const r = new Array(N)
    removalOrder.forEach((idx, pos) => { r[idx] = pos })
    return r
  }, [removalOrder])

  const interactiveIndices = useMemo(
    () => getInteractiveIndices(removalOrder),
    [removalOrder]
  )
  const interactiveSet = useMemo(
    () => new Set(interactiveIndices),
    [interactiveIndices]
  )

  useEffect(() => { selectedRef.current = selectedNodeIndex }, [selectedNodeIndex])

  const lineRef = useRef(null)
  const lineGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAX_LINES * 2 * 3), 3))
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(MAX_LINES * 2 * 3), 3))
    return geo
  }, [])

  // Shared geometry instances — cuts 117 allocations down to 5 shared buffers
  const nodeGeo   = useMemo(() => new THREE.SphereGeometry(0.07, 10, 10), [])
  const hitGeo    = useMemo(() => new THREE.SphereGeometry(0.26, 10, 10), [])
  const hRingGeo  = useMemo(() => new THREE.RingGeometry(0.18, 0.21, 48), [])
  const hRing2Geo = useMemo(() => new THREE.RingGeometry(0.27, 0.29, 36), [])
  const cRingGeo  = useMemo(() => new THREE.RingGeometry(0.14, 0.17, 56), [])

  const hRing2Refs = useRef([])
  const hRing2Mats = useRef([])

  // Dispose geometries from GPU VRAM on unmount
  useEffect(() => {
    return () => {
      lineGeo.dispose()
      nodeGeo.dispose()
      hitGeo.dispose()
      hRingGeo.dispose()
      hRing2Geo.dispose()
      cRingGeo.dispose()
    }
  }, [lineGeo, nodeGeo, hitGeo, hRingGeo, hRing2Geo, cRingGeo])

  // ── Event handlers ──────────────────────────────────────────────────────────
  const onPointerOver = useCallback((e, nodeIndex, slot) => {
    if (!interactionEnabled || !INFO_SECTIONS.has(activeSection)) return
    e.stopPropagation()
    hoveredRef.current = nodeIndex
    onNodeHover?.({ nodeIndex, slot, section: activeSection, screen: getScreenPos(e) })
  }, [activeSection, interactionEnabled, onNodeHover])

  const onPointerOut = useCallback((e, nodeIndex) => {
    if (hoveredRef.current !== nodeIndex) return
    e.stopPropagation()
    hoveredRef.current = null
    onNodeHover?.(null)
  }, [onNodeHover])

  const onPointerDown = useCallback((e, nodeIndex) => {
    e.stopPropagation()
    gravityNodeRef.current = nodeIndex
    if (positions[nodeIndex]) {
      gravityPosRef.current.copy(positions[nodeIndex])
    }
    playGravitationalVortexSound(true)
  }, [positions])

  const onPointerUp = useCallback(e => {
    if (gravityNodeRef.current !== null) {
      e?.stopPropagation?.()
      gravityNodeRef.current = null
      playGravitationalVortexSound(false)
    }
  }, [])

  const onClick = useCallback((e, nodeIndex, slot) => {
    if (!interactionEnabled || !INFO_SECTIONS.has(activeSection)) return
    e.stopPropagation()
    selectedRef.current = nodeIndex
    clickTimes.current.set(slot, performance.now() / 1000)
    onNodeSelect?.({ nodeIndex, slot, section: activeSection, screen: getScreenPos(e) })
  }, [activeSection, interactionEnabled, onNodeSelect])

  // ── Frame loop ──────────────────────────────────────────────────────────────
  useFrame(({ clock, camera, pointer }) => {
    const elapsed  = clock.elapsedTime
    // 5 sections: progress 0–4
    const progress = THREE.MathUtils.clamp(progressRef.current, 0, 4)
    const si       = Math.min(Math.floor(progress), 3)   // max index 3 → interpolates k3 to k4
    const f        = progress - si
    const eased    = f * f * f * (f * (f * 6 - 15) + 10)

    const kA = keyframes[si]
    const kB = keyframes[si + 1]

    // Coordinated cinematic camera depth
    const targetZ = 10 - Math.sin((progress / 4) * Math.PI) * 1.6
    camera.position.z += (targetZ - camera.position.z) * 0.05
    camera.position.y += (-0.25 * (progress / 4) - camera.position.y) * 0.05

    const canInteract   = interactionEnabled && INFO_SECTIONS.has(activeSection)
    const instancedMesh = instancedMeshRef.current
    const visibleIndices = visibleIndicesRef.current
    let visibleCount     = 0

    // Smoothly ramp gravitational distortion strength (0 to 1 on hold, 1 to 0 on release)
    const targetGravity = gravityNodeRef.current !== null ? 1 : 0
    gravityStrength.current += (targetGravity - gravityStrength.current) * 0.12
    const gStrength = gravityStrength.current
    if (gravityNodeRef.current !== null && positions[gravityNodeRef.current]) {
      gravityPosRef.current.copy(positions[gravityNodeRef.current])
    }
    const gCenter = gravityNodeRef.current !== null ? gravityPosRef.current : null

    for (let i = 0; i < N; i++) {
      _vec.lerpVectors(kA[i], kB[i], eased)

      // Gravitational Vortex Distortion: Pull neighboring nodes inward toward held node
      if (gStrength > 0.005 && gCenter && i !== gravityNodeRef.current) {
        const dx = gCenter.x - _vec.x
        const dy = gCenter.y - _vec.y
        const dz = gCenter.z - _vec.z
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
        if (dist > 0.05 && dist < 4.5) {
          const pull = ((4.5 - dist) / 4.5) * 0.55 * gStrength
          // Add subtle vortex tangential swirl
          _vec.x += dx * pull - dy * pull * 0.25
          _vec.y += dy * pull + dx * pull * 0.25
          _vec.z += dz * pull
        }
      }

      positions[i].copy(_vec)

      const fade       = getFade(rank[i], progress)
      const isInteract = canInteract && interactiveSet.has(i)
      const isHovered  = hoveredRef.current  === i
      const isSelected = selectedRef.current === i
      const isGravitySource = gravityNodeRef.current === i

      let scale = fade
      if (isInteract)            scale *= 1.18
      if (isHovered)             scale *= 1.35
      if (isSelected)            scale *= 1.45
      if (isGravitySource)       scale *= 1.0 + gStrength * 0.65 // Core expands as it attracts

      if (fade > 0.01 && instancedMesh) {
        dummy.position.copy(_vec)
        dummy.scale.setScalar(scale)
        dummy.updateMatrix()
        instancedMesh.setMatrixAt(i, dummy.matrix)

        const c = isInteract
          ? (isHovered || isSelected ? colorHover : colorInteract)
          : colorNormal
        instancedMesh.setColorAt(i, c)

        visibleIndices[visibleCount++] = i
      } else if (instancedMesh) {
        dummy.scale.setScalar(0)
        dummy.updateMatrix()
        instancedMesh.setMatrixAt(i, dummy.matrix)
      }
    }

    if (instancedMesh) {
      instancedMesh.instanceMatrix.needsUpdate = true
      if (instancedMesh.instanceColor) {
        instancedMesh.instanceColor.needsUpdate = true
      }
    }

    // Hit targets + ripples
    interactiveIndices.forEach((nodeIndex, slot) => {
      const posA     = positions[nodeIndex]
      const hit      = hitRefs.current[slot]
      const hRing    = hRingRefs.current[slot]
      const hRingMat = hRingMats.current[slot]
      const cRing    = cRingRefs.current[slot]
      const cRingMat = cRingMats.current[slot]

      const fade     = getFade(rank[nodeIndex], progress)
      const active   = canInteract && fade > 0.01
      const isHover  = hoveredRef.current === nodeIndex
      const hRing2    = hRing2Refs.current[slot]
      const hRing2Mat = hRing2Mats.current[slot]

      if (hit) {
        hit.visible = active
        hit.position.copy(posA)
      }

      // Inner Targeting Reticle Ring (Spins clockwise & pulses)
      if (hRing && hRingMat) {
        hRing.visible = active && isHover
        hRing.position.copy(posA)
        hRing.lookAt(camera.position)
        hRing.rotation.z = elapsed * 3.5
        hRing.scale.setScalar(1.0 + Math.sin(elapsed * 10) * 0.15)
        hRingMat.opacity = isHover ? 0.75 : 0
      }

      // Outer Targeting Reticle Ring (Spins counter-clockwise with wider aperture)
      if (hRing2 && hRing2Mat) {
        hRing2.visible = active && isHover
        hRing2.position.copy(posA)
        hRing2.lookAt(camera.position)
        hRing2.rotation.z = -elapsed * 2.2
        hRing2.scale.setScalar(1.15 + Math.cos(elapsed * 8) * 0.1)
        hRing2Mat.opacity = isHover ? 0.45 : 0
      }

      if (cRing && cRingMat) {
        const start   = clickTimes.current.get(slot)
        const age     = start == null ? Infinity : elapsed - start
        const dur     = 0.48

        if (active && age < dur) {
          const t = age / dur
          cRing.visible = true
          cRing.position.copy(posA)
          cRing.lookAt(camera.position)
          cRing.scale.setScalar(1 + t * 3.2)
          cRingMat.opacity = (1 - t) * 0.34
        } else {
          cRing.visible   = false
          cRingMat.opacity = 0
        }
      }
    })

    // Connections — Zero allocation loop using pre-allocated buffers
    const lineObj = lineRef.current
    if (!lineObj) return

    const pos = lineObj.geometry.attributes.position.array
    const col = lineObj.geometry.attributes.color.array
    const connCount = connCountRef.current
    connCount.fill(0)
    let lc = 0
    const maxLineLimit = isMobile ? 75 : MAX_LINES
    const hoveredIdx = hoveredRef.current

    for (let a = 0; a < visibleCount && lc < maxLineLimit; a++) {
      if (connCount[a] >= MAX_PER_NODE) continue
      const idxA = visibleIndices[a]
      const pa   = positions[idxA]

      for (let b = a + 1; b < visibleCount && lc < maxLineLimit; b++) {
        if (connCount[a] >= MAX_PER_NODE) break
        if (connCount[b] >= MAX_PER_NODE) continue

        const idxB = visibleIndices[b]
        const pb   = positions[idxB]
        const dx = pa.x - pb.x
        const dy = pa.y - pb.y
        const dz = pa.z - pb.z
        const dSq = dx * dx + dy * dy + dz * dz

        if (dSq < CONNECT_DIST_SQ) {
          const o = lc * 6
          pos[o]     = pa.x
          pos[o + 1] = pa.y
          pos[o + 2] = pa.z
          pos[o + 3] = pb.x
          pos[o + 4] = pb.y
          pos[o + 5] = pb.z

          // Network Line Glow: If connected to the hovered node, brighten to brilliant white/cyan!
          const isConnectedToHover = hoveredIdx !== null && (idxA === hoveredIdx || idxB === hoveredIdx)
          if (isConnectedToHover) {
            col[o] = 0.85; col[o + 1] = 0.95; col[o + 2] = 1.0  // Cyan-white
            col[o + 3] = 0.85; col[o + 4] = 0.95; col[o + 5] = 1.0
          } else {
            col[o] = 0.54; col[o + 1] = 0.36; col[o + 2] = 0.96  // Purple
            col[o + 3] = 0.54; col[o + 4] = 0.36; col[o + 5] = 0.96
          }

          connCount[a]++
          connCount[b]++
          lc++
        }
      }
    }

    for (let i = lc * 6; i < MAX_LINES * 6; i++) {
      pos[i] = 0
      col[i] = 0
    }
    if (lineRef.current) {
      lineRef.current.geometry.attributes.position.needsUpdate = true
      lineRef.current.geometry.attributes.color.needsUpdate = true
      lineRef.current.visible = lc > 0
    }

    // Rotation & pointer parallax — frozen when prefers-reduced-motion is requested
    if (groupRef.current && !shouldReduce) {
      const idleY = canInteract ? 0.0003 : 0.0009
      groupRef.current.rotation.y += idleY
      groupRef.current.rotation.x = Math.sin(elapsed * 0.08) * 0.04 - (pointer?.y ?? 0) * 0.06
      groupRef.current.position.x += ((pointer?.x ?? 0) * 0.35 - groupRef.current.position.x) * 0.04
      groupRef.current.position.y += (-(pointer?.y ?? 0) * 0.25 - groupRef.current.position.y) * 0.04
    }
  })

  return (
    <group ref={groupRef}>
      {/* Visual nodes — Single InstancedMesh (1 draw call for all 90 nodes) */}
      <instancedMesh
        ref={instancedMeshRef}
        args={[nodeGeo, null, N]}
        raycast={noopRaycast}
      >
        <meshStandardMaterial
          roughness={0.25}
          metalness={0.75}
          emissive="#7c3aed"
          emissiveIntensity={0.55}
        />
      </instancedMesh>

      {/* Photorealistic Black Hole Singularity with Accretion Disk */}
      <BlackHoleSingularity position={gravityPosRef} strength={gravityStrength} />

      {/* Hit targets — shared geometry */}
      {interactiveIndices.map((nodeIndex, slot) => (
        <mesh key={`h${nodeIndex}`}
          ref={el => { hitRefs.current[slot] = el }}
          geometry={hitGeo}
          visible={false}
          onPointerOver={e => onPointerOver(e, nodeIndex, slot)}
          onPointerOut={e  => onPointerOut(e,  nodeIndex)}
          onPointerDown={e => onPointerDown(e, nodeIndex)}
          onPointerUp={e   => onPointerUp(e)}
          onClick={e        => onClick(e,        nodeIndex, slot)}
        >
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}

      {/* Hover rings 1 (Inner reticle) — shared geometry */}
      {interactiveIndices.map((nodeIndex, slot) => (
        <mesh key={`hr${nodeIndex}`}
          ref={el => { hRingRefs.current[slot] = el }}
          geometry={hRingGeo}
          visible={false} raycast={noopRaycast}
        >
          <meshBasicMaterial ref={el => { hRingMats.current[slot] = el }}
            color="#ffffff" transparent opacity={0}
            depthWrite={false} blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Hover rings 2 (Outer cyan reticle) — shared geometry */}
      {interactiveIndices.map((nodeIndex, slot) => (
        <mesh key={`hr2${nodeIndex}`}
          ref={el => { hRing2Refs.current[slot] = el }}
          geometry={hRing2Geo}
          visible={false} raycast={noopRaycast}
        >
          <meshBasicMaterial ref={el => { hRing2Mats.current[slot] = el }}
            color="#38bdf8" transparent opacity={0}
            depthWrite={false} blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Click rings — shared geometry */}
      {interactiveIndices.map((nodeIndex, slot) => (
        <mesh key={`cr${nodeIndex}`}
          ref={el => { cRingRefs.current[slot] = el }}
          geometry={cRingGeo}
          visible={false} raycast={noopRaycast}
        >
          <meshBasicMaterial ref={el => { cRingMats.current[slot] = el }}
            color="#e9d5ff" transparent opacity={0}
            depthWrite={false} blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}

      {/* Connections */}
      <lineSegments ref={lineRef} geometry={lineGeo} raycast={noopRaycast}>
        <lineBasicMaterial vertexColors transparent opacity={0.4} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>

      {/* Starry background — inside same Canvas, behind nodes */}
      <StarField gyroTilt={gyroTilt} />
    </group>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT EXPORT
// ─────────────────────────────────────────────────────────────────────────────
export default function ScrollConstellation({
  activeIndex   = 0,
  activeSection = 'hero',
  interactionEnabled = false,
  selectedNodeIndex  = null,
  gyroTilt,
  isMobile = false,
  isVisible = true,
  isWarping = false,
  toCreative = true,
  onNodeHover,
  onNodeSelect,
  onNodeClear,
}) {
  const progressRef = useRef(0)
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    const handleVis = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', handleVis)
    return () => document.removeEventListener('visibilitychange', handleVis)
  }, [])

  useEffect(() => {
    // Map section index (0-3) to progress (0-3).
    // GSAP smoothly tweens progressRef.current every frame.
    const tween = gsap.to(progressRef, {
      current:  activeIndex,
      duration: TRANSITION_SECS,
      ease:     'power3.inOut',
      overwrite: true,
    })
    return () => tween.kill()
  }, [activeIndex])

  return (
    <div
      style={{
        position:      'fixed',
        inset:         0,
        zIndex:        0,
        background:    '#050510',
        pointerEvents: isVisible ? 'auto' : 'none',
        opacity:       isVisible ? 1 : 0,
        visibility:    isVisible ? 'visible' : 'hidden',
        transition:    'opacity 0.4s ease, visibility 0.4s ease',
        willChange:    'opacity',
      }}
    >
      <Canvas
        style={{ pointerEvents: isVisible ? 'auto' : 'none', width: '100%', height: '100%' }}
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={[1, isMobile ? 1.0 : 1.5]}
        performance={{ min: 0.5 }}
        frameloop={tabVisible && (isVisible || isWarping) ? 'always' : 'never'}
        gl={{ powerPreference: 'high-performance', antialias: true, alpha: true }}
        onPointerMissed={() => onNodeClear?.()}
      >
        <ambientLight intensity={0.45} color="#1e103a" />
        <directionalLight position={[8, 12, 10]} intensity={2.2} color="#ffffff" />
        <pointLight position={[-6, -4, 4]} intensity={1.4} color="#8b5cf6" />
        <pointLight position={[5, -5, -4]} intensity={0.9} color="#38bdf8" />

        <AdaptiveDpr pixelated />
        <AdaptiveEvents />

        {/* Hyperspace Warp VFX & Fly-Through Camera */}
        <HyperspaceCameraRig isWarping={isWarping} toCreative={toCreative} isVisible={isVisible} />
        <HyperspaceTunnel isWarping={isWarping} toCreative={toCreative} />

        <MorphScene
          progressRef={progressRef}
          activeSection={activeSection}
          interactionEnabled={interactionEnabled}
          selectedNodeIndex={selectedNodeIndex}
          gyroTilt={gyroTilt}
          isMobile={isMobile}
          onNodeHover={onNodeHover}
          onNodeSelect={onNodeSelect}
        />
      </Canvas>
    </div>
  )
}