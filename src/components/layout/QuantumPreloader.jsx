// src/components/layout/QuantumPreloader.jsx
import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { playReactorHum, playSystemReadyChime } from '../../utils/audioFx'

const TELEMETRY_STEPS = [
  { at: 0,   text: 'INITIALIZING QUANTUM CORE...' },
  { at: 20,  text: 'ALLOCATING THREE.JS GPU BUFFERS...' },
  { at: 45,  text: 'COMPILING CONSTELLATION SHADERS...' },
  { at: 70,  text: 'CALIBRATING 5-STAGE MORPH KEYFRAMES...' },
  { at: 90,  text: 'SYNCHRONIZING ORBITAL TRAJECTORIES...' },
  { at: 100, text: 'SYSTEM READY // INITIATING PORTFOLIO' },
]

export default function QuantumPreloader({ onComplete }) {
  const shouldReduce = useReducedMotion()
  const [progress, setProgress] = useState(() => (shouldReduce ? 100 : 0))
  const [isMuted, setIsMuted] = useState(false)
  const [isWarping, setIsWarping] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (shouldReduce) {
      const t = setTimeout(() => onComplete?.(), 400)
      return () => clearTimeout(t)
    }

    let current = 0
    intervalRef.current = setInterval(() => {
      // Natural logarithmic charging curve
      const step = current < 60 ? Math.random() * 4 + 2 : Math.random() * 3 + 1
      current = Math.min(100, Math.round(current + step))
      setProgress(current)

      // Synthesize ambient sound every ~15%
      if (current % 12 < 3 && current < 98) {
        playReactorHum(current, isMuted)
      }

      if (current >= 100) {
        clearInterval(intervalRef.current)
        playSystemReadyChime(isMuted)
        setIsWarping(true)
        setTimeout(() => {
          onComplete?.()
        }, 650)
      }
    }, 40)

    return () => clearInterval(intervalRef.current)
  }, [onComplete, shouldReduce, isMuted])

  // Get current telemetry line
  const activeLog = [...TELEMETRY_STEPS].reverse().find(s => progress >= s.at)?.text ?? 'INITIALIZING...'

  return (
    <AnimatePresence>
      <motion.div
        key="quantum-preloader"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999999,
          background: '#050510',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          userSelect: 'none',
        }}
      >
        {/* Background ambient radial grid */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(124, 58, 237, 0.14) 0%, transparent 70%),' +
              'radial-gradient(ellipse 35% 35% at 50% 50%, rgba(56, 189, 248, 0.12) 0%, transparent 60%)',
            pointerEvents: 'none',
          }}
        />

        {/* Audio Mute/Unmute Toggle */}
        <button
          type="button"
          onClick={() => setIsMuted(m => !m)}
          aria-label={isMuted ? 'Unmute loading sound effects' : 'Mute loading sound effects'}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1.5rem',
            zIndex: 10,
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '6px',
            padding: '0.4rem 0.8rem',
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: '0.72rem',
            color: isMuted ? 'rgba(255, 255, 255, 0.45)' : 'var(--color-accent, #38BDF8)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          {isMuted ? '🔇 AUDIO: OFF' : '🔈 AUDIO: ON'}
        </button>

        {/* Top telemetry tag */}
        <div style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <span style={{
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: '0.72rem',
            letterSpacing: '0.2em',
            color: 'var(--color-accent, #38BDF8)',
            textTransform: 'uppercase',
            opacity: 0.85,
          }}>
            [ SYSTEM BOOT // QUANTUM CORE ]
          </span>
        </div>

        {/* ── Center 3D Quantum Reactor & Gyroscopic Orbital Rings ── */}
        <div
          style={{
            position: 'relative',
            width: '260px',
            height: '260px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            perspective: '1000px',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Orbital Ring 1 */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: '210px',
              height: '210px',
              borderRadius: '50%',
              borderWidth: '1.5px',
              borderStyle: 'solid',
              borderColor: 'transparent rgba(56, 189, 248, 0.65) rgba(56, 189, 248, 0.95)',
              boxShadow: '0 0 15px rgba(56, 189, 248, 0.3)',
              animation: 'orbitRing1 4.5s linear infinite',
            }}
          />

          {/* Orbital Ring 2 (Counter-rotating) */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: '240px',
              height: '240px',
              borderRadius: '50%',
              borderWidth: '1.5px',
              borderStyle: 'dashed',
              borderRightColor: 'rgba(167, 139, 250, 0.65)',
              borderTopColor: 'rgba(167, 139, 250, 0.65)',
              borderBottomColor: 'rgba(167, 139, 250, 0.65)',
              borderLeftColor: 'transparent',
              boxShadow: '0 0 18px rgba(167, 139, 250, 0.35)',
              animation: 'orbitRing2 6s linear infinite',
            }}
          />

          {/* Orbital Ring 3 (Equatorial tilt) */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              border: '1.5px solid rgba(196, 181, 253, 0.45)',
              animation: 'orbitRing3 3.8s linear infinite',
            }}
          />

          {/* Central Pulsating Plasma Core */}
          <motion.div
            animate={isWarping ? { scale: [1, 25], opacity: [1, 0] } : {}}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            style={{
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #38bdf8 30%, #7c3aed 70%, #1e103a 100%)',
              boxShadow: '0 0 25px 5px rgba(56, 189, 248, 0.7), inset 0 0 15px rgba(255, 255, 255, 0.8)',
              animation: 'reactorPulse 2s ease-in-out infinite',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Inner core glyph */}
            <span
              style={{
                fontFamily: 'var(--font-mono, monospace)',
                fontSize: '0.8rem',
                fontWeight: 700,
                color: '#ffffff',
                textShadow: '0 0 8px #ffffff',
                letterSpacing: '-0.02em',
              }}
            >
              {progress}%
            </span>
          </motion.div>
        </div>

        {/* ── Telemetry & Progress Readout ── */}
        <div
          style={{
            marginTop: '2.75rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.8rem',
            width: 'min(360px, 90vw)',
          }}
        >
          {/* Active diagnostic step line */}
          <p
            style={{
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.75rem',
              color: 'var(--color-muted, #94A3B8)',
              letterSpacing: '0.06em',
              textAlign: 'center',
              minHeight: '1.2em',
            }}
          >
            {activeLog}
          </p>

          {/* Segmented Energy Bar */}
          <div
            style={{
              width: '100%',
              height: '4px',
              background: 'rgba(255, 255, 255, 0.08)',
              borderRadius: '2px',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <motion.div
              style={{
                height: '100%',
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #7c3aed 0%, #38bdf8 100%)',
                boxShadow: '0 0 10px rgba(56, 189, 248, 0.8)',
                transition: 'width 0.1s linear',
              }}
            />
          </div>

          {/* Metric footer coordinates */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              width: '100%',
              fontFamily: 'var(--font-mono, monospace)',
              fontSize: '0.65rem',
              color: 'rgba(255, 255, 255, 0.35)',
              letterSpacing: '0.08em',
            }}
          >
            <span>STATUS: CHARGING</span>
            <span>MEM: 60FPS STABLE</span>
            <span>NODES: 90 / 90</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
