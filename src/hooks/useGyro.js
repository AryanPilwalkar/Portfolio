// src/hooks/useGyro.js

import { useEffect, useRef } from 'react'
import { useMode } from './useMode'
import { useReducedMotion } from 'framer-motion'

let globalTilt = { x: 0, y: 0 }
let isListening = false
let permissionRequested = false

function handleOrientation(event) {
  let { beta, gamma } = event
  if (beta === null || gamma === null) return

  // Constrain beta to [-90, 90]
  if (beta > 90) beta = 90
  if (beta < -90) beta = -90

  // Base reading angle (~40 degrees)
  let adjustedBeta = beta - 40

  // Max tilt angle 20 degrees
  const maxTilt = 20
  adjustedBeta = Math.max(-maxTilt, Math.min(maxTilt, adjustedBeta))
  let adjustedGamma = Math.max(-maxTilt, Math.min(maxTilt, gamma))

  globalTilt = {
    x: adjustedGamma / maxTilt,
    y: adjustedBeta / maxTilt
  }
}

function initGyro() {
  if (isListening) return
  
  if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
    if (!permissionRequested) {
      const request = () => {
        DeviceOrientationEvent.requestPermission()
          .then(permissionState => {
            if (permissionState === 'granted') {
              window.addEventListener('deviceorientation', handleOrientation)
              isListening = true
            }
          })
          .catch(console.error)
        permissionRequested = true
        document.removeEventListener('touchstart', request)
        document.removeEventListener('click', request)
      }
      document.addEventListener('touchstart', request, { once: true })
      document.addEventListener('click', request, { once: true })
    }
  } else {
    window.addEventListener('deviceorientation', handleOrientation)
    isListening = true
  }
}

export function useGyro(targetRef, multiplier = 3) {
  const { isCreative } = useMode()
  const shouldReduce = useReducedMotion()
  const requestRef = useRef()

  useEffect(() => {
    // Disable in Creative mode or if reduced motion is preferred
    if (isCreative || shouldReduce) return

    // Ensure we only init on touch devices to avoid unnecessary listeners on desktop
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0)
    if (!isTouchDevice) return

    initGyro()

    const targetEl = targetRef.current
    if (!targetEl) return

    let currentX = 0
    let currentY = 0
    let isVisible = false

    const update = () => {
      if (!isVisible) return
      if (globalTilt.x !== 0 && globalTilt.y !== 0) {
        // Smooth interpolation (lerp) to prevent jitter
        currentX += (globalTilt.x - currentX) * 0.08
        currentY += (globalTilt.y - currentY) * 0.08

        // Apply transform. rotateX for Y tilt, rotateY for X tilt.
        targetEl.style.transform = `perspective(800px) rotateX(${-currentY * multiplier}deg) rotateY(${currentX * multiplier}deg)`
        
        // Expose variables for CSS glow effects
        targetEl.style.setProperty('--tilt-x', currentX.toFixed(3))
        targetEl.style.setProperty('--tilt-y', currentY.toFixed(3))
      }
      requestRef.current = requestAnimationFrame(update)
    }

    let observer = null
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible) {
          if (!requestRef.current) {
            requestRef.current = requestAnimationFrame(update)
          }
        } else {
          if (requestRef.current) {
            cancelAnimationFrame(requestRef.current)
            requestRef.current = null
          }
        }
      }, { threshold: 0.05 })
      observer.observe(targetEl)
    } else {
      isVisible = true
      requestRef.current = requestAnimationFrame(update)
    }

    return () => {
      if (observer) observer.disconnect()
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current)
        requestRef.current = null
      }
      if (targetEl) {
        targetEl.style.transform = ''
      }
    }
  }, [isCreative, shouldReduce, targetRef, multiplier])
}
