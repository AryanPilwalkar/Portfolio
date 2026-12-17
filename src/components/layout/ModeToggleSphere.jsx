// src/components/layout/ModeToggleSphere.jsx
import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useMode } from '../../hooks/useMode'
import { prefetch3DScene } from '../../utils/prefetch3D'

export default function ModeToggleSphere() {
  const { isCreative, toggleMode, isWarping } = useMode()
  const sphereRef = useRef(null)
  const shouldReduce = useReducedMotion()

  // Eagerly prefetch if hovered before click
  const handleMouseEnter = () => {
    if (!isCreative) {
      prefetch3DScene()
    }
  }

  const handleClick = () => {
    if (isWarping) return

    // Ensure 3D assets are fetching immediately on toggle
    if (!isCreative) {
      prefetch3DScene()
    }

    toggleMode()
  }

  return (
    <>
      <div 
        className="relative flex items-center group" 
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onFocus={handleMouseEnter}
        style={{ cursor: isWarping ? 'wait' : 'pointer', outline: 'none' }}
        title={isCreative ? 'Switch to Dedicated Analyst Mode' : 'Switch to Creative 3D Mode'}
        aria-label={isCreative ? 'Switch to Dedicated Analyst Mode' : 'Switch to Creative 3D Mode'}
      >
        {/* HUD Tooltip */}
        <div 
          className="toggle-tooltip"
          style={{
            position: 'absolute',
            right: 'calc(100% + 14px)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            fontSize: '0.72rem',
            letterSpacing: '0.08em',
            fontFamily: 'var(--font-mono, monospace)',
            color: isCreative ? '#c4b5fd' : '#38bdf8',
            background: 'rgba(10, 15, 30, 0.92)',
            padding: '4px 10px',
            borderRadius: '6px',
            border: isCreative 
              ? '1px solid rgba(124, 58, 237, 0.35)' 
              : '1px solid rgba(56, 189, 248, 0.35)',
            boxShadow: isCreative
              ? '0 0 12px rgba(124, 58, 237, 0.25)'
              : '0 0 12px rgba(56, 189, 248, 0.25)',
            backdropFilter: 'blur(8px)',
          }}
        >
          {isCreative ? '[ MODE: 3D CONSTELLATION ]' : '[ MODE: DEDICATED ANALYST ]'}
        </div>
        
        {/* ── 3D Quantum Orb Button ── */}
        <motion.div
          ref={sphereRef}
          animate={{
            scale: isWarping ? [1, 1.35, 0.95] : 1,
            rotate: isWarping ? [0, 180, 360] : 0,
          }}
          whileHover={shouldReduce ? {} : { scale: 1.14 }}
          whileTap={shouldReduce ? {} : { scale: 0.9 }}
          transition={{
            scale: { duration: 0.55, ease: 'easeInOut' },
            rotate: { duration: 0.85, ease: 'easeInOut' },
          }}
          style={{
            width: '36px',
            height: '36px',
            position: 'relative',
            perspective: '800px',
            transformStyle: 'preserve-3d',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Orbital Equatorial Ring */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              borderWidth: '1.5px',
              borderStyle: 'solid',
              borderColor: isCreative
                ? 'transparent rgba(196, 181, 253, 0.75)'
                : 'transparent rgba(56, 189, 248, 0.75)',
              boxShadow: isCreative
                ? '0 0 10px rgba(168, 85, 247, 0.4)'
                : '0 0 10px rgba(56, 189, 248, 0.4)',
              animation: 'buttonRingSpin 3.5s linear infinite',
              pointerEvents: 'none',
            }}
          />

          {/* 3D Realistic Sphere Body */}
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              position: 'relative',
              background: isCreative
                ? 'radial-gradient(circle at 30% 28%, #ffffff 0%, #c084fc 35%, #7c3aed 70%, #2e1065 100%)'
                : 'radial-gradient(circle at 30% 28%, #ffffff 0%, #38bdf8 35%, #0284c7 70%, #082f49 100%)',
              boxShadow: isCreative
                ? '0 0 16px 2px rgba(168, 85, 247, 0.65), inset 0 -4px 8px rgba(0, 0, 0, 0.5)'
                : '0 0 16px 2px rgba(56, 189, 248, 0.6), inset 0 -4px 8px rgba(0, 0, 0, 0.5)',
              transition: 'background 0.5s ease, box-shadow 0.5s ease',
            }}
          >
            {/* Top specular highlight reflection */}
            <div
              style={{
                position: 'absolute',
                top: '2px',
                left: '4px',
                width: '10px',
                height: '6px',
                borderRadius: '50%',
                background: 'radial-gradient(ellipse at center, rgba(255, 255, 255, 0.85) 0%, transparent 80%)',
                transform: 'rotate(-25deg)',
              }}
            />
          </div>
        </motion.div>
      </div>
    </>
  )
}
