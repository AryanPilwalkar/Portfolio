// src/utils/prefetch3D.js

let prefetchPromise = null

/**
 * Prefetches the heavy 3D constellation module in the background
 * during idle CPU cycles without blocking page rendering or interaction.
 */
export function prefetch3DScene() {
  if (prefetchPromise) return prefetchPromise

  const loadModule = () => {
    prefetchPromise = import('../components/three/ScrollConstellation').catch(err => {
      console.warn('Background prefetch of 3D scene failed, will retry on demand:', err)
      prefetchPromise = null
    })
    return prefetchPromise
  }

  // Use requestIdleCallback if supported, otherwise fallback to setTimeout with a delay
  if (typeof window !== 'undefined') {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => loadModule(), { timeout: 3500 })
    } else {
      setTimeout(loadModule, 1200)
    }
  }

  return prefetchPromise
}

