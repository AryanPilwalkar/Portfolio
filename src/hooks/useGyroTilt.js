// src/hooks/useGyroTilt.js
// Returns a stable ref { current: { x, y } } normalised −1…1, updated via deviceorientation.
// x = left/right tilt, y = forward/back tilt.
// Keeps { x:0, y:0 } on desktop or when permission denied.
// Uses refs instead of React state to avoid triggering 30Hz top-level re-renders on mobile.

import { useEffect, useRef } from 'react'

export function useGyroTilt() {
  const tiltRef   = useRef({ x: 0, y: 0 })
  const rawRef    = useRef({ x: 0, y: 0 })
  const rafRef    = useRef(null)

  useEffect(() => {
    // Only relevant on touch devices
    const isTouch =
      'ontouchstart' in window || (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0)
    if (!isTouch) return

    const MAX_TILT = 18 // degrees — tighter range than card tilt

    const handleOrientation = (e) => {
      let { beta, gamma } = e
      if (beta === null || gamma === null) return

      // Clamp beta to ±90
      beta = Math.max(-90, Math.min(90, beta))

      // Adjust for natural hold angle (~40°)
      const adjBeta  = Math.max(-MAX_TILT, Math.min(MAX_TILT, beta - 40))
      const adjGamma = Math.max(-MAX_TILT, Math.min(MAX_TILT, gamma))

      rawRef.current = {
        x: adjGamma / MAX_TILT,
        y: adjBeta  / MAX_TILT,
      }
    }

    // Smooth raw values directly in the ref for high-performance reading in Three.js
    const tick = () => {
      const s = tiltRef.current
      const r = rawRef.current

      s.x += (r.x - s.x) * 0.06
      s.y += (r.y - s.y) * 0.06

      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    // iOS 13+ requires permission
    if (
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function'
    ) {
      const request = () => {
        DeviceOrientationEvent.requestPermission()
          .then(state => {
            if (state === 'granted') {
              window.addEventListener('deviceorientation', handleOrientation)
            }
          })
          .catch(() => {})
      }
      document.addEventListener('touchstart', request, { once: true })
      document.addEventListener('click',      request, { once: true })
    } else {
      window.addEventListener('deviceorientation', handleOrientation)
    }

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
      window.removeEventListener('deviceorientation', handleOrientation)
    }
  }, [])

  return tiltRef
}
