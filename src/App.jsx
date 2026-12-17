// src/App.jsx
import {
  lazy, Suspense, useState, useCallback,
  useEffect, useRef,
} from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

import Navbar            from './components/layout/Navbar'
import Hero              from './components/sections/Hero'
import About             from './components/sections/About'
import Skills            from './components/sections/Skills'
import Projects          from './components/sections/Projects'
import Contact           from './components/sections/Contact'
import HeroSceneFallback from './components/three/HeroSceneFallback'
import QuantumPreloader   from './components/layout/QuantumPreloader'
import { useMode }       from './hooks/useMode'
import { useGyroTilt }   from './hooks/useGyroTilt'
import { SECTION_NODE_DATA } from './data/creativeNodeData'
import { prefetch3DScene } from './utils/prefetch3D'
import {
  playNodeHoverPing,
  playCardSelectSound,
  playSectionMilestoneSound,
} from './utils/audioFx'

const ScrollConstellation = lazy(() =>
  import('./components/three/ScrollConstellation')
)

// ── Creative flow: 5 sections (Hero → About → Skills → Projects → Contact) ───
const CREATIVE_SECTIONS = ['hero', 'about', 'skills', 'projects', 'contact']

const LABELS = {
  hero:     'SYSTEM_INIT',
  about:    'ORIGIN',
  skills:   'CAPACITY',
  projects: 'OUTPUT',
  contact:  'CONVERGENCE',
}

const LOCKED_SECTIONS = new Set(['about', 'skills', 'projects', 'contact'])

const PAUSE_MS      = 5000
const TRANSITION_MS = 1500

function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)) }

// ─────────────────────────────────────────────────────────────────────────────
// Build card from node payload + real data
// ─────────────────────────────────────────────────────────────────────────────
function buildCard(payload, pinned = false) {
  if (!payload) return null
  const { nodeIndex, slot, screen, section } = payload
  const data = SECTION_NODE_DATA[section]
  if (!data || !screen) return null
  const entry = data[slot % data.length]
  return {
    nodeIndex, slot, section, pinned,
    label:  entry.label,
    body:   entry.body,
    detail: entry.detail ?? null,
    url:    entry.url    ?? null,
    x:      screen.x,
    y:      screen.y,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Section label (centre of screen)
// ─────────────────────────────────────────────────────────────────────────────
function CreativeStage({ activeIndex }) {
  const id = CREATIVE_SECTIONS[activeIndex]
  return (
    <div style={{
      position:       'fixed', inset: 0, zIndex: 1,
      pointerEvents:  'none',
      display:        'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <AnimatePresence mode="wait">
        <motion.div key={id}
          initial={{ opacity: 0, filter: 'blur(4px)', y: 16 }}
          animate={{ opacity: 0.11, filter: 'blur(0px)', y: 0 }}
          exit={{    opacity: 0,    filter: 'blur(4px)', y: -14 }}
          transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            fontFamily:    'var(--font-heading, monospace)',
            fontSize:      'clamp(1.1rem, 4.5vw, 3.5rem)',
            letterSpacing: '0.5em',
            textTransform: 'uppercase',
            color:         'var(--color-text, #fff)',
            textAlign:     'center',
            paddingLeft:   '0.5em',
            userSelect:    'none',
          }}
        >
          {LABELS[id]}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Section pause overlay
// ─────────────────────────────────────────────────────────────────────────────
function SectionPauseOverlay({ lockInfo }) {
  return (
    <AnimatePresence>
      {lockInfo && (
        <motion.div key={lockInfo.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1,  y: 0  }}
          exit={{    opacity: 0,  y: 12 }}
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          aria-live="polite"
          style={{
            position:      'fixed',
            left: '50%', bottom: '3.25rem',
            transform:     'translateX(-50%)',
            zIndex:        40,
            pointerEvents: 'none',
            textAlign:     'center',
            userSelect:    'none',
          }}
        >
          <p style={{
            margin:        0,
            fontFamily:    'var(--font-heading, monospace)',
            fontSize:      'clamp(0.6rem, 1.3vw, 0.75rem)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color:         'rgba(196,181,253,0.85)',
          }}>
            Click on nodes to reveal information
          </p>

          {/* Countdown bar */}
          <div style={{
            width: '80px', height: '1px', margin: '0.85rem auto 0.5rem',
            background: 'rgba(124,58,237,0.25)', overflow: 'hidden',
            borderRadius: '99px',
          }}>
            <motion.div
              initial={{ scaleX: 1 }} animate={{ scaleX: 0 }}
              transition={{ duration: PAUSE_MS / 1000, ease: 'linear' }}
              style={{
                width: '100%', height: '100%',
                background: 'rgba(196,181,253,0.72)',
                transformOrigin: 'left',
              }}
            />
          </div>

          <motion.span
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              fontFamily:    'var(--font-heading, monospace)',
              fontSize:      '0.5rem',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color:         'rgba(196,181,253,0.45)',
            }}
          >
            scroll unlocks after pause
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Node info card
// ─────────────────────────────────────────────────────────────────────────────
function NodeInfoCard({ card, onClose }) {
  const vw   = typeof window !== 'undefined' ? window.innerWidth  : 1200
  const vh   = typeof window !== 'undefined' ? window.innerHeight : 800
  const left = card ? clamp(card.x + 20, 12, vw - 248) : 0
  const top  = card ? clamp(card.y - 60, 12, vh - 160) : 0

  return (
    <AnimatePresence>
      {card && (
        <motion.div
          key={`${card.section}-${card.nodeIndex}`}
          initial={{ opacity: 0, scale: 0.9, y: 8 }}
          animate={{ opacity: 1, scale: 1,   y: 0 }}
          exit={{    opacity: 0, scale: 0.9, y: 8 }}
          transition={{ duration: 0.22, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            position:       'fixed',
            left, top,
            zIndex:         70,
            width:          'clamp(190px, 28vw, 240px)',
            padding:        '0.9rem 1.1rem',
            borderRadius:   '12px',
            border:         card.pinned
              ? '1px solid rgba(196,181,253,0.55)'
              : '1px solid rgba(124,58,237,0.32)',
            background:     'rgba(5,5,16,0.93)',
            boxShadow:      card.pinned
              ? '0 0 32px rgba(124,58,237,0.30)'
              : '0 0 18px rgba(124,58,237,0.18)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            pointerEvents:  'auto',
          }}
        >
          {/* Label */}
          <p style={{
            margin:        '0 1.5rem 0.3rem 0',
            fontFamily:    'var(--font-heading, monospace)',
            fontSize:      '0.7rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color:         '#c4b5fd',
          }}>
            {card.label}
          </p>

          {/* Body */}
          <p style={{
            margin:     '0 0 0.3rem',
            fontFamily: 'var(--font-body, sans-serif)',
            fontSize:   'clamp(0.78rem, 1.8vw, 0.86rem)',
            lineHeight: 1.55,
            color:      'rgba(255,255,255,0.78)',
          }}>
            {card.body}
          </p>

          {/* Detail line (category / tools / extra) */}
          {card.detail && (
            <p style={{
              margin:        0,
              fontFamily:    'var(--font-heading, monospace)',
              fontSize:      '0.62rem',
              letterSpacing: '0.08em',
              color:         'rgba(196,181,253,0.5)',
            }}>
              {card.detail}
            </p>
          )}

          {/* External link for projects */}
          {card.url && (
            <a
              href={card.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display:       'inline-block',
                marginTop:     '0.6rem',
                fontFamily:    'var(--font-heading, monospace)',
                fontSize:      '0.62rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color:         '#a78bfa',
                textDecoration: 'none',
              }}
            >
              View project →
            </a>
          )}

          {/* Close button (pinned only) */}
          {card.pinned && (
            <button onClick={onClose} aria-label="Close"
              style={{
                position:   'absolute', top: '0.45rem', right: '0.55rem',
                border:     0, background: 'transparent',
                color:      'rgba(196,181,253,0.55)',
                cursor:     'pointer', fontSize: '0.78rem', lineHeight: 1,
              }}
            >✕</button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Navigation dots (bottom right — shows which section)
// ─────────────────────────────────────────────────────────────────────────────
function SectionDots({ activeIndex, total, onSelect }) {
  return (
    <nav
      aria-label="Section navigation"
      style={{
        position:      'fixed',
        right:         '1.5rem',
        top:           '50%',
        transform:     'translateY(-50%)',
        zIndex:        35,
        display:       'flex',
        flexDirection: 'column',
        gap:           '0.6rem',
        pointerEvents: 'auto',
      }}
    >
      {Array.from({ length: total }).map((_, i) => {
        const isActive = i === activeIndex
        return (
          <button
            key={i}
            onClick={() => onSelect?.(i)}
            aria-label={`Jump to section ${i + 1}`}
            aria-current={isActive ? 'step' : undefined}
            style={{
              padding: '6px',
              margin: '-6px 0',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width:        isActive ? '8px' : '5px',
                height:       isActive ? '8px' : '5px',
                borderRadius: '50%',
                background:   isActive
                  ? 'rgba(196,181,253,0.95)'
                  : 'rgba(196,181,253,0.28)',
                boxShadow:    isActive ? '0 0 8px rgba(196,181,253,0.6)' : 'none',
                transition:   'all 0.25s ease',
              }}
            />
          </button>
        )
      })}
    </nav>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const { isCreative, isWarping, toCreative } = useMode()
  const shouldReduce   = useReducedMotion()
  const gyroTilt       = useGyroTilt()   // { x, y } for star parallax

  // Option A: Normal site renders instantly without blocking on entry.
  // Preloader is only used if 3D mode is toggled before background loading finishes.
  const [isLoading,      setIsLoading]      = useState(false)
  const [activeIndex,    setActiveIndex]    = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [lockInfo,        setLockInfo]        = useState(null)
  const [hoverCard,       setHoverCard]       = useState(null)
  const [selectedCard,    setSelectedCard]    = useState(null)

  const activeRef        = useRef(0)
  const lockedRef        = useRef(false)
  const transitioningRef = useRef(false)
  const cooldownRef      = useRef(false)

  const lockTimerRef       = useRef(null)
  const transitionTimerRef = useRef(null)
  const cooldownTimerRef   = useRef(null)
  const touchStartYRef     = useRef(0)

  const activeSection = CREATIVE_SECTIONS[activeIndex]
  const activeCard    = selectedCard || hoverCard

  const isMobile =
    typeof navigator !== 'undefined' &&
    (navigator.maxTouchPoints > 0 || 'ontouchstart' in window)

  const isSlowDevice =
    typeof navigator !== 'undefined' &&
    navigator.hardwareConcurrency != null &&
    navigator.hardwareConcurrency < 4

  const show3D = !shouldReduce && !isSlowDevice

  // ── Parallel Background Prefetching ───────────────────────────────────────
  // Silently downloads Three.js and the 3D Constellation scene while the user reads
  // the normal Data Analyst portfolio during idle CPU cycles.
  useEffect(() => {
    if (!shouldReduce && !isSlowDevice) {
      prefetch3DScene()
    }
  }, [shouldReduce, isSlowDevice])

  const clearCards = useCallback(() => {
    setHoverCard(null)
    setSelectedCard(null)
  }, [])

  const releaseLock = useCallback(() => {
    if (!lockedRef.current) return
    lockedRef.current = false
    setLockInfo(null)
    clearTimeout(lockTimerRef.current)

    cooldownRef.current = true
    clearTimeout(cooldownTimerRef.current)
    cooldownTimerRef.current = setTimeout(() => {
      cooldownRef.current = false
    }, 220)
  }, [])

  const engageLock = useCallback(index => {
    const id = CREATIVE_SECTIONS[index]
    if (!LOCKED_SECTIONS.has(id)) return
    lockedRef.current = true
    setLockInfo({ id, index })
    clearTimeout(lockTimerRef.current)
    lockTimerRef.current = setTimeout(releaseLock, PAUSE_MS)
  }, [releaseLock])

  const jumpToSection = useCallback(targetIndex => {
    if (!isCreative) return
    if (transitioningRef.current) return
    const next = clamp(targetIndex, 0, CREATIVE_SECTIONS.length - 1)
    if (next === activeRef.current) return

    releaseLock()
    clearCards()
    playSectionMilestoneSound(next)
    transitioningRef.current = true
    setIsTransitioning(true)
    activeRef.current = next
    setActiveIndex(next)

    clearTimeout(transitionTimerRef.current)
    transitionTimerRef.current = setTimeout(() => {
      transitioningRef.current = false
      setIsTransitioning(false)
      if (LOCKED_SECTIONS.has(CREATIVE_SECTIONS[next])) {
        engageLock(next)
      }
    }, TRANSITION_MS)
  }, [clearCards, engageLock, isCreative, releaseLock])

  const requestMove = useCallback(dir => {
    if (!isCreative)               return
    if (transitioningRef.current)  return
    if (cooldownRef.current)       return

    // If section pause is active, deliberate user scroll unlocks immediately
    if (lockedRef.current) {
      releaseLock()
      return
    }

    const next = clamp(activeRef.current + dir, 0, CREATIVE_SECTIONS.length - 1)
    if (next === activeRef.current) return

    clearCards()
    playSectionMilestoneSound(next)
    transitioningRef.current = true
    setIsTransitioning(true)
    activeRef.current = next
    setActiveIndex(next)

    clearTimeout(transitionTimerRef.current)
    transitionTimerRef.current = setTimeout(() => {
      transitioningRef.current = false
      setIsTransitioning(false)
      if (LOCKED_SECTIONS.has(CREATIVE_SECTIONS[next])) {
        engageLock(next)
      }
    }, TRANSITION_MS)
  }, [clearCards, engageLock, isCreative, releaseLock])

  // ── Input capture ─────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isCreative) return

    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    const prevBodyHeight   = document.body.style.height
    const prevTouchAction  = document.body.style.touchAction

    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow             = 'hidden'
    document.body.style.height               = '100dvh'
    document.body.style.touchAction          = 'none'

    const onWheel = e => {
      e.preventDefault()
      if (Math.abs(e.deltaY) < 8) return
      requestMove(e.deltaY > 0 ? 1 : -1)
    }

    const onTouchStart = e => {
      touchStartYRef.current = e.touches[0]?.clientY ?? 0
    }

    const onTouchMove = e => {
      if (e.target && e.target.closest && e.target.closest('a, button, [role="button"], input, textarea')) return
      e.preventDefault()
      const y     = e.touches[0]?.clientY ?? touchStartYRef.current
      const delta = touchStartYRef.current - y
      if (Math.abs(delta) > 32) {
        requestMove(delta > 0 ? 1 : -1)
        touchStartYRef.current = y
      }
    }

    const onKeyDown = e => {
      if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault(); requestMove(1)
      }
      if (['ArrowUp', 'PageUp'].includes(e.key)) {
        e.preventDefault(); requestMove(-1)
      }
    }

    window.addEventListener('wheel',      onWheel,      { passive: false, capture: true })
    window.addEventListener('touchstart', onTouchStart, { passive: false, capture: true })
    window.addEventListener('touchmove',  onTouchMove,  { passive: false, capture: true })
    window.addEventListener('keydown',    onKeyDown,    { capture: true })

    return () => {
      window.removeEventListener('wheel',      onWheel,      { capture: true })
      window.removeEventListener('touchstart', onTouchStart, { capture: true })
      window.removeEventListener('touchmove',  onTouchMove,  { capture: true })
      window.removeEventListener('keydown',    onKeyDown,    { capture: true })

      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow             = prevBodyOverflow
      document.body.style.height               = prevBodyHeight
      document.body.style.touchAction          = prevTouchAction

      clearTimeout(lockTimerRef.current)
      clearTimeout(transitionTimerRef.current)
      clearTimeout(cooldownTimerRef.current)
      lockedRef.current        = false
      transitioningRef.current = false
      cooldownRef.current      = false
    }
  }, [isCreative, requestMove])

  // ── Node callbacks ────────────────────────────────────────────────────────
  const onNodeHover = useCallback(payload => {
    if (payload) playNodeHoverPing()
    setHoverCard(payload ? buildCard(payload, false) : null)
  }, [])

  const onNodeSelect = useCallback(payload => {
    if (!payload) { setSelectedCard(null); return }
    playCardSelectSound()
    setSelectedCard(buildCard(payload, true))
    setHoverCard(null)
    if (lockedRef.current) releaseLock()
  }, [releaseLock])

  const onNodeClear = useCallback(() => {
    setSelectedCard(null)
  }, [])

  const handleNavNavigate = useCallback(id => {
    const sectionIndex = CREATIVE_SECTIONS.indexOf(id)
    if (sectionIndex !== -1) {
      jumpToSection(sectionIndex)
    }
  }, [jumpToSection])

  return (
    <>
      {isLoading && (
        <QuantumPreloader onComplete={() => setIsLoading(false)} />
      )}

      <Navbar onNavigate={handleNavNavigate} activeCreativeSection={activeSection} />

      {/* ── Persistent WebGL Canvas (Pre-warmed in background for 0ms lag mode switch) ── */}
      {show3D ? (
        <Suspense fallback={isCreative ? <HeroSceneFallback /> : null}>
          <ScrollConstellation
            activeIndex={activeIndex}
            activeSection={activeSection}
            interactionEnabled={
              isCreative && !isTransitioning && !isWarping && LOCKED_SECTIONS.has(activeSection)
            }
            selectedNodeIndex={selectedCard?.nodeIndex ?? null}
            gyroTilt={gyroTilt}
            isMobile={isMobile}
            isVisible={isCreative || isWarping}
            isWarping={isWarping}
            toCreative={toCreative}
            onNodeHover={onNodeHover}
            onNodeSelect={onNodeSelect}
            onNodeClear={onNodeClear}
          />
        </Suspense>
      ) : (
        isCreative && <HeroSceneFallback />
      )}

      {/* ── Creative HUD Overlays ── */}
      {isCreative && (
        <>
          <CreativeStage activeIndex={activeIndex} />
          <SectionPauseOverlay lockInfo={lockInfo} />
          <SectionDots
            activeIndex={activeIndex}
            total={CREATIVE_SECTIONS.length}
            onSelect={jumpToSection}
          />
          <NodeInfoCard
            card={activeCard}
            onClose={() => { setSelectedCard(null); setHoverCard(null) }}
          />
        </>
      )}

      {/* ── Normal Data Analyst Portfolio ── */}
      <main
        style={{
          display: isCreative && !isWarping ? 'none' : 'block',
          position: 'relative',
          zIndex: 1,
          opacity: isCreative ? 0 : 1,
          transition: 'opacity 0.45s ease',
          pointerEvents: isCreative || isWarping ? 'none' : 'auto',
        }}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  )
}