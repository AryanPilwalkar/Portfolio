// src/components/layout/CinematicQuantumPortal.jsx
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { playReactorHum, playSystemReadyChime, playModeSwitchSound } from '../../utils/audioFx'

export default function CinematicQuantumPortal({ isOpen, toCreative, onTransitionComplete }) {
  if (!isOpen) return null

  return (
    <CinematicQuantumPortalModal
      toCreative={toCreative}
      onTransitionComplete={onTransitionComplete}
    />
  )
}

function CinematicQuantumPortalModal({ toCreative, onTransitionComplete }) {
  const [stage, setStage] = useState('charging') // 'charging' | 'warp' | 'settling'
  const [telemetry, setTelemetry] = useState(() => 
    toCreative ? 'INITIALIZING QUANTUM CORE...' : 'REVERTING TO DATA MATRIX...'
  )

  useEffect(() => {
    playModeSwitchSound(toCreative)

    // Stage 1: Fast energy charge sound + telemetry
    const t1 = setTimeout(() => {
      setTelemetry(toCreative ? 'WARPING DIMENSIONAL MATRIX...' : 'COMPOSING TABULAR INTERFACE...')
      playReactorHum(75, false)
    }, 350)

    // Stage 2: Peak warp flash (execute actual React state toggle here behind the opaque veil)
    const t2 = setTimeout(() => {
      setStage('warp')
      playSystemReadyChime(false)
      onTransitionComplete?.()
    }, 750)

    // Stage 3: Smooth dissolve into the new mode
    const t3 = setTimeout(() => {
      setStage('settling')
    }, 1100)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [toCreative, onTransitionComplete])

  return createPortal(
    <AnimatePresence>
      <motion.div
        key="cinematic-portal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(5, 5, 16, 0.94)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          pointerEvents: 'all',
          userSelect: 'none',
        }}
      >
        {/* Ambient Radial Energy Bloom */}
        <motion.div
          animate={{
            scale: stage === 'warp' ? [1, 2.5, 3] : [0.85, 1.15, 0.95],
            opacity: stage === 'warp' ? [0.8, 1, 0] : [0.4, 0.7, 0.5],
          }}
          transition={{
            duration: stage === 'warp' ? 0.45 : 1.2,
            repeat: stage === 'warp' ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            width: 'min(500px, 80vw)',
            height: 'min(500px, 80vw)',
            borderRadius: '50%',
            background: toCreative
              ? 'radial-gradient(circle, rgba(124, 58, 237, 0.45) 0%, rgba(168, 85, 247, 0.15) 50%, transparent 75%)'
              : 'radial-gradient(circle, rgba(56, 189, 248, 0.45) 0%, rgba(14, 165, 233, 0.15) 50%, transparent 75%)',
            pointerEvents: 'none',
          }}
        />

        {/* Central Quantum Gyro Ring */}
        <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Orbital Ring 1 */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: toCreative ? 'rgba(168, 85, 247, 0.8) transparent' : 'rgba(56, 189, 248, 0.8) transparent',
              animation: 'orbitRing1 1.8s linear infinite',
            }}
          />

          {/* Orbital Ring 2 */}
          <div
            style={{
              position: 'absolute',
              inset: '12px',
              borderRadius: '50%',
              borderWidth: '2px',
              borderStyle: 'solid',
              borderColor: toCreative ? 'transparent rgba(196, 181, 253, 0.85)' : 'transparent rgba(125, 211, 252, 0.85)',
              animation: 'orbitRing2 1.3s linear infinite reverse',
            }}
          />

          {/* Pulsating Plasma Core */}
          <motion.div
            animate={{
              scale: [0.9, 1.2, 0.9],
              boxShadow: toCreative
                ? [
                    '0 0 20px rgba(124, 58, 237, 0.6)',
                    '0 0 45px rgba(168, 85, 247, 0.9)',
                    '0 0 20px rgba(124, 58, 237, 0.6)',
                  ]
                : [
                    '0 0 20px rgba(56, 189, 248, 0.6)',
                    '0 0 45px rgba(14, 165, 233, 0.9)',
                    '0 0 20px rgba(56, 189, 248, 0.6)',
                  ],
            }}
            transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: toCreative
                ? 'radial-gradient(circle at 35% 35%, #ffffff, #c084fc 45%, #7c3aed 90%)'
                : 'radial-gradient(circle at 35% 35%, #ffffff, #38bdf8 45%, #0284c7 90%)',
            }}
          />
        </div>

        {/* Telemetry Status Line */}
        <motion.div
          key={telemetry}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          style={{
            marginTop: '2.5rem',
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: '0.8rem',
            letterSpacing: '0.18em',
            color: toCreative ? '#c4b5fd' : '#38bdf8',
            textAlign: 'center',
            textShadow: toCreative ? '0 0 10px rgba(168, 85, 247, 0.5)' : '0 0 10px rgba(56, 189, 248, 0.5)',
          }}
        >
          {telemetry}
        </motion.div>

        {/* Energy Bar */}
        <div
          style={{
            marginTop: '1rem',
            width: '180px',
            height: '3px',
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '2px',
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.85, ease: 'easeInOut' }}
            style={{
              height: '100%',
              background: toCreative
                ? 'linear-gradient(90deg, #7c3aed, #c084fc, #ffffff)'
                : 'linear-gradient(90deg, #0284c7, #38bdf8, #ffffff)',
              boxShadow: toCreative ? '0 0 10px #c084fc' : '0 0 10px #38bdf8',
            }}
          />
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body
  )
}
