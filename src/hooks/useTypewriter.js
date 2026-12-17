// src/hooks/useTypewriter.js
//
// Smooth looping typewriter hook.
// Behavior: type full text → pause → delete → pause → repeat
//
// Returns: { displayed }
// Blinking cursor is handled via CSS compositor animations to prevent React re-render thrashing.

import { useEffect, useState } from 'react'

export function useTypewriter(text, {
  typeSpeed = 80,
  deleteSpeed = 45,
  pauseAfterType = 2000,
  pauseAfterDelete = 500,
  enabled = true,
} = {}) {
  const [displayed, setDisplayed] = useState(() => (enabled ? '' : text))

  useEffect(() => {
    if (!enabled) return

    let idx = 0
    let deleting = false
    let timeoutId

    const tick = () => {
      if (!deleting) {
        // Typing phase
        if (idx < text.length) {
          idx++
          setDisplayed(text.slice(0, idx))
          // Slight natural variance: random ±20ms jitter
          const jitter = (Math.random() - 0.5) * 40
          timeoutId = setTimeout(tick, typeSpeed + jitter)
        } else {
          // Fully typed — pause, then start deleting
          timeoutId = setTimeout(() => {
            deleting = true
            tick()
          }, pauseAfterType)
        }
      } else {
        // Deleting phase
        if (idx > 0) {
          idx--
          setDisplayed(text.slice(0, idx))
          timeoutId = setTimeout(tick, deleteSpeed)
        } else {
          // Fully deleted — pause, then start typing again
          deleting = false
          timeoutId = setTimeout(tick, pauseAfterDelete)
        }
      }
    }

    // Small initial delay so the page entrance animation finishes first
    timeoutId = setTimeout(tick, 900)

    return () => clearTimeout(timeoutId)
  }, [text, typeSpeed, deleteSpeed, pauseAfterType, pauseAfterDelete, enabled])

  return { displayed: enabled ? displayed : text }
}
