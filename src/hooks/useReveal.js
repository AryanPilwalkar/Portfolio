// src/hooks/useReveal.js
// Centralised animation variants + prefers-reduced-motion guard.
// Every section imports from here so the motion feels cohesive but
// each can pass direction/delay overrides for variety.

import { useReducedMotion } from 'framer-motion'

// ─── Reduced-motion safe variants ────────────────────────────────────────────
const reducedVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.15 } },
}

// ─── Full variants ─────────────────────────────────────────────────────────
export const fadeUp = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export const fadeLeft = {
  hidden:  { opacity: 0, x: -22 },
  visible: { opacity: 1, x: 0,   transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export const fadeRight = {
  hidden:  { opacity: 0, x: 22 },
  visible: { opacity: 1, x: 0,  transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export const scaleIn = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1,    transition: { duration: 0.4,  ease: [0.34, 1.56, 0.64, 1] } },
}

// Stagger container — wraps children that each carry their own variant
export const staggerContainer = (staggerChildren = 0.09, delayChildren = 0) => ({
  hidden:  {},
  visible: { transition: { staggerChildren, delayChildren } },
})

// Shared static viewport observer config
export const VIEW_CONFIG = { once: true, margin: '-80px' }

const defaultVariantSet = { fadeUp, fadeLeft, fadeRight, scaleIn, staggerContainer }
const reducedVariantSet = {
  fadeUp:           reducedVariants,
  fadeLeft:         reducedVariants,
  fadeRight:        reducedVariants,
  scaleIn:          reducedVariants,
  staggerContainer: () => ({ hidden: {}, visible: {} }),
}

// ─── Hook: returns the correct variant set respecting reduced-motion ─────────
export function useMotionVariants() {
  const reduce = useReducedMotion()
  return reduce ? reducedVariantSet : defaultVariantSet
}
