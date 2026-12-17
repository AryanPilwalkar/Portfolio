// src/context/ModeContext.jsx

import { useEffect, useState } from 'react'
import { ModeContext } from './modeContextInstance'

/**
 * Heuristic: treat device as "slow" if it has ≤2 CPU cores or ≤2 GB RAM.
 * Both APIs are optional — fall back to false (assume capable) if unavailable.
 */
function isSlowDevice() {
  const cores  = navigator.hardwareConcurrency ?? 8
  const memory = navigator.deviceMemory       ?? 8   // GB, Chrome only
  return cores <= 2 || memory <= 2
}

export function ModeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    return localStorage.getItem('portfolioMode') || 'da'
  })
  const [isWarping, setIsWarping] = useState(false)
  const [targetMode, setTargetMode] = useState(mode)

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode)
    localStorage.setItem('portfolioMode', mode)
  }, [mode])

  const toggleMode = () => {
    const next = mode === 'da' ? 'creative' : 'da'
    setTargetMode(next)
    setIsWarping(true)

    // Complete mode swap at peak of warp punch
    setTimeout(() => {
      setMode(next)
    }, 450)

    // Settle camera and warp tunnel
    setTimeout(() => {
      setIsWarping(false)
    }, 1150)
  }

  return (
    <ModeContext.Provider
      value={{
        mode,
        toggleMode,
        isCreative: mode === 'creative',
        isWarping,
        toCreative: targetMode === 'creative',
        isSlowDevice,
      }}
    >
      {children}
    </ModeContext.Provider>
  )
}
