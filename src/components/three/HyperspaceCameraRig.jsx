// src/components/three/HyperspaceCameraRig.jsx
import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import gsap from 'gsap'

/**
 * Hyperspace Fly-Through Camera Controller.
 * On transition to creative mode, the camera accelerates from z=38 down to z=10 with FOV warp.
 * On transition to DA mode, it zooms smoothly back out.
 */
export function HyperspaceCameraRig({ isWarping, toCreative, isVisible }) {
  const warpState = useRef({
    z: isVisible ? 10 : 38,
    fov: 45,
    needsProjectionUpdate: false,
  })

  useEffect(() => {
    if (!isWarping) return

    const targetZ = toCreative ? 10 : 38
    const startZ = toCreative ? 40 : 10
    warpState.current.z = startZ

    const tl = gsap.timeline()

    // 1. Extreme FOV warp compression (speed tunnel effect)
    tl.to(warpState.current, {
      fov: toCreative ? 75 : 55,
      duration: 0.45,
      ease: 'power2.in',
      onUpdate: () => {
        warpState.current.needsProjectionUpdate = true
      },
    })

    // 2. High-speed positional punch
    tl.to(
      warpState.current,
      {
        z: targetZ,
        duration: 0.95,
        ease: 'expo.out',
      },
      '-=0.2'
    )

    // 3. FOV snaps back to cinema calm 45
    tl.to(
      warpState.current,
      {
        fov: 45,
        duration: 0.55,
        ease: 'power3.out',
        onUpdate: () => {
          warpState.current.needsProjectionUpdate = true
        },
      },
      '-=0.45'
    )

    return () => tl.kill()
  }, [isWarping, toCreative])

  useFrame(state => {
    if (isWarping) {
      state.camera.position.z = warpState.current.z
      if (warpState.current.needsProjectionUpdate) {
        state.camera.fov = warpState.current.fov
        state.camera.updateProjectionMatrix()
        warpState.current.needsProjectionUpdate = false
      }
    }
  })

  return null
}
